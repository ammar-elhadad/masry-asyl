// =========================================
// إحنا في أنهي شهر قبطي النهارده؟
// كل شهر قبطي بيبدأ في يوم معين في السنة الميلادي
// (ممكن يفرق يوم في السنة الكبيسة، عشان كده بنقول "تقريبًا")
// =========================================

// الشهور مرتبة من أول السنة الميلادي (يناير)
const copticMonths = [
  { name: "طوبة",   month: 1,  day: 9 },
  { name: "أمشير",  month: 2,  day: 8 },
  { name: "برمهات", month: 3,  day: 10 },
  { name: "برمودة", month: 4,  day: 9 },
  { name: "بشنس",   month: 5,  day: 9 },
  { name: "بؤونة",  month: 6,  day: 8 },
  { name: "أبيب",   month: 7,  day: 8 },
  { name: "مسرى",   month: 8,  day: 7 },
  { name: "نسيء",   month: 9,  day: 6 },
  { name: "توت",    month: 9,  day: 11 },
  { name: "بابه",   month: 10, day: 11 },
  { name: "هاتور",  month: 11, day: 10 },
  { name: "كيهك",   month: 12, day: 10 }
];

let today = new Date();
let month = today.getMonth() + 1;   // getMonth بيعد من 0، عشان كده بنزود 1
let day = today.getDate();

// من أول يناير لحد 8 يناير لسه بنكون في كيهك
let current = "كيهك";

// ندور على آخر شهر بدأ قبل النهارده
for (let m of copticMonths) {
  if (month > m.month || (month == m.month && day >= m.day)) {
    current = m.name;
  }
}

document.getElementById("today-month").innerText =
  "📅 النهارده إحنا تقريبًا في شهر «" + current + "»";
