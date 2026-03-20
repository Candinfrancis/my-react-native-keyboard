import UIKit

// MARK: - CustomKeyboardViewDelegate
protocol CustomKeyboardViewDelegate: AnyObject {
    func didTapLetter(_ letter: String)
    func didTapWord(_ word: String)
    func didTapBackspace()
    func didTapSpace()
    func didTapReturn()
    func didTapNextKeyboard()
    func didTapPhoto()
    func didTapAudio()
}

// MARK: - CustomKeyboardView
class CustomKeyboardView: UIView {

    weak var delegate: CustomKeyboardViewDelegate?
    private var theme: KeyboardThemeData
    private var activeSection: KeyboardSection = .letters

    enum KeyboardSection { case letters, words, media }

    init(theme: KeyboardThemeData, delegate: CustomKeyboardViewDelegate) {
        self.theme = theme
        self.delegate = delegate
        super.init(frame: .zero)
        setupLayout()
    }

    required init?(coder: NSCoder) { fatalError() }

    private var mainStack = UIStackView()
    private var tabBar = UIStackView()
    private var contentContainer = UIView()

    private func setupLayout() {
        applyTheme(theme)
        mainStack.axis = .vertical
        mainStack.spacing = 0
        mainStack.translatesAutoresizingMaskIntoConstraints = false
        addSubview(mainStack)
        NSLayoutConstraint.activate([
            mainStack.topAnchor.constraint(equalTo: topAnchor),
            mainStack.leadingAnchor.constraint(equalTo: leadingAnchor),
            mainStack.trailingAnchor.constraint(equalTo: trailingAnchor),
            mainStack.bottomAnchor.constraint(equalTo: bottomAnchor),
        ])
        buildTabBar()
        mainStack.addArrangedSubview(tabBar)
        mainStack.addArrangedSubview(contentContainer)
        showSection(.letters)
    }

    func applyTheme(_ newTheme: KeyboardThemeData?) {
        guard let t = newTheme else { return }
        theme = t
        backgroundColor = UIColor(hex: t.backgroundColor)
        rebuildContent()
    }

    private func rebuildContent() {
        mainStack.arrangedSubviews.forEach { $0.removeFromSuperview() }
        buildTabBar()
        mainStack.addArrangedSubview(tabBar)
        mainStack.addArrangedSubview(contentContainer)
        showSection(activeSection)
    }

    private func buildTabBar() {
        tabBar.arrangedSubviews.forEach { $0.removeFromSuperview() }
        tabBar.axis = .horizontal
        tabBar.distribution = .fillEqually
        tabBar.spacing = 0

        let tabs: [(String, KeyboardSection)] = [
            ("🔤 Letters", .letters),
            ("📝 Words", .words),
            ("📎 Media", .media),
        ]
        for (title, section) in tabs {
            let btn = UIButton(type: .system)
            btn.setTitle(title, for: .normal)
            btn.titleLabel?.font = .systemFont(ofSize: 11, weight: .semibold)
            btn.setTitleColor(UIColor(hex: theme.accentColor), for: .normal)
            btn.addAction(UIAction { [weak self] _ in
                self?.showSection(section)
            }, for: .touchUpInside)
            tabBar.addArrangedSubview(btn)
        }
        tabBar.heightAnchor.constraint(equalToConstant: 36).isActive = true
    }

    private func showSection(_ section: KeyboardSection) {
        activeSection = section
        contentContainer.subviews.forEach { $0.removeFromSuperview() }
        let view: UIView
        switch section {
        case .letters: view = buildLetterSection()
        case .words: view = buildWordSection()
        case .media: view = buildMediaSection()
        }
        view.translatesAutoresizingMaskIntoConstraints = false
        contentContainer.addSubview(view)
        NSLayoutConstraint.activate([
            view.topAnchor.constraint(equalTo: contentContainer.topAnchor),
            view.leadingAnchor.constraint(equalTo: contentContainer.leadingAnchor),
            view.trailingAnchor.constraint(equalTo: contentContainer.trailingAnchor),
            view.bottomAnchor.constraint(equalTo: contentContainer.bottomAnchor),
        ])
    }

    private func buildLetterSection() -> UIView {
        let stack = UIStackView()
        stack.axis = .vertical
        stack.spacing = 6
        stack.layoutMargins = UIEdgeInsets(top: 8, left: 4, bottom: 8, right: 4)
        stack.isLayoutMarginsRelativeArrangement = true

        for row in theme.letterRows {
            let rowStack = UIStackView()
            rowStack.axis = .horizontal
            rowStack.spacing = 4
            rowStack.distribution = .fillEqually

            for btn in row {
                let keyBtn = makeKeyButton(data: btn)
                rowStack.addArrangedSubview(keyBtn)
            }
            stack.addArrangedSubview(rowStack)
        }
        return stack
    }

    private func buildWordSection() -> UIView {
        let scroll = UIScrollView()
        let container = UIView()
        container.translatesAutoresizingMaskIntoConstraints = false
        scroll.addSubview(container)

        var x: CGFloat = 8
        var y: CGFloat = 8
        let maxWidth = UIScreen.main.bounds.width - 16

        for word in theme.words {
            let btn = UIButton(type: .system)
            btn.setTitle(word.label, for: .normal)
            btn.layer.cornerRadius = theme.borderRadius
            btn.backgroundColor = word.backgroundColor.map { UIColor(hex: $0) } ?? UIColor(hex: theme.keyBackground)
            btn.setTitleColor(UIColor(hex: theme.keyText), for: .normal)
            btn.titleLabel?.font = .systemFont(ofSize: 14, weight: .medium)
            btn.contentEdgeInsets = UIEdgeInsets(top: 8, left: 14, bottom: 8, right: 14)
            btn.sizeToFit()

            if x + btn.frame.width + 8 > maxWidth {
                x = 8
                y += btn.frame.height + 8
            }
            btn.frame.origin = CGPoint(x: x, y: y)
            x += btn.frame.width + 8

            let wordValue = word.value ?? word.label
            btn.addAction(UIAction { [weak self] _ in
                self?.delegate?.didTapWord(wordValue)
            }, for: .touchUpInside)
            container.addSubview(btn)
        }

        let totalHeight = y + 50
        container.frame = CGRect(x: 0, y: 0, width: maxWidth, height: totalHeight)
        scroll.contentSize = container.frame.size
        NSLayoutConstraint.activate([
            container.topAnchor.constraint(equalTo: scroll.topAnchor),
            container.leadingAnchor.constraint(equalTo: scroll.leadingAnchor),
            container.widthAnchor.constraint(equalToConstant: maxWidth),
            container.heightAnchor.constraint(equalToConstant: totalHeight),
        ])
        return scroll
    }

    private func buildMediaSection() -> UIView {
        let stack = UIStackView()
        stack.axis = .vertical
        stack.spacing = 12
        stack.layoutMargins = UIEdgeInsets(top: 12, left: 12, bottom: 12, right: 12)
        stack.isLayoutMarginsRelativeArrangement = true

        if theme.hasPhotos {
            let btn = makeMediaButton(icon: "🖼", title: "Send Photo", subtitle: "From camera or library")
            btn.addAction(UIAction { [weak self] _ in self?.delegate?.didTapPhoto() }, for: .touchUpInside)
            stack.addArrangedSubview(btn)
        }
        if theme.hasAudio {
            let btn = makeMediaButton(icon: "🎙", title: "Record Audio", subtitle: "Tap to copy audio")
            btn.addAction(UIAction { [weak self] _ in self?.delegate?.didTapAudio() }, for: .touchUpInside)
            stack.addArrangedSubview(btn)
        }
        return stack
    }

    private func makeKeyButton(data: KeyButtonData) -> UIButton {
        let btn = UIButton(type: .system)
        btn.setTitle(data.label, for: .normal)
        btn.titleLabel?.font = .systemFont(ofSize: 15, weight: .semibold)
        btn.layer.cornerRadius = theme.borderRadius
        btn.layer.borderWidth = 1
        btn.layer.borderColor = UIColor.white.withAlphaComponent(0.1).cgColor

        let bgColor = data.backgroundColor.map { UIColor(hex: $0) } ?? UIColor(hex: theme.keyBackground)
        btn.backgroundColor = bgColor

        let isAccent = data.type == "return"
        btn.setTitleColor(isAccent ? .white : UIColor(hex: theme.keyText), for: .normal)
        if isAccent { btn.backgroundColor = UIColor(hex: theme.accentColor) }

        btn.heightAnchor.constraint(equalToConstant: 42).isActive = true

        let val = data.value ?? data.label
        btn.addAction(UIAction { [weak self] _ in
            switch data.type {
            case "backspace": self?.delegate?.didTapBackspace()
            case "space": self?.delegate?.didTapSpace()
            case "return": self?.delegate?.didTapReturn()
            default: self?.delegate?.didTapLetter(val)
            }
        }, for: .touchUpInside)
        return btn
    }

    private func makeMediaButton(icon: String, title: String, subtitle: String) -> UIButton {
        let btn = UIButton(type: .system)
        btn.layer.cornerRadius = theme.borderRadius
        btn.layer.borderWidth = 2
        btn.layer.borderColor = UIColor(hex: theme.accentColor).cgColor
        btn.backgroundColor = UIColor.white.withAlphaComponent(0.05)
        let attrTitle = "\(icon)  \(title)\n\(subtitle)"
        let attr = NSMutableAttributedString(string: attrTitle)
        attr.addAttribute(.foregroundColor, value: UIColor(hex: theme.keyText), range: NSRange(location: 0, length: attrTitle.count))
        btn.setAttributedTitle(attr, for: .normal)
        btn.heightAnchor.constraint(equalToConstant: 60).isActive = true
        return btn
    }
}

// MARK: - UIColor hex extension
extension UIColor {
    convenience init(hex: String) {
        var hexString = hex.trimmingCharacters(in: .whitespacesAndNewlines)
        if hexString.hasPrefix("#") { hexString.removeFirst() }
        var rgb: UInt64 = 0
        Scanner(string: hexString).scanHexInt64(&rgb)
        let r = CGFloat((rgb >> 16) & 0xFF) / 255
        let g = CGFloat((rgb >> 8) & 0xFF) / 255
        let b = CGFloat(rgb & 0xFF) / 255
        self.init(red: r, green: g, blue: b, alpha: 1)
    }
}
