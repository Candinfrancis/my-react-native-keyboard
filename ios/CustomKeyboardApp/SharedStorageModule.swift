import Foundation
import React

// MARK: - SharedStorageModule
// React Native bridge module that shares data between the main app
// and the CustomKeyboard extension via App Groups UserDefaults.
// Usage from JS:
//   import { NativeModules } from 'react-native';
//   const { SharedStorageModule } = NativeModules;
//   await SharedStorageModule.save(key, value);
//   const val = await SharedStorageModule.load(key);

@objc(SharedStorageModule)
class SharedStorageModule: NSObject, RCTBridgeModule {

    static func moduleName() -> String! { "SharedStorageModule" }
    static func requiresMainQueueSetup() -> Bool { false }

    private let appGroup = "group.com.customkeyboardapp"

    private var sharedDefaults: UserDefaults? {
        UserDefaults(suiteName: appGroup)
    }

    @objc func save(_ key: String, value: String,
                    resolver resolve: @escaping RCTPromiseResolveBlock,
                    rejecter reject: @escaping RCTPromiseRejectBlock) {
        guard let defaults = sharedDefaults else {
            reject("APP_GROUP_ERROR", "App Groups not available. Check entitlements.", nil)
            return
        }
        defaults.set(value, forKey: key)
        defaults.synchronize()
        resolve(nil)
    }

    @objc func load(_ key: String,
                    resolver resolve: @escaping RCTPromiseResolveBlock,
                    rejecter reject: @escaping RCTPromiseRejectBlock) {
        guard let defaults = sharedDefaults else {
            reject("APP_GROUP_ERROR", "App Groups not available.", nil)
            return
        }
        let value = defaults.string(forKey: key)
        resolve(value)
    }

    @objc func savePhoto(_ imageData: String,
                         resolver resolve: @escaping RCTPromiseResolveBlock,
                         rejecter reject: @escaping RCTPromiseRejectBlock) {
        guard
            let defaults = sharedDefaults,
            let data = Data(base64Encoded: imageData)
        else {
            reject("ENCODE_ERROR", "Could not decode image data.", nil)
            return
        }
        defaults.set(data, forKey: "customkeyboard_shared_photo")
        defaults.synchronize()
        resolve(nil)
    }

    @objc func saveAudio(_ audioData: String,
                         resolver resolve: @escaping RCTPromiseResolveBlock,
                         rejecter reject: @escaping RCTPromiseRejectBlock) {
        guard
            let defaults = sharedDefaults,
            let data = Data(base64Encoded: audioData)
        else {
            reject("ENCODE_ERROR", "Could not decode audio data.", nil)
            return
        }
        defaults.set(data, forKey: "customkeyboard_shared_audio")
        defaults.synchronize()
        resolve(nil)
    }
}
