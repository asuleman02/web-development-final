const contrastBtn = document.getElementById("contrastBtn");

if (contrastBtn) {
  contrastBtn.addEventListener("click", function () {
    document.body.classList.toggle("high-contrast");
  });
}

function showAnswer(answerId) {
  const answer = document.getElementById(answerId);
  const button = answer.previousElementSibling;
  answer.style.display = "block";
  button.classList.add("clicked");
}