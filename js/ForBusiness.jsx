// 企業の方へ：年トレとの提携・広告掲載の案内。数字を変えるときは STATS を直す
const BUSINESS_STATS = [
  { value: "3,500+", label: "ダウンロード" },
  { value: "高校生・受験生", label: "ユーザーの中心" },
];
const BUSINESS_OFFERS = [
  { title: "提携", text: "教育サービス・教材・塾などとの共同企画や機能連携" },
  { title: "広告掲載", text: "アプリ内での広告掲載・タイアップ" },
];

function ForBusiness() {
  return (
    <section className="business" id="business">
      <div className="video-heading-wrap">
        <span className="video-heading business-heading">{highlightFirstLetters("FOR BUSINESS")}</span>
        <span className="video-heading-sub business-heading-sub">企業の方へ</span>
        <span className="video-heading-dash" />
      </div>

      <FadeUp as="div" className="business-card">
        <p className="video-offer-label">PARTNERSHIP / ADVERTISING</p>
        <p className="business-title">「難関年号 世界史トレーニング」との提携・広告掲載を受け付けています</p>
        <p className="business-text">
          自作の学習アプリ「難関年号 世界史トレーニング」は、ダウンロード数3,500を突破しました。ユーザーの中心は、世界史で受験する高校生・受験生です。
        </p>
        <div className="business-stats">
          {BUSINESS_STATS.map((s) => (
            <div className="business-stat" key={s.label}>
              <span className="business-stat-value">{s.value}</span>
              <span className="business-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
        <ul className="business-offers">
          {BUSINESS_OFFERS.map((o) => (
            <li key={o.title}>
              <span className="business-offer-title">{o.title}</span>
              <span className="business-offer-text">{o.text}</span>
            </li>
          ))}
        </ul>
        <a className="video-offer-btn business-btn" href="contact-form.html">提携・広告のご相談はこちら →</a>
      </FadeUp>
    </section>
  );
}
