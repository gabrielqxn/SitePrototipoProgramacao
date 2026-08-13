const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const cards = [...document.querySelectorAll(".news-card")];
const noResults = document.querySelector("#noResults");
const resultCount = document.querySelector("#resultCount");

function filterNews() {
  const term = searchInput.value.trim().toLowerCase();
  let visible = 0;

  cards.forEach((card) => {
    const searchableText = card.dataset.search.toLowerCase();
    const matches = searchableText.includes(term);
    card.hidden = !matches;

    if (matches) {
      visible += 1;
    }
  });

  noResults.hidden = visible !== 0;
  resultCount.textContent = `${visible} ${visible === 1 ? "notícia" : "notícias"}`;
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  filterNews();
});

searchInput.addEventListener("input", filterNews);
