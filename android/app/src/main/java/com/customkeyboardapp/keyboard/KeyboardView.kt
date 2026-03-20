package com.customkeyboardapp.keyboard

import android.content.Context
import android.graphics.Color
import android.graphics.drawable.GradientDrawable
import android.util.TypedValue
import android.view.Gravity
import android.view.View
import android.widget.*

/**
 * CustomKeyboardView — renders the keyboard UI dynamically from a KeyboardThemeData.
 * This is a pure View (no XML layout needed) so the extension can load it quickly.
 */
class CustomKeyboardView(
    context: Context,
    private var theme: KeyboardThemeData
) : LinearLayout(context) {

    interface Delegate {
        fun onLetterTap(letter: String)
        fun onWordTap(word: String)
        fun onBackspace()
        fun onSpace()
        fun onReturn()
        fun onPhotoTap()
        fun onAudioTap()
        fun onSwitchKeyboard()
    }

    var delegate: Delegate? = null
    private var activeSection = Section.LETTERS

    enum class Section { LETTERS, WORDS, MEDIA }

    init {
        orientation = VERTICAL
        buildUI()
    }

    fun applyTheme(newTheme: KeyboardThemeData) {
        theme = newTheme
        removeAllViews()
        buildUI()
    }

    private fun buildUI() {
        setBackgroundColor(Color.parseColor(theme.backgroundColor))
        addView(buildTabBar())
        addView(buildContent())
    }

    private fun buildTabBar(): LinearLayout {
        val bar = LinearLayout(context).apply {
            orientation = HORIZONTAL
            layoutParams = LayoutParams(LayoutParams.MATCH_PARENT, dp(36))
        }
        listOf("🔤 Letters" to Section.LETTERS, "📝 Words" to Section.WORDS, "📎 Media" to Section.MEDIA).forEach { (label, section) ->
            val btn = TextView(context).apply {
                text = label
                gravity = Gravity.CENTER
                setTextSize(TypedValue.COMPLEX_UNIT_SP, 11f)
                setTextColor(Color.parseColor(theme.accentColor))
                layoutParams = LayoutParams(0, LayoutParams.MATCH_PARENT, 1f)
                setOnClickListener { switchSection(section) }
            }
            bar.addView(btn)
        }
        return bar
    }

    private fun buildContent(): View {
        return when (activeSection) {
            Section.LETTERS -> buildLetterSection()
            Section.WORDS -> buildWordSection()
            Section.MEDIA -> buildMediaSection()
        }
    }

    private fun buildLetterSection(): LinearLayout {
        val root = LinearLayout(context).apply {
            orientation = VERTICAL
            setPadding(dp(4), dp(6), dp(4), dp(8))
            layoutParams = LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.WRAP_CONTENT)
        }
        for (row in theme.letterRows) {
            val rowView = LinearLayout(context).apply {
                orientation = HORIZONTAL
                gravity = Gravity.CENTER_HORIZONTAL
                layoutParams = LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.WRAP_CONTENT).also {
                    it.setMargins(0, 0, 0, dp(4))
                }
            }
            for (btn in row) {
                rowView.addView(makeKey(btn))
            }
            root.addView(rowView)
        }
        return root
    }

    private fun makeKey(btn: KeyButtonData): TextView {
        val isAccent = btn.type == "return"
        val bg = when {
            isAccent -> theme.accentColor
            btn.backgroundColor != null -> btn.backgroundColor
            else -> theme.keyBackground
        }
        val fg = if (isAccent) "#ffffff" else (btn.textColor ?: theme.keyText)

        return TextView(context).apply {
            text = btn.label
            gravity = Gravity.CENTER
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 14f)
            setTextColor(Color.parseColor(fg))
            background = roundedDrawable(bg, theme.borderRadius.toFloat())
            val isWide = btn.type in listOf("space", "return", "backspace")
            layoutParams = LinearLayout.LayoutParams(
                if (isWide) dp(56) else 0,
                dp(42),
                if (isWide) 0f else 1f
            ).also { it.setMargins(dp(2), 0, dp(2), 0) }
            setOnClickListener {
                when (btn.type) {
                    "backspace" -> delegate?.onBackspace()
                    "space" -> delegate?.onSpace()
                    "return" -> delegate?.onReturn()
                    else -> delegate?.onLetterTap(btn.value ?: btn.label)
                }
            }
        }
    }

    private fun buildWordSection(): ScrollView {
        val scroll = ScrollView(context).apply {
            layoutParams = LayoutParams(LayoutParams.MATCH_PARENT, dp(120))
        }
        val flow = LinearLayout(context).apply {
            orientation = HORIZONTAL
            setPadding(dp(8), dp(8), dp(8), dp(8))
        }
        scroll.addView(flow)
        for (word in theme.words) {
            val btn = TextView(context).apply {
                text = word.label
                gravity = Gravity.CENTER
                setTextSize(TypedValue.COMPLEX_UNIT_SP, 13f)
                setTextColor(Color.parseColor(word.textColor ?: theme.keyText))
                background = roundedDrawable(word.backgroundColor ?: theme.keyBackground, theme.borderRadius.toFloat())
                setPadding(dp(12), dp(8), dp(12), dp(8))
                layoutParams = LinearLayout.LayoutParams(LayoutParams.WRAP_CONTENT, LayoutParams.WRAP_CONTENT).also {
                    it.setMargins(0, 0, dp(8), 0)
                }
                setOnClickListener { delegate?.onWordTap(word.value ?: word.label) }
            }
            flow.addView(btn)
        }
        return scroll
    }

    private fun buildMediaSection(): LinearLayout {
        val root = LinearLayout(context).apply {
            orientation = VERTICAL
            setPadding(dp(12), dp(12), dp(12), dp(12))
            layoutParams = LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.WRAP_CONTENT)
        }
        if (theme.hasPhotos) root.addView(makeMediaButton("🖼 Send Photo", "From camera or library") {
            delegate?.onPhotoTap()
        })
        if (theme.hasAudio) root.addView(makeMediaButton("🎙 Record Audio", "Tap to copy audio") {
            delegate?.onAudioTap()
        })
        return root
    }

    private fun makeMediaButton(label: String, sub: String, onClick: () -> Unit): LinearLayout {
        val row = LinearLayout(context).apply {
            orientation = HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(14), dp(12), dp(14), dp(12))
            setBackgroundColor(Color.WHITE)
            background = roundedDrawable(theme.keyBackground, theme.borderRadius.toFloat())
            layoutParams = LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.WRAP_CONTENT).also {
                it.setMargins(0, 0, 0, dp(10))
            }
            setOnClickListener { onClick() }
        }
        val text = LinearLayout(context).apply { orientation = VERTICAL }
        text.addView(TextView(context).apply {
            this.text = label
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 14f)
            setTextColor(Color.parseColor(theme.keyText))
        })
        text.addView(TextView(context).apply {
            this.text = sub
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 11f)
            setTextColor(Color.parseColor(theme.keyText + "88"))
        })
        row.addView(text)
        return row
    }

    private fun switchSection(section: Section) {
        activeSection = section
        removeAllViews()
        buildUI()
    }

    private fun roundedDrawable(hexColor: String, radius: Float): GradientDrawable {
        return GradientDrawable().apply {
            setColor(Color.parseColor(hexColor))
            cornerRadius = dp(radius.toInt()).toFloat()
        }
    }

    private fun dp(v: Int) = TypedValue.applyDimension(
        TypedValue.COMPLEX_UNIT_DIP, v.toFloat(), context.resources.displayMetrics
    ).toInt()
}
