const knowledgeBase = {
  genres: [
    "action", "adventure", "animation", "biography", "comedy", "crime", "cyberpunk", "dark-fantasy", "detective",
    "documentary", "drama", "fantasy", "historical", "horror", "isekai", "magic", "martial-arts", "mecha", "medical",
    "military", "mystery", "mythology", "psychological", "romance", "sci-fi", "slice-of-life", "sports", "superhero",
    "supernatural", "survival", "thriller", "war"
  ],
  subGenres: [
    "coming-of-age", "found-family", "heist", "mind-game", "political", "post-apocalyptic", "revenge", "road-trip", "school",
    "slow-burn", "space-opera", "time-travel", "tournament", "urban-fantasy", "vigilante", "workplace", "courtroom", "musical",
    "monster-hunting", "parody", "psychological-horror", "social-commentary", "steampunk", "multiverse"
  ],
  themes: [
    "hopeful", "bittersweet", "epic", "cozy", "dark", "uplifting", "grounded", "twisty", "philosophical", "character-driven",
    "worldbuilding-heavy", "high-stakes", "violent", "emotional", "fast-paced", "slow-paced"
  ]
};

const catalog = [
  { title: "Attack on Titan", type: "Anime", image: "https://images.unsplash.com/photo-1613679074971-91fc27180061?auto=format&fit=crop&w=600&q=80", tags: ["action", "dark-fantasy", "military", "survival", "mystery", "thriller", "post-apocalyptic", "high-stakes", "violent", "epic"] },
  { title: "Fullmetal Alchemist: Brotherhood", type: "Anime", image: "https://images.unsplash.com/photo-1608889175113-2e5ef4f4ecf9?auto=format&fit=crop&w=600&q=80", tags: ["action", "adventure", "fantasy", "magic", "military", "drama", "found-family", "philosophical", "epic", "emotional"] },
  { title: "Monster", type: "Anime", image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92eee?auto=format&fit=crop&w=600&q=80", tags: ["crime", "mystery", "psychological", "thriller", "detective", "slow-burn", "grounded", "dark", "character-driven", "twisty"] },
  { title: "Frieren: Beyond Journey's End", type: "Anime", image: "https://images.unsplash.com/photo-1498036882173-b41c28a8ba34?auto=format&fit=crop&w=600&q=80", tags: ["fantasy", "adventure", "magic", "drama", "slice-of-life", "slow-paced", "emotional", "hopeful", "worldbuilding-heavy", "character-driven"] },
  { title: "Berserk", type: "Manga", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80", tags: ["dark-fantasy", "action", "horror", "revenge", "violent", "emotional", "epic", "psychological-horror", "character-driven", "dark"] },
  { title: "Vagabond", type: "Manga", image: "https://images.unsplash.com/photo-1509027572446-af8401acfdc3?auto=format&fit=crop&w=600&q=80", tags: ["historical", "martial-arts", "drama", "philosophical", "coming-of-age", "slow-burn", "character-driven", "grounded", "emotional", "epic"] },
  { title: "Saga", type: "Comic", image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=600&q=80", tags: ["sci-fi", "fantasy", "romance", "war", "found-family", "space-opera", "epic", "emotional", "worldbuilding-heavy", "twisty"] },
  { title: "Watchmen", type: "Comic", image: "https://images.unsplash.com/photo-1549637642-90187f64f420?auto=format&fit=crop&w=600&q=80", tags: ["superhero", "crime", "psychological", "political", "dark", "philosophical", "twisty", "grounded", "character-driven", "slow-burn"] },
  { title: "The Sandman", type: "Comic", image: "https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?auto=format&fit=crop&w=600&q=80", tags: ["fantasy", "horror", "mythology", "supernatural", "dark", "philosophical", "worldbuilding-heavy", "slow-burn", "emotional", "epic"] },
  { title: "Breaking Bad", type: "Web-Series", image: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=600&q=80", tags: ["crime", "drama", "thriller", "dark", "character-driven", "slow-burn", "high-stakes", "twisty", "grounded", "revenge"] },
  { title: "Dark", type: "Web-Series", image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=600&q=80", tags: ["sci-fi", "mystery", "thriller", "time-travel", "dark", "philosophical", "twisty", "slow-burn", "high-stakes", "character-driven"] },
  { title: "Arcane", type: "Web-Series", image: "https://images.unsplash.com/photo-1578632292335-df3abbb0d586?auto=format&fit=crop&w=600&q=80", tags: ["animation", "action", "fantasy", "steampunk", "drama", "political", "emotional", "worldbuilding-heavy", "high-stakes", "character-driven"] },
  { title: "Stranger Things", type: "Web-Series", image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80", tags: ["horror", "sci-fi", "mystery", "adventure", "coming-of-age", "supernatural", "found-family", "high-stakes", "twisty", "uplifting"] },
  { title: "Interstellar", type: "Movie", image: "https://images.unsplash.com/photo-1517976547714-720226b864c1?auto=format&fit=crop&w=600&q=80", tags: ["sci-fi", "drama", "space-opera", "philosophical", "emotional", "epic", "hopeful", "slow-burn", "worldbuilding-heavy", "high-stakes"] },
  { title: "Parasite", type: "Movie", image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=600&q=80", tags: ["thriller", "drama", "comedy", "crime", "social-commentary", "twisty", "dark", "grounded", "fast-paced", "character-driven"] },
  { title: "Everything Everywhere All at Once", type: "Movie", image: "https://images.unsplash.com/photo-1493515322954-4fa727e97985?auto=format&fit=crop&w=600&q=80", tags: ["sci-fi", "comedy", "action", "drama", "multiverse", "fast-paced", "emotional", "philosophical", "twisty", "hopeful"] },
  { title: "The Lord of the Rings", type: "Movie", image: "https://images.unsplash.com/photo-1476362555312-ab9e108a0b7e?auto=format&fit=crop&w=600&q=80", tags: ["fantasy", "adventure", "war", "epic", "hopeful", "worldbuilding-heavy", "high-stakes", "mythology", "found-family", "uplifting"] },
  { title: "The Batman", type: "Movie", image: "https://images.unsplash.com/photo-1459666644539-a9755287d6b0?auto=format&fit=crop&w=600&q=80", tags: ["superhero", "crime", "detective", "thriller", "dark", "grounded", "slow-burn", "vigilante", "twisty", "character-driven"] }
];

const questions = [
  {
    text: "Choose your primary format.",
    options: [
      { label: "Anime", tags: ["Anime"] },
      { label: "Manga", tags: ["Manga"] },
      { label: "Comic", tags: ["Comic"] },
      { label: "Web-Series", tags: ["Web-Series"] },
      { label: "Movie", tags: ["Movie"] }
    ]
  },
  {
    text: "What intensity do you want tonight?",
    options: [
      { label: "Explosive + high stakes", tags: ["action", "high-stakes", "fast-paced", "epic"] },
      { label: "Balanced emotion and adventure", tags: ["adventure", "emotional", "character-driven"] },
      { label: "Slow and thoughtful", tags: ["slow-burn", "philosophical", "slow-paced"] },
      { label: "Dark and unsettling", tags: ["dark", "thriller", "psychological", "horror"] }
    ]
  },
  {
    text: "Pick your favorite world flavor.",
    options: [
      { label: "Fantasy / magic", tags: ["fantasy", "magic", "mythology"] },
      { label: "Science fiction / futuristic", tags: ["sci-fi", "cyberpunk", "time-travel", "space-opera", "multiverse"] },
      { label: "Modern realistic / grounded", tags: ["grounded", "crime", "drama", "workplace"] },
      { label: "Supernatural / horror", tags: ["supernatural", "horror", "urban-fantasy", "psychological-horror"] }
    ]
  },
  {
    text: "What character journey pulls you in most?",
    options: [
      { label: "Growth and self-discovery", tags: ["coming-of-age", "character-driven", "hopeful"] },
      { label: "Morally gray mastermind", tags: ["mind-game", "crime", "twisty", "dark"] },
      { label: "Team chemistry and found family", tags: ["found-family", "uplifting", "adventure"] },
      { label: "Revenge and survival", tags: ["revenge", "survival", "violent", "high-stakes"] }
    ]
  },
  {
    text: "How much romance or emotional warmth?",
    options: [
      { label: "A lot, please", tags: ["romance", "emotional", "hopeful"] },
      { label: "Some, but not the main focus", tags: ["bittersweet", "emotional", "drama"] },
      { label: "Minimal, keep it plot-heavy", tags: ["twisty", "worldbuilding-heavy", "high-stakes"] },
      { label: "None, give me tension", tags: ["thriller", "dark", "violent"] }
    ]
  },
  {
    text: "What pace should the shadow keep?",
    options: [
      { label: "Fast and punchy", tags: ["fast-paced", "action", "thriller"] },
      { label: "Steady cinematic build", tags: ["slow-burn", "epic", "character-driven"] },
      { label: "Mix of both", tags: ["adventure", "drama", "high-stakes"] },
      { label: "Puzzle-box with twists", tags: ["mystery", "twisty", "mind-game"] }
    ]
  },
  {
    text: "Pick the core vibe.",
    options: [
      { label: "Hopeful and inspiring", tags: ["hopeful", "uplifting"] },
      { label: "Dark and haunting", tags: ["dark", "psychological"] },
      { label: "Epic worldbuilding", tags: ["worldbuilding-heavy", "epic"] },
      { label: "Grounded social themes", tags: ["grounded", "social-commentary", "political"] }
    ]
  },
  {
    text: "Final filter: what should the ending leave you with?",
    options: [
      { label: "Mind blown", tags: ["twisty", "philosophical"] },
      { label: "Emotionally full", tags: ["emotional", "character-driven"] },
      { label: "Ready for more action", tags: ["action", "high-stakes"] },
      { label: "Quietly reflective", tags: ["slow-paced", "bittersweet"] }
    ]
  }
];

const state = {
  index: 0,
  answers: []
};

const questionText = document.getElementById("question-text");
const progressText = document.getElementById("progress-text");
const optionsWrap = document.getElementById("options");
const resultsWrap = document.getElementById("results");
const restartBtn = document.getElementById("restart-btn");

function typeText(element, text, speed = 22) {
  return new Promise((resolve) => {
    element.textContent = "";
    element.classList.add("typing");
    let i = 0;
    const timer = setInterval(() => {
      element.textContent += text[i] || "";
      i += 1;
      if (i > text.length) {
        clearInterval(timer);
        element.classList.remove("typing");
        resolve();
      }
    }, speed);
  });
}

async function renderQuestion() {
  const q = questions[state.index];
  progressText.textContent = `Question ${state.index + 1} of ${questions.length}`;
  await typeText(questionText, q.text);
  optionsWrap.innerHTML = "";

  q.options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "option-btn";
    button.type = "button";
    button.textContent = option.label;
    button.addEventListener("click", () => {
      state.answers.push(option.tags);
      state.index += 1;
      if (state.index < questions.length) {
        renderQuestion();
      } else {
        showResults();
      }
    });
    optionsWrap.appendChild(button);
  });
}

function scoreCatalog() {
  const weightedTags = state.answers.flat();
  return catalog
    .map((item) => {
      let score = 0;
      weightedTags.forEach((tag, idx) => {
        const weight = 1 + idx * 0.07;
        if (item.type === tag) {
          score += 3 * weight;
        }
        if (item.tags.includes(tag)) {
          score += 1.8 * weight;
        }
      });

      const broadCoverageBonus = item.tags.filter((tag) =>
        knowledgeBase.genres.includes(tag) || knowledgeBase.subGenres.includes(tag) || knowledgeBase.themes.includes(tag)
      ).length * 0.03;

      return { ...item, score: Number((score + broadCoverageBonus).toFixed(2)) };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);
}

function showResults() {
  progressText.textContent = "Profile complete. Ranked recommendations:";
  optionsWrap.innerHTML = "";
  restartBtn.hidden = false;
  typeText(questionText, "The shadows have aligned. Here are your best matches.");

  const picks = scoreCatalog();
  resultsWrap.innerHTML = picks
    .map((pick, index) => {
      const matched = pick.tags.filter((tag) => state.answers.flat().includes(tag)).slice(0, 3);
      return `
      <article class="result-card">
        <img src="${pick.image}" alt="${pick.title} cover art" loading="lazy" />
        <div class="result-meta">
          <p class="rank-badge"><span class="rank-dot"></span>Rank #${index + 1} • Match score ${pick.score}</p>
          <h3>${pick.title}</h3>
          <p class="meta-line">Type: ${pick.type}</p>
          <p class="reason-line">Why: ${matched.join(", ") || "strong all-round fit"}</p>
        </div>
      </article>`;
    })
    .join("");
}

restartBtn.addEventListener("click", () => {
  state.index = 0;
  state.answers = [];
  restartBtn.hidden = true;
  resultsWrap.innerHTML = "";
  renderQuestion();
});

renderQuestion();
