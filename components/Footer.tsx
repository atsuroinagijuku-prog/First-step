export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="text-2xl font-black mb-2">稲義塾</div>
            <p className="text-blue-300 text-sm leading-relaxed">
              完全個別指導で、生徒一人ひとりの可能性を最大限に引き出します。
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold mb-3 text-sm uppercase tracking-wider text-blue-200">メニュー</h4>
            <ul className="space-y-2 text-sm text-blue-300">
              <li><a href="#features" className="hover:text-white transition-colors">特徴</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">無料体験を申し込む</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-3 text-sm uppercase tracking-wider text-blue-200">お問い合わせ</h4>
            <ul className="space-y-2 text-sm text-blue-300">
              <li>info@inagijuku.jp</li>
              <li>050-XXXX-XXXX</li>
              <li>平日 10:00〜20:00</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-700 pt-6 text-center text-xs text-blue-400">
          © {new Date().getFullYear()} 稲義塾 All rights reserved.
        </div>
      </div>
    </footer>
  )
}
