import Link from "next/link";

export const metadata = { title: "Admin Dashboard" };

export default function AdminPage() {
  return (
    <main className="admin-shell">
      <Link className="admin-back" href="/">← ওয়েবসাইটে ফিরে যান</Link>
      <p className="eyebrow">CONTENT MANAGEMENT</p>
      <h1>Admin <em>Dashboard</em></h1>
      <p className="admin-intro">এটি ড্যাশবোর্ডের প্রাথমিক কাঠামো। Supabase Authentication ও Row Level Security যুক্ত না হওয়া পর্যন্ত এখানে কোনো সংবেদনশীল তথ্য বা সম্পাদনার সুবিধা সক্রিয় করা হয়নি।</p>
      <div className="admin-notice"><strong>পরবর্তী ধাপ</strong><span>Supabase project configuration, secure admin sign-in, database tables এবং content management actions.</span></div>
      <div className="admin-grid">
        {["কবিতা ও লেখা", "ব্লগ পোস্ট", "প্রজেক্ট", "গ্যালারি", "বার্তা", "সাইট সেটিংস"].map((item, i) => <div className="admin-tile" key={item}><span>0{i + 1}</span><strong>{item}</strong><small>পরবর্তী পর্যায়ে যুক্ত হবে</small></div>)}
      </div>
    </main>
  );
}
