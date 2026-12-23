const episodeList = [

    {
        id: "000",
        title: "10年分の感謝を",
        description: "G-GIRLS’最後のライブ。開演直前の舞台裏で、6人は10年間の感謝を伝え合う。",
        thumbnail: "novel/backgrounds/ggirls_lastlive_backstage.webp",
        url: "novel/player.html?episode=000"
    }

];

/* エピソード一覧の自動生成 */

const episodeListContainer =
    document.getElementById("side-story-list");

const sortedEpisodes = [...episodeList].sort(
    (a, b) => Number(b.id) - Number(a.id)
);
const episodesPerPage = 12;

let currentPage = 1;

const paginationContainer =
    document.getElementById("side-story-pagination");
function renderEpisodes() {

    episodeListContainer.innerHTML = "";

    const start = (currentPage - 1) * episodesPerPage;

    const visibleEpisodes = sortedEpisodes.slice(
        start,
        start + episodesPerPage
    );

    visibleEpisodes.forEach(episode => {

    const card = document.createElement("article");

    card.className = "side-story-card";

    card.innerHTML = `
        <img
            class="side-story-thumbnail"
            src="${episode.thumbnail}"
            alt=""
            loading="lazy"
        >

        <div class="side-story-card-content">

            <p class="side-story-episode-number">
                EPISODE ${episode.id}
            </p>

            <h3>${episode.title}</h3>

            <p class="side-story-description">
                ${episode.description}
            </p>

            <a class="side-story-play-button"
               href="${episode.url}">
                PLAY STORY →
            </a>

        </div>
    `;

    episodeListContainer.appendChild(card);

});
}

renderEpisodes();
function renderPagination() {

    paginationContainer.innerHTML = "";

    const totalPages = Math.ceil(
        sortedEpisodes.length / episodesPerPage
    );

    if (totalPages <= 1) {
        paginationContainer.hidden = true;
        return;
    }

    paginationContainer.hidden = false;

    for (let page = 1; page <= totalPages; page++) {

        const button = document.createElement("button");

        button.type = "button";
        button.textContent = page;

        if (page === currentPage) {
            button.classList.add("active");
            button.setAttribute("aria-current", "page");
        }

        button.addEventListener("click", () => {

            currentPage = page;

            renderEpisodes();
            renderPagination();

        });

        paginationContainer.appendChild(button);

    }

}

renderPagination();