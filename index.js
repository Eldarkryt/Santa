const giftBtn = document.querySelector("#giftBtn");
const message = document.querySelector("#message");
giftBtn.addEventListener("click", () => {
  message.textContent =
    "🎉 Бажаю тобі щастя, здоров’я, крутих подарунків та здійснення всіх мрій! Нехай Новий рік буде незабутнім! 🎄";
  giftBtn.textContent = "Зі святом! ❤️";
});
