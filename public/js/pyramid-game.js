// =========================================
// لعبة: ابني الهرم!
// رتب الأهرامات من الأقدم للأحدث
// كل ما تختار صح بتتبني طبقة
// =========================================

const pyramidSteps = [
  "المصطبة",
  "هرم زوسر المدرّج",
  "الهرم المنحني",
  "الهرم الأحمر",
  "الهرم الأكبر"
];
let level = 0;   // إحنا في أنهي طبقة

function startPyramidGame() {
  let choices = document.getElementById("pyramid-choices");
  // نلخبط الترتيب عشان اللعبة تبقى صعبة شوية
  let mixed = [...pyramidSteps].sort(() => Math.random() - 0.5);

  for (let name of mixed) {
    let button = document.createElement("button");
    button.className = "btn btn-light";
    button.innerText = name;
    button.onclick = function () {
      choosePyramid(name, button);
    };
    choices.appendChild(button);
  }
}

function choosePyramid(name, button) {
  let message = document.getElementById("pyramid-msg");

  if (name == pyramidSteps[level]) {
    // صح! نبني طبقة جديدة
    let layer = document.createElement("div");
    layer.innerText = name;
    layer.style.width = (100 - level * 16) + "%";
    document.getElementById("pyramid").appendChild(layer);
    button.remove();
    level = level + 1;
    message.innerText = "👏 صح!";

    if (level == pyramidSteps.length) {
      message.innerText = "🎉 برافو! بنيت الهرم كله زي المصريين القدماء!";
      addStamp("الأهرامات");
    }
  } else {
    message.innerText = "لأ، فكر تاني… أنهي واحد اتبنى الأول؟";
  }
}
