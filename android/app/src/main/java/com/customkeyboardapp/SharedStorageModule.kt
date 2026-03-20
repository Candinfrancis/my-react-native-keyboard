package com.customkeyboardapp

import android.content.Context
import android.content.SharedPreferences
import android.util.Base64
import com.facebook.react.bridge.*

/**
 * SharedStorageModule — React Native native module for Android
 * Bridges the JS companion app to the SharedPreferences storage
 * that the CustomKeyboardIME also reads from.
 *
 * Usage from JS:
 *   const { SharedStorageModule } = NativeModules;
 *   await SharedStorageModule.save(key, value);
 *   const val = await SharedStorageModule.load(key);
 */
class SharedStorageModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    companion object {
        const val PREFS_NAME = "CustomKeyboardPrefs"
    }

    override fun getName() = "SharedStorageModule"

    private val prefs: SharedPreferences
        get() = reactApplicationContext.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)

    @ReactMethod
    fun save(key: String, value: String, promise: Promise) {
        try {
            prefs.edit().putString(key, value).apply()
            promise.resolve(null)
        } catch (e: Exception) {
            promise.reject("STORAGE_ERROR", e.message, e)
        }
    }

    @ReactMethod
    fun load(key: String, promise: Promise) {
        try {
            val value = prefs.getString(key, null)
            promise.resolve(value)
        } catch (e: Exception) {
            promise.reject("STORAGE_ERROR", e.message, e)
        }
    }

    @ReactMethod
    fun savePhoto(base64Data: String, promise: Promise) {
        try {
            prefs.edit().putString("customkeyboard_shared_photo", base64Data).apply()
            promise.resolve(null)
        } catch (e: Exception) {
            promise.reject("STORAGE_ERROR", e.message, e)
        }
    }

    @ReactMethod
    fun saveAudio(base64Data: String, promise: Promise) {
        try {
            prefs.edit().putString("customkeyboard_shared_audio", base64Data).apply()
            promise.resolve(null)
        } catch (e: Exception) {
            promise.reject("STORAGE_ERROR", e.message, e)
        }
    }
}
