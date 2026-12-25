// =========================================
// الأختام: كل ما تخلص أسئلة حرفة تاخد ختم
// بنحفظ الأختام في المتصفح (localStorage)
// عشان لما تقفل الصفحة وتفتحها تلاقيها
// =========================================

// بتجيب لستة الأختام اللي معاك
function getStamps() {
  let saved = localStorage.getItem("masryAseelStamps");
  if (saved == null) {
    return [];
  }
  return JSON.parse(saved);
}

// بتضيف ختم جديد (لو مش موجود قبل كده)
function addStamp(name) {
  let stamps = getStamps();
  if (!stamps.includes(name)) {
    stamps.push(name);
    localStorage.setItem("masryAseelStamps", JSON.stringify(stamps));
  }
}
