import UIKit

// MARK: - KeyboardViewController
// iOS Custom Keyboard Extension – Main controller
// Enabled via: Settings → General → Keyboard → Keyboards → Add New Keyboard

class KeyboardViewController: UIInputViewController {

    private var keyboardView: CustomKeyboardView!
    private var themeLoader = KeyboardThemeLoader()
    private var currentTheme: KeyboardThemeData?

    override func viewDidLoad() {
        super.viewDidLoad()
        currentTheme = themeLoader.loadActiveTheme()
        setupKeyboardView()
    }

    override func viewWillAppear(_ animated: Bool) {
        super.viewWillAppear(animated)
        // Reload theme every time keyboard appears so config changes are picked up instantly
        currentTheme = themeLoader.loadActiveTheme()
        keyboardView.applyTheme(currentTheme)
    }

    private func setupKeyboardView() {
        let theme = currentTheme ?? KeyboardThemeData.defaultTheme()
        keyboardView = CustomKeyboardView(
            theme: theme,
            delegate: self
        )
        keyboardView.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(keyboardView)

        NSLayoutConstraint.activate([
            keyboardView.topAnchor.constraint(equalTo: view.topAnchor),
            keyboardView.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            keyboardView.trailingAnchor.constraint(equalTo: view.trailingAnchor),
            keyboardView.bottomAnchor.constraint(equalTo: view.bottomAnchor),
        ])
    }
}

// MARK: - CustomKeyboardViewDelegate
extension KeyboardViewController: CustomKeyboardViewDelegate {

    func didTapLetter(_ letter: String) {
        textDocumentProxy.insertText(letter)
    }

    func didTapWord(_ word: String) {
        textDocumentProxy.insertText(word + " ")
    }

    func didTapBackspace() {
        textDocumentProxy.deleteBackward()
    }

    func didTapSpace() {
        textDocumentProxy.insertText(" ")
    }

    func didTapReturn() {
        textDocumentProxy.insertText("\n")
    }

    func didTapNextKeyboard() {
        advanceToNextInputMode()
    }

    func didTapPhoto() {
        // Access shared photo from App Groups and copy to pasteboard
        if let imageData = themeLoader.loadSharedPhoto() {
            let pasteboard = UIPasteboard.general
            pasteboard.setData(imageData, forPasteboardType: "public.jpeg")
            showCopiedBanner(message: "🖼 Media copied! Paste here.")
        } else {
            showCopiedBanner(message: "No photo configured. Open the app to select one.")
        }
    }

    func didTapAudio() {
        // Copy shared audio from App Groups to pasteboard
        if let audioData = themeLoader.loadSharedAudio() {
            let pasteboard = UIPasteboard.general
            pasteboard.setData(audioData, forPasteboardType: "com.apple.m4a-audio")
            showCopiedBanner(message: "🎙 Audio copied! Paste here.")
        } else {
            showCopiedBanner(message: "No audio configured. Open the app to record one.")
        }
    }

    private func showCopiedBanner(message: String) {
        let banner = UILabel()
        banner.text = message
        banner.textAlignment = .center
        banner.backgroundColor = UIColor.black.withAlphaComponent(0.8)
        banner.textColor = .white
        banner.font = .systemFont(ofSize: 13, weight: .medium)
        banner.layer.cornerRadius = 14
        banner.clipsToBounds = true
        banner.translatesAutoresizingMaskIntoConstraints = false

        view.addSubview(banner)
        NSLayoutConstraint.activate([
            banner.centerXAnchor.constraint(equalTo: view.centerXAnchor),
            banner.topAnchor.constraint(equalTo: view.topAnchor, constant: 8),
            banner.heightAnchor.constraint(equalToConstant: 30),
            banner.widthAnchor.constraint(lessThanOrEqualTo: view.widthAnchor, multiplier: 0.9),
            banner.leadingAnchor.constraint(greaterThanOrEqualTo: view.leadingAnchor, constant: 16),
        ])

        UIView.animate(withDuration: 0.2, delay: 1.8, options: [], animations: {
            banner.alpha = 0
        }, completion: { _ in
            banner.removeFromSuperview()
        })
    }
}
