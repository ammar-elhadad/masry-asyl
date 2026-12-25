// =========================================
// الأسئلة: بتعرض الأسئلة وتصحح الإجابات
// كل صفحة حرفة بتكتب الأسئلة بتاعتها
// وبعدين تنادي: startQuiz(اسم الحرفة, الأسئلة)
// =========================================

function startQuiz(craftName, questions) {
  let quizBox = document.getElementById("quiz");
  let score = 0;      // عدد الإجابات الصح
  let answered = 0;   // عدد الأسئلة اللي اتجاوبت

  // نلف على كل سؤال ونعمله في الصفحة
  for (let q of questions) {
    let questionDiv = document.createElement("div");
    questionDiv.className = "question";
    questionDiv.innerHTML = "<p>" + q.question + "</p>";

    // نعمل زرار لكل اختيار
    for (let choice of q.choices) {
      let button = document.createElement("button");
      button.innerText = choice;

      // لما الطفل يدوس على اختيار
      button.onclick = function () {
        // نقفل كل زراير السؤال ده عشان ميجاوبش تاني
        for (let b of questionDiv.querySelectorAll("button")) {
          b.disabled = true;
          if (b.innerText == q.answer) {
            b.className = "right";   // الإجابة الصح تبقى خضرا
          }
        }

        if (choice == q.answer) {
          score = score + 1;
        } else {
          button.className = "wrong"; // الغلط يبقى أحمر
        }

        answered = answered + 1;
        if (answered == questions.length) {
          showResult(craftName, score, questions.length);
        }
      };

      questionDiv.appendChild(button);
    }

    quizBox.appendChild(questionDiv);
  }
}

// بتظهر النتيجة في الآخر
function showResult(craftName, score, total) {
  let result = document.getElementById("result");

  if (score >= total - 1) {
    // لو غلط في سؤال واحد بس أو مغلطش خالص ياخد الختم
    addStamp(craftName);
    result.innerHTML = '<img class="cheer" src="images/generated/osta/osta-cheer.png" alt="الأسطى بيشجعك">' +
      "🎉 برافو! جبت " + score + " من " + total +
      " وخدت الختم! <a href='creator.html'>شوف أختامك</a>";
    if (window.confetti) {
      confetti({ particleCount: 150, spread: 80 });
    }
  } else {
    result.innerHTML = "جبت " + score + " من " + total +
      ". اتفرج على الفيديو تاني وجرب! <button class='btn' onclick='location.reload()'>جرب تاني</button>";
  }
}
