const women = new Set([
    "Maki Zenin",
    "Mai Zenin",
    "Yuki Tsukumo",
    "Remi",
    "Takako Uro",
    "Nobara Kugisaki",
    "Shoko Ieiri",
    "Akari Nitta",
    "Momo Nishimiya",
    "Kasumi Miwa",
    "Utahime Iori",
    "Mei Mei",
    "Ogami Baba",
    "Mimiko Hasaba",
    "Nanako Hasaba",
    "Manami Suda",
    "Tsumiki Fushiguro",
    "Riko Amanai",
    "Misato Kuroi",
    "Rika Orimoto"
]);

const characters = [
    ["Yuji Itadori", "Student", "chara_shimetsu/chara_detail1.png"],
    ["Megumi Fushiguro", "Student", "chara_shimetsu/chara_detail2.png"],
    ["Maki Zenin", "Student", "chara_shimetsu/chara_detail3.png"],
    ["Mai Zenin", "Student", "chara_shimetsu/chara_detail4.png"],
    ["Panda", "Student", "chara_shimetsu/chara_detail5.png"],
    ["Masamichi Yaga", "Sorcerer", "chara_shimetsu/chara_detail6.png"],
    ["Yuta Okkotsu", "Student", "chara_shimetsu/chara_detail7.png"],
    ["Choso", "Curse", "chara_shimetsu/chara_detail8.png"],
    ["Yuki Tsukumo", "Sorcerer", "chara_shimetsu/chara_detail9.png"],
    ["Master Tengen", "Other", "chara_shimetsu/chara_detail10.png"],
    ["Kinji Hakari", "Student", "chara_shimetsu/chara_detail11.png"],
    ["Kirara Hoshi", "Student", "chara_shimetsu/chara_detail12.png"],
    ["Naoya Zenin", "Sorcerer", "chara_shimetsu/chara_detail13.png"],
    ["Ogi Zenin", "Sorcerer", "chara_shimetsu/chara_detail14.png"],
    ["Jinichi Zenin", "Sorcerer", "chara_shimetsu/chara_detail15.png"],
    ["Hiromi Higuruma", "Sorcerer", "chara_shimetsu/chara_detail16.png"],
    ["Fumihiko Takaba", "Sorcerer", "chara_shimetsu/chara_detail17.png"],
    ["Reggie Star", "Sorcerer", "chara_shimetsu/chara_detail18.png"],
    ["Hajime Kashimo", "Sorcerer", "chara_shimetsu/chara_detail19.png"],
    ["Rin Amai", "Other", "chara_shimetsu/chara_detail20.png"],
    ["Remi", "Other", "chara_shimetsu/chara_detail21.png"],
    ["Iori Hazenoki", "Sorcerer", "chara_shimetsu/chara_detail22.png"],
    ["Chizuru Hari", "Sorcerer", "chara_shimetsu/chara_detail23.png"],
    ["Ryuu Ishigoori", "Sorcerer", "chara_shimetsu/chara_detail24.png"],
    ["Dhruv Lakdawalla", "Sorcerer", "chara_shimetsu/chara_detail25.png"],
    ["Takako Uro", "Sorcerer", "chara_shimetsu/chara_detail26.png"],
    ["Kurourushi", "Curse", "chara_shimetsu/chara_detail27.png"],
    ["Kogane", "Other", "chara_shimetsu/chara_detail28.png"],
    ["Kenjaku", "Sorcerer", "chara_shimetsu/chara_detail29.png"],
    ["Satoru Gojo", "Sorcerer", "chara_category1/chara_detail7.png"],
    ["Nobara Kugisaki", "Student", "chara_category1/chara_detail3.png"],
    ["Toge Inumaki", "Student", "chara_category1/chara_detail5.png"],
    ["Atsuya Kusakabe", "Sorcerer", "chara_category1/chara_detail8.png"],
    ["Shoko Ieiri", "Sorcerer", "chara_category1/chara_detail9.png"],
    ["Kiyotaka Ijichi", "Support", "chara_category1/chara_detail11.png"],
    ["Akari Nitta", "Support", "chara_category1/chara_detail12.png"],
    ["Ryomen Sukuna", "Curse", "chara_category4/chara_detail99.png"],
    ["Aoi Todo", "Student", "chara_category2/chara_detail1.png"],
    ["Noritoshi Kamo", "Student", "chara_category2/chara_detail2.png"],
    ["Momo Nishimiya", "Student", "chara_category2/chara_detail3.png"],
    ["Kasumi Miwa", "Student", "chara_category2/chara_detail5.png"],
    ["Ultimate Mechamaru", "Student", "chara_category2/chara_detail6.png"],
    ["Kokichi Muta", "Student", "chara_category2/chara_detail7.png"],
    ["Arata Nitta", "Support", "chara_category2/chara_detail10.png"],
    ["Utahime Iori", "Sorcerer", "chara_category2/chara_detail8.png"],
    ["Yoshinobu Gakuganji", "Sorcerer", "chara_category2/chara_detail9.png"],
    ["Kento Nanami", "Sorcerer", "chara_category3/chara_detail1.png"],
    ["Takuma Ino", "Sorcerer", "chara_category3/chara_detail2.png"],
    ["Mei Mei", "Sorcerer", "chara_category3/chara_detail3.png"],
    ["Ui Ui", "Sorcerer", "chara_category3/chara_detail4.png"],
    ["Naobito Zenin", "Sorcerer", "chara_category3/chara_detail5.png"],
    ["Suguru Geto", "Sorcerer", "chara_category4/chara_detail1.png"],
    ["Mahito", "Curse", "chara_category4/chara_detail2.png"],
    ["Jogo", "Curse", "chara_category4/chara_detail3.png"],
    ["Hanami", "Curse", "chara_category4/chara_detail4.png"],
    ["Dagon", "Curse", "chara_category4/chara_detail5.png"],
    ["Eso", "Curse", "chara_category4/chara_detail7.png"],
    ["Kechizu", "Curse", "chara_category4/chara_detail8.png"],
    ["Haruta Shigemo", "Curse user", "chara_category4/chara_detail9.png"],
    ["Kou Guy", "Curse", "chara_category4/chara_detail15.png"],
    ["Niji Ebina", "Curse user", "chara_category4/chara_detail16.png"],
    ["Jiro Awasaka", "Curse user", "chara_category4/chara_detail17.png"],
    ["Ogami Baba", "Curse user", "chara_category4/chara_detail18.png"],
    ["Ogami's Grandson", "Curse user", "chara_category4/chara_detail19.png"],
    ["Toji Fushiguro", "Sorcerer", "chara_category4/chara_detail22.png"],
    ["Mimiko Hasaba", "Curse user", "chara_category4/chara_detail10.png"],
    ["Nanako Hasaba", "Curse user", "chara_category4/chara_detail11.png"],
    ["Larue", "Curse user", "chara_category4/chara_detail12.png"],
    ["Manami Suda", "Curse user", "chara_category4/chara_detail13.png"],
    ["Toshihisa Negi", "Curse user", "chara_category4/chara_detail14.png"],
    ["Uraume", "Curse user", "chara_category4/chara_detail20.png"],
    ["Tsumiki Fushiguro", "Other", "chara_category5/chara_detail1.png"],
    ["Junpei Yoshino", "Student", "chara_category5/chara_detail2.png"],
    ["Yu Haibara", "Student", "chara_category6/chara_detail5_2nd.png"],
    ["Riko Amanai", "Other", "chara_category6/chara_detail9_2nd.png"],
    ["Misato Kuroi", "Support", "chara_category6/chara_detail10_2nd.png"],
    ["Shiu Kong", "Support", "chara_category6/chara_detail11_2nd.png"],
    ["Rika Orimoto", "Curse", "https://jujutsukaisen-movie.jp/assets/img/character/rika_thumb.jpg"],
    ["Miguel", "Sorcerer", "https://jujutsukaisen-movie.jp/assets/img/character/migeru_thumb.jpg"]
].map(([name, group, image]) => ({ name, group, image, isWoman: women.has(name) }));

const characterGrid = document.getElementById("character-grid");
const characterSearch = document.getElementById("character-search");
const characterCount = document.getElementById("character-count");
const emptyState = document.getElementById("empty-state");
const filterButtons = Array.from(document.querySelectorAll(".filter-button"));
let activeFilter = "all";

function createCharacterCard(character) {
    const card = document.createElement("article");
    card.className = "character-card";
    card.setAttribute("role", "listitem");

    const portrait = document.createElement("div");
    portrait.className = "character-portrait";

    const image = document.createElement("img");
    const imagePath = character.image.includes("chara_category5/")
        ? character.image
        : character.image.replace(/chara_detail(\d+)(_2nd)?\.png$/, "chara_thumb$1$2.png");
    image.src = imagePath.startsWith("https://")
        ? imagePath
        : `https://jujutsukaisen.jp/images/${imagePath}`;
    image.alt = `${character.name} — ${character.group}`;
    image.loading = "lazy";
    image.decoding = "async";

    const fallback = document.createElement("span");
    fallback.className = "portrait-fallback";
    fallback.textContent = "Portrait unavailable";
    fallback.hidden = true;
    image.addEventListener("error", () => {
        image.hidden = true;
        fallback.hidden = false;
        portrait.classList.add("image-missing");
    }, { once: true });

    const group = document.createElement("span");
    group.className = "character-group";
    group.textContent = character.group;

    const info = document.createElement("div");
    info.className = "character-info";
    const name = document.createElement("h3");
    name.textContent = character.name;

    portrait.append(image, fallback, group);
    info.append(name);
    card.append(portrait, info);
    return card;
}

function renderCharacters() {
    const query = characterSearch.value.trim().toLocaleLowerCase();
    const visibleCharacters = characters.filter(character => {
        const matchesSearch = `${character.name} ${character.group}`.toLocaleLowerCase().includes(query);
        const matchesFilter = activeFilter === "all"
            || (activeFilter === "women" && character.isWoman)
            || (activeFilter === "students" && character.group === "Student")
            || (activeFilter === "sorcerers" && ["Sorcerer", "Support"].includes(character.group))
            || (activeFilter === "curses" && character.group === "Curse");
        return matchesSearch && matchesFilter;
    });

    characterGrid.replaceChildren(...visibleCharacters.map(createCharacterCard));
    characterCount.textContent = `Showing ${visibleCharacters.length} of ${characters.length} characters`;
    emptyState.hidden = visibleCharacters.length !== 0;
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        activeFilter = button.dataset.filter;
        filterButtons.forEach(filterButton => {
            const isActive = filterButton === button;
            filterButton.classList.toggle("is-active", isActive);
            filterButton.setAttribute("aria-pressed", String(isActive));
        });
        renderCharacters();
    });
});

characterSearch.addEventListener("input", renderCharacters);
document.addEventListener("keydown", event => {
    if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey
        && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
        event.preventDefault();
        characterSearch.focus();
    }
});

renderCharacters();
