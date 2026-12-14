// নতুন কাজ যোগ করতে শুধু এই তালিকায় একটা লাইন বাড়ান।
const projects = [
  // { title: "কাজের নাম", text: "ছোট বর্ণনা", link: "https://example.com" },
];

const list = document.getElementById("project-list");
const empty = document.querySelector(".empty");

if (projects.length > 0) {
  if (empty) empty.hidden = true;
  projects.forEach(function (p) {
    const card = document.createElement("article");
    card.className = "card";
    const h = document.createElement("h3");
    if (p.link) {
      const a = document.createElement("a");
      a.href = p.link;
      a.textContent = p.title;
      h.appendChild(a);
    } else {
      h.textContent = p.title;
    }
    const t = document.createElement("p");
    t.textContent = p.text || "";
    card.appendChild(h);
    card.appendChild(t);
    list.appendChild(card);
  });
}
