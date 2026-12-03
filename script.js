
const searchInput = document.getElementById("searchInput");
const gameCards = document.querySelectorAll(".game-card");

searchInput.addEventListener("input", function () {
  const searchText = searchInput.value.toLowerCase();

  gameCards.forEach(function (card) {
    const gameName = card.innerText.toLowerCase();

    if (gameName.includes(searchText)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

console.log("Arcade Hub is ready!");
