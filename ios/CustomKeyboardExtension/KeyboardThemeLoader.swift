import Foundation
import UIKit

// MARK: - KeyboardThemeData
struct KeyboardThemeData: Codable {
    let id: String
    let name: String
    let backgroundColor: String
    let keyBackground: String
    let keyText: String
    let accentColor: String
    let borderRadius: CGFloat
    let letterRows: [[KeyButtonData]]
    let words: [KeyButtonData]
    let hasPhotos: Bool
    let hasAudio: Bool

    static func defaultTheme() -> KeyboardThemeData {
        let row0 = "QWERTYUIOP".map { c in
            KeyButtonData(id: "k-\(c)", type: "letter", label: String(c), value: String(c), backgroundColor: nil, textColor: nil)
        }
        let row1 = "ASDFGHJKL".map { c in
            KeyButtonData(id: "k-\(c)", type: "letter", label: String(c), value: String(c), backgroundColor: nil, textColor: nil)
        }
        let row2 = "ZXCVBNM".map { c in
            KeyButtonData(id: "k-\(c)", type: "letter", label: String(c), value: String(c), backgroundColor: nil, textColor: nil)
        }
        let row3 = [
            KeyButtonData(id: "k-space", type: "space", label: "space", value: " ", backgroundColor: nil, textColor: nil),
            KeyButtonData(id: "k-return", type: "return", label: "return", value: "\n", backgroundColor: nil, textColor: nil),
        ]
        return KeyboardThemeData(
            id: "default",
            name: "Default",
            backgroundColor: "#f5f5f5",
            keyBackground: "#ffffff",
            keyText: "#111111",
            accentColor: "#2563eb",
            borderRadius: 8,
            letterRows: [row0, row1, row2, row3],
            words: [],
            hasPhotos: false,
            hasAudio: false
        )
    }
}

struct KeyButtonData: Codable {
    let id: String
    let type: String
    let label: String
    let value: String?
    let backgroundColor: String?
    let textColor: String?
}

// MARK: - KeyboardThemeLoader
class KeyboardThemeLoader {
    private let appGroup = "group.com.customkeyboardapp"
    private let themesKey = "customkeyboard_themes"
    private let activeThemeKey = "customkeyboard_active_theme"

    private var userDefaults: UserDefaults? {
        UserDefaults(suiteName: appGroup)
    }

    func loadActiveTheme() -> KeyboardThemeData? {
        guard
            let defaults = userDefaults,
            let activeId = defaults.string(forKey: activeThemeKey),
            let jsonString = defaults.string(forKey: themesKey),
            let data = jsonString.data(using: .utf8)
        else {
            return KeyboardThemeData.defaultTheme()
        }
        let decoder = JSONDecoder()
        guard let themes = try? decoder.decode([KeyboardThemeData].self, from: data) else {
            return KeyboardThemeData.defaultTheme()
        }
        return themes.first(where: { $0.id == activeId }) ?? themes.first ?? KeyboardThemeData.defaultTheme()
    }

    func loadSharedPhoto() -> Data? {
        return userDefaults?.data(forKey: "customkeyboard_shared_photo")
    }

    func loadSharedAudio() -> Data? {
        return userDefaults?.data(forKey: "customkeyboard_shared_audio")
    }
}
