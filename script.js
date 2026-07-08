const courses = [
  { title: "Tư Duy Nền Tảng",      icon: "🧠", lessons: 6, done: 2, unlocked: true,  gradient: "#3b3b3b,#1a1a1a" },
  { title: "Chiến Lược Nội Dung",  icon: "📝", lessons: 8, done: 0, unlocked: true,  gradient: "#5b2a86,#2a1450" },
  { title: "Marketing Đa Kênh",    icon: "📣", lessons: 7, done: 0, unlocked: true,  gradient: "#b3541e,#5c2a0d" },
  { title: "Tối Ưu Chuyển Đổi",    icon: "🎯", lessons: 8, done: 0, unlocked: true,  gradient: "#1f6f5c,#0d332a" },
  { title: "Xây Dựng Kênh Bán",    icon: "🛒", lessons: 7, done: 0, unlocked: true,  gradient: "#1a4d8f,#0c2547" },
  { title: "Cộng Đồng Tinh Hoa",   icon: "💎", lessons: 0, done: 0, unlocked: false, gradient: "#444,#111", special: "Cộng đồng riêng" },
];

const grid = document.getElementById("courseGrid");

courses.forEach(c => {
  const percent = c.lessons ? Math.round((c.done / c.lessons) * 100) : 0;
  const card = document.createElement("div");
  card.className = "course-card";
  card.innerHTML = `
    <div class="course-thumb" style="background:linear-gradient(135deg,${c.gradient})">
      ${c.icon}
      <span class="course-badge">${c.lessons ? c.lessons + " bài" : "Đặc biệt"}</span>
      ${c.unlocked ? '<span class="unlock-badge">✓ Đã mở khóa</span>' : ''}
    </div>
    <div class="course-body">
      <div class="course-title">${c.title}</div>
      ${c.lessons ? `
        <div class="course-meta"><span>Tiến độ</span><span>${c.done}/${c.lessons} bài</span></div>
        <div class="course-progress-bar"><div class="course-progress-fill" style="width:${percent}%"></div></div>
      ` : `<div class="course-meta"><span>${c.special}</span></div>`}
    </div>
  `;
  grid.appendChild(card);
});

// overall progress = courses with 100% completion
const totalCourses = courses.filter(c => c.lessons).length;
const completedCourses = courses.filter(c => c.lessons && c.done === c.lessons).length;
const overallPercent = totalCourses ? Math.round((completedCourses / totalCourses) * 100) : 0;

document.getElementById("overallCount").textContent = `${completedCourses} / ${totalCourses} khóa hoàn thành`;
document.getElementById("overallPercent").textContent = `${overallPercent}%`;
requestAnimationFrame(() => {
  document.getElementById("overallFill").style.width = overallPercent + "%";
});
