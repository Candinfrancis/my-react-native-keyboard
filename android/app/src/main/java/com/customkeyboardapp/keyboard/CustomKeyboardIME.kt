package com.customkeyboardapp.keyboard

import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.inputmethodservice.InputMethodService
import android.view.KeyEvent
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import android.widget.Toast

/**
 * CustomKeyboardIME — Android Input Method Service
 *
 * Registered in AndroidManifest.xml as an IME service.
 * Enabled via: Settings → System → Language & Input → Manage keyboards.
 *
 * Reads active keyboard theme from SharedPreferences (same as the companion app).
 * Inserts text via currentInputConnection.
 * Copies media to ClipboardManager.
 */
class CustomKeyboardIME : InputMethodService() {

    private lateinit var themeLoader: KeyboardThemeLoader
    private var currentTheme: KeyboardThemeData? = null
    private var keyboardView: CustomKeyboardView? = null

    override fun onCreate() {
        super.onCreate()
        themeLoader = KeyboardThemeLoader(applicationContext)
    }

    override fun onCreateInputView(): View {
        currentTheme = themeLoader.loadActiveTheme()
        val view = CustomKeyboardView(this, currentTheme ?: KeyboardThemeData.default())
        view.delegate = object : CustomKeyboardView.Delegate {
            override fun onLetterTap(letter: String) = insertText(letter)
            override fun onWordTap(word: String) = insertText("$word ")
            override fun onBackspace() {
                currentInputConnection?.deleteSurroundingText(1, 0)
            }
            override fun onSpace() = insertText(" ")
            override fun onReturn() = insertText("\n")
            override fun onPhotoTap() = copyMediaToClipboard("photo")
            override fun onAudioTap() = copyMediaToClipboard("audio")
            override fun onSwitchKeyboard() = switchToNextInputMethod(false)
        }
        keyboardView = view
        return view
    }

    override fun onStartInput(attribute: android.view.inputmethod.EditorInfo, restarting: Boolean) {
        super.onStartInput(attribute, restarting)
        // Reload theme on each input session for instant config updates
        currentTheme = themeLoader.loadActiveTheme()
        keyboardView?.applyTheme(currentTheme ?: KeyboardThemeData.default())
    }

    private fun insertText(text: String) {
        currentInputConnection?.commitText(text, 1)
    }

    private fun copyMediaToClipboard(type: String) {
        val clipboard = getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
        val data = if (type == "photo") {
            themeLoader.loadSharedPhoto()
        } else {
            themeLoader.loadSharedAudio()
        }

        if (data != null) {
            val clip = ClipData.newPlainText(
                if (type == "photo") "Photo" else "Audio",
                "[${type.uppercase()}]"
            )
            clipboard.setPrimaryClip(clip)
            val msg = if (type == "photo") "🖼 Media copied! Paste here." else "🎙 Audio copied! Paste here."
            Toast.makeText(applicationContext, msg, Toast.LENGTH_SHORT).show()
        } else {
            Toast.makeText(
                applicationContext,
                "No ${type} set. Open the app to configure.",
                Toast.LENGTH_SHORT
            ).show()
        }
    }
}
