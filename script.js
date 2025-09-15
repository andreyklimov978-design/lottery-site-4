// Условный курс BTC → EUR (можно поменять на актуальный или подключить API)
const BTC_EUR = 60000; 

function getRandomAmount(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

document.addEventListener("DOMContentLoaded", () => {
  const euroAmount = getRandomAmount(500, 4900);
  const btcAmount = (euroAmount / BTC_EUR).toFixed(4); // 4 знака после запятой
  document.getElementById("amount").textContent = `${btcAmount} BTC (${euroAmount} €)`;
});
