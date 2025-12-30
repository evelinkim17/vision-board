async function getAIKeywords(goal) {
  console.log("Fetching AI keywords for:", goal);

  const res = await fetch("http://localhost:5000/interpret", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ goal })
  });

  console.log("Fetch status:", res.status);

  const data = await res.json();
  console.log("AI keywords:", data.keywords);

  return data.keywords;
}

function stabilizeQuery(keywords, goal) {
  const anchors = {
    money: [
      "cash finance wealth",
      "luxury lifestyle money",
      "investment success",
      "rich aesthetic workspace"
    ],
    travel: [
      "travel adventure aesthetic",
      "passport airplane journey",
      "mountain road trip",
      "solo travel lifestyle"
    ],
    fitness: [
      "gym workout aesthetic",
      "healthy body lifestyle",
      "fitness motivation",
      "workout routine"
    ],
    pilates: [
      "pilates reformer studio",
      "pilates workout aesthetic",
      "mindful movement pilates"
    ]
  };

  const key = goal.toLowerCase();
  const variations = anchors[key];

  // fallback for unknown goals
  if (!variations) {
    return `${keywords} lifestyle aesthetic`;
  }


  const randomAnchor =
    variations[Math.floor(Math.random() * variations.length)];

  
  return `${goal}, ${randomAnchor}, ${keywords}`;

}

async function generateBoard() {
  console.log("generateBoard called");

  const goalsInput = document.getElementById("goals").value;
  const board = document.getElementById("board");
  board.innerHTML = "";

  const goals = goalsInput.split(",").map(g => g.trim());

  for (const goal of goals) {
    if (!goal) continue;

    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.alt = goal;

    // ONE AI CALL
    const aiKeywords = await getAIKeywords(goal);
    const finalQuery = stabilizeQuery(aiKeywords, goal);

    const categoryMap = {
      money: "business,finance,wealth",
      travel: "travel,adventure,landscape",
      fitness: "fitness,gym,workout",
      pilates: "pilates,yoga,studio"
    };

    const category = categoryMap[goal.toLowerCase()] || "lifestyle";

    

  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
    finalQuery
  )}&per_page=1&client_id=${UNSPLASH_KEY}`;

  const res = await fetch(url);
  const data = await res.json();

  img.src = data.results[0]?.urls.regular;




    img.onerror = () => {
      img.src =
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800";
    };

    const text = document.createElement("p");
    text.textContent = goal;

    card.appendChild(img);
    card.appendChild(text);
    board.appendChild(card);
  }
}

async function downloadBoard() {
  const board = document.getElementById("board");

  if (!board || board.children.length === 0) {
    alert("Please generate your vision board first ");
    return;
  }

  const canvas = await html2canvas(board, {
    useCORS: true,
    backgroundColor: "#ffffff",
    scale: 2
  });

  const link = document.createElement("a");
  link.download = "vision-board.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

