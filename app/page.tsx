const links = [
  ["পরিচিতি", "#about"],
  ["লেখালেখি", "#writing"],
  ["প্রজেক্ট", "#projects"],
  ["গ্যালারি", "#gallery"],
  ["যোগাযোগ", "#contact"],
];

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="/" aria-label="Mostakim home">M<span>.</span></a>
        <nav aria-label="প্রধান নেভিগেশন">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="admin-link" href="/admin">Admin <span aria-hidden="true">↗</span></a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span /> ব্যক্তিগত ওয়েবস্পেস</p>
          <h1>ভাবনা থেকে<br /><em>সৃষ্টির পথে।</em></h1>
          <p className="hero-text">লেখা, সৃজনশীল কাজ, শেখা এবং নিজের ছোট ছোট অর্জনগুলোকে এক জায়গায় সাজিয়ে রাখার ব্যক্তিগত ঠিকানা।</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#writing">লেখাগুলো দেখুন <span>↗</span></a>
            <a className="text-link" href="#about">আমার সম্পর্কে</a>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract forest-green decorative artwork" role="img">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-core">M<span>.</span></div>
          <span className="art-note">CREATE · REFLECT · GROW</span>
        </div>
        <div className="hero-index"><span>01</span> / PERSONAL PORTFOLIO</div>
      </section>

      <section className="intro section" id="about">
        <p className="eyebrow">01 — পরিচিতি</p>
        <div><h2>একটু থামা,<br /><em>নিজেকে জানা।</em></h2><p>এখানে নিজের পরিচয়, আগ্রহ, কাজ এবং চলার পথে শেখা বিষয়গুলো ধীরে ধীরে যুক্ত হবে। এই জায়গাটি হবে সহজ, আন্তরিক এবং নিজের মতো।</p></div>
      </section>

      <section className="content-section section" id="writing">
        <div className="section-heading"><div><p className="eyebrow">02 — WORDS & THOUGHTS</p><h2>লেখালেখি</h2></div><span className="section-mark">02</span></div>
        <div className="empty-panel"><span className="panel-symbol">✳</span><h3>শব্দের নিজস্ব একটি ঠিকানা</h3><p>কবিতা, ভাবনা ও নির্বাচিত লেখাগুলো এখানে প্রকাশিত হবে।</p><span className="coming-label">CONTENT WILL BE MANAGED FROM ADMIN</span></div>
      </section>

      <section className="content-section section" id="projects">
        <div className="section-heading"><div><p className="eyebrow">03 — SELECTED WORK</p><h2>প্রজেক্ট</h2></div><span className="section-mark">03</span></div>
        <div className="empty-panel compact"><h3>কাজের ধারণা থেকে বাস্তব প্রয়োগ</h3><p>নির্বাচিত কাজ ও প্রজেক্টের বিবরণ এখানে আসবে।</p></div>
      </section>

      <section className="content-section section" id="gallery">
        <div className="section-heading"><div><p className="eyebrow">04 — VISUAL NOTES</p><h2>গ্যালারি</h2></div><span className="section-mark">04</span></div>
        <div className="gallery-placeholder"><span>VISUAL STORIES</span><span>Images will appear here</span></div>
      </section>

      <footer className="footer section" id="contact">
        <p className="eyebrow">05 — GET IN TOUCH</p><h2>কথা বলতে<br /><em>স্বাগতম।</em></h2>
        <p className="footer-note">যোগাযোগের তথ্য Admin Dashboard থেকে পরিচালনা করা যাবে।</p>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} MOSTAKIM</span><a href="#home">উপরে ফিরুন ↑</a><span>MADE WITH INTENTION</span></div>
      </footer>
    </main>
  );
}
