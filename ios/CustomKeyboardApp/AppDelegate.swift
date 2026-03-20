import UIKit

@main
class AppDelegate: UIResponder, UIApplicationDelegate {

    func application(
        _ application: UIApplication,
        didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?
    ) -> Bool {
        // Set up App Groups container on first launch
        setupAppGroupsIfNeeded()
        return true
    }

    private func setupAppGroupsIfNeeded() {
        let appGroup = "group.com.customkeyboardapp"
        guard let defaults = UserDefaults(suiteName: appGroup) else {
            print("[CustomKeyboard] Warning: App Groups not configured. Check Xcode entitlements.")
            return
        }
        // Write initial default theme data if not present
        if defaults.string(forKey: "customkeyboard_themes") == nil {
            print("[CustomKeyboard] App Groups configured successfully.")
        }
    }

    // MARK: UISceneSession Lifecycle
    func application(
        _ application: UIApplication,
        configurationForConnecting connectingSceneSession: UISceneSession,
        options: UIScene.ConnectionOptions
    ) -> UISceneConfiguration {
        UISceneConfiguration(name: "Default Configuration", sessionRole: connectingSceneSession.role)
    }
}
