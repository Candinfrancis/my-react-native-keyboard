package com.customkeyboardapp.keyboard

import android.content.Context
import android.content.SharedPreferences
import org.json.JSONArray
import org.json.JSONObject

// MARK: - Data models

data class KeyButtonData(
    val id: String,
    val type: String,
    val label: String,
    val value: String?,
    val backgroundColor: String?,
    val textColor: String?
)

data class KeyboardThemeData(
    val id: String,
    val name: String,
    val backgroundColor: String,
    val keyBackground: String,
    val keyText: String,
    val accentColor: String,
    val borderRadius: Int,
    val letterRows: List<List<KeyButtonData>>,
    val words: List<KeyButtonData>,
    val hasPhotos: Boolean,
    val hasAudio: Boolean
) {
    companion object {
        fun default(): KeyboardThemeData {
            val row0 = "QWERTYUIOP".map { c ->
                KeyButtonData("k-$c", "letter", c.toString(), c.toString(), null, null)
            }
            val row1 = "ASDFGHJKL".map { c ->
                KeyButtonData("k-$c", "letter", c.toString(), c.toString(), null, null)
            }
            val row2 = listOf(
                KeyButtonData("k-shift", "letter", "⇧", "", null, null),
                *"ZXCVBNM".map { c ->
                    KeyButtonData("k-$c", "letter", c.toString(), c.toString(), null, null)
                }.toTypedArray(),
                KeyButtonData("k-backspace", "backspace", "⌫", null, null, null)
            )
            val row3 = listOf(
                KeyButtonData("k-space", "space", "space", " ", null, null),
                KeyButtonData("k-return", "return", "return", "\n", null, null)
            )
            return KeyboardThemeData(
                id = "default",
                name = "Default",
                backgroundColor = "#f5f5f5",
                keyBackground = "#ffffff",
                keyText = "#111111",
                accentColor = "#2563eb",
                borderRadius = 8,
                letterRows = listOf(row0, row1, row2, row3),
                words = emptyList(),
                hasPhotos = false,
                hasAudio = false
            )
        }

        fun fromJson(json: JSONObject): KeyboardThemeData {
            fun parseButton(obj: JSONObject) = KeyButtonData(
                id = obj.optString("id"),
                type = obj.optString("type", "letter"),
                label = obj.optString("label"),
                value = obj.optString("value").takeIf { it.isNotEmpty() },
                backgroundColor = obj.optString("backgroundColor").takeIf { it.isNotEmpty() },
                textColor = obj.optString("textColor").takeIf { it.isNotEmpty() }
            )

            fun parseRow(arr: JSONArray) = (0 until arr.length()).map { parseButton(arr.getJSONObject(it)) }

            val rowsArr = json.optJSONArray("letterRows") ?: JSONArray()
            val rows = (0 until rowsArr.length()).map { i ->
                val rowObj = rowsArr.optJSONObject(i)
                val btnsArr = rowObj?.optJSONArray("buttons") ?: JSONArray()
                parseRow(btnsArr)
            }

            val wordsArr = json.optJSONArray("words") ?: JSONArray()
            val words = (0 until wordsArr.length()).map { parseButton(wordsArr.getJSONObject(it)) }

            return KeyboardThemeData(
                id = json.optString("id"),
                name = json.optString("name"),
                backgroundColor = json.optString("backgroundColor", "#f5f5f5"),
                keyBackground = json.optString("keyBackground", "#ffffff"),
                keyText = json.optString("keyText", "#111111"),
                accentColor = json.optString("accentColor", "#2563eb"),
                borderRadius = json.optInt("borderRadius", 8),
                letterRows = rows,
                words = words,
                hasPhotos = json.optBoolean("hasPhotos", false),
                hasAudio = json.optBoolean("hasAudio", false)
            )
        }
    }
}

// MARK: - KeyboardThemeLoader

class KeyboardThemeLoader(private val context: Context) {

    companion object {
        const val PREFS_NAME = "CustomKeyboardPrefs"
        const val KEY_THEMES = "customkeyboard_themes"
        const val KEY_ACTIVE_THEME = "customkeyboard_active_theme"
        const val KEY_SHARED_PHOTO = "customkeyboard_shared_photo"
        const val KEY_SHARED_AUDIO = "customkeyboard_shared_audio"
    }

    private val prefs: SharedPreferences
        get() = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)

    fun loadActiveTheme(): KeyboardThemeData? {
        val activeId = prefs.getString(KEY_ACTIVE_THEME, null) ?: return KeyboardThemeData.default()
        val json = prefs.getString(KEY_THEMES, null) ?: return KeyboardThemeData.default()

        return try {
            val arr = JSONArray(json)
            for (i in 0 until arr.length()) {
                val obj = arr.getJSONObject(i)
                if (obj.optString("id") == activeId) {
                    return KeyboardThemeData.fromJson(obj)
                }
            }
            if (arr.length() > 0) KeyboardThemeData.fromJson(arr.getJSONObject(0))
            else KeyboardThemeData.default()
        } catch (e: Exception) {
            KeyboardThemeData.default()
        }
    }

    fun loadSharedPhoto(): ByteArray? {
        val base64 = prefs.getString(KEY_SHARED_PHOTO, null) ?: return null
        return android.util.Base64.decode(base64, android.util.Base64.DEFAULT)
    }

    fun loadSharedAudio(): ByteArray? {
        val base64 = prefs.getString(KEY_SHARED_AUDIO, null) ?: return null
        return android.util.Base64.decode(base64, android.util.Base64.DEFAULT)
    }
}
