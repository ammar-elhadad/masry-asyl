// =========================================
// الشات مع الأسطى
// ده نفس الكود اللي يوسف كتبه في أول شات بوت
// زودنا عليه شكل الرسايل وزراير الأسئلة الجاهزة
// =========================================

async function sendMessage() {
  let input = document.getElementById("message");
  let message = input.value.trim();

  if (!message) return;   // لو مكتبش حاجة منعملش حاجة

  addMessage(message, "me");
  input.value = "";
  let waiting = addMessage("الأسطى بيفكر... 🤔", "osta");

  try {
    // نبعت السؤال للسيرفر بتاعنا (app.py)
    let response = await fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: message })
    });

    // 429 يعني "أسئلة كتير بسرعة": الموقع بيهدّي اللي بيسأل كتير ورا بعض
    if (response.status === 429) {
      waiting.innerText = "براحة عليا يا بطل 😅 استنى دقيقة واسألني تاني.";
      return;
    }

    let data = await response.json();
    waiting.innerText = data.response;
  } catch (error) {
    waiting.innerText = "الأسطى نايم دلوقتي 😴 جرب كمان شوية.";
  }
}

// بتضيف رسالة في صندوق الشات
// who = "me" (أنا) أو "osta" (الأسطى)
function addMessage(text, who) {
  let chat = document.getElementById("chat");
  let div = document.createElement("div");
  div.className = "msg " + who;
  div.innerText = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;  // ننزل لآخر رسالة
  return div;
}

// زراير الأسئلة الجاهزة: بتكتب السؤال وتبعته
function ask(question) {
  document.getElementById("message").value = question;
  sendMessage();
}
