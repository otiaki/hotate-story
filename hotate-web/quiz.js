const choices = document.querySelectorAll(".choice");
const result = document.getElementById("quiz-result");
const mascot = document.getElementById("hotate-mascot");
const message = document.getElementById("hotate-message");
const description = document.getElementById("result-description");
const link = document.getElementById("explanation-link");

choices.forEach((choice) => {
  choice.addEventListener("click", () => {

    // すべての選択肢を一度リセット
    choices.forEach((button) => {
      button.classList.remove("correct", "incorrect");
      button.disabled = true;
    });

    result.classList.remove("hidden");

    if (choice.dataset.answer === "B") {

      // 正解
      choice.classList.add("correct");

      message.textContent = "大正解！！";
      description.textContent =
        "ホタテは稚貝から大切に育てられ、大きくなってから収穫されます！";

      mascot.classList.remove("happy");
      void mascot.offsetWidth;
      mascot.classList.add("happy");

      link.classList.remove("hidden");

    } else {

      // 不正解
      choice.classList.add("incorrect");

      message.textContent = "おしい！";
      description.textContent =
        "正解はBです。稚貝を育ててから収穫することがポイントです！";

      mascot.textContent = "🐚";
      link.classList.remove("hidden");
    }

    result.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  });
});