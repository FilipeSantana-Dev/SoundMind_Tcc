const AI_API_KEY = "SUA_CHAVE_DE_IA";         // Chave da API de IA (ex: OpenAI)
const MUSIC_API_KEY = "SUA_CHAVE_DE_MUSICA"; // Chave da API de música (ex: Spotify, Deezer)

const generateBtn = document.getElementById("generateBtn");
const inputText = document.getElementById("inputText");
const playlistResult = document.getElementById("playlistResult");

generateBtn.addEventListener("click", async () => {
  const userInput = inputText.value.trim();
  if (!userInput) {
    alert("Por favor, descreva como você está se sentindo.");
    return;
  }

  try {
    // 🔍 Etapa 1: Enviar texto para a API de IA
    const emotionResponse = await fetch("https://api.ia-emocional.com/analisar", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${AI_API_KEY}`,
      },
      body: JSON.stringify({ texto: userInput }),
    });

    const emotionData = await emotionResponse.json();
    const estadoEmocional = emotionData.estado || "relaxado"; // fallback

    // 🎵 Etapa 2: Buscar playlist com base no estado emocional
    const musicResponse = await fetch("https://api.musica.com/playlist", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${MUSIC_API_KEY}`,
      },
      body: JSON.stringify({ emocao: estadoEmocional }),
    });

    const musicData = await musicResponse.json();

    // 🎧 Exibir resultado
    playlistResult.innerHTML = `
      <h3>Playlist para ${estadoEmocional.charAt(0).toUpperCase() + estadoEmocional.slice(1)}</h3>
      <p>Gerado por IA com base no seu estado emocional:</p>
      <ul>
        ${musicData.tracks.map(track => `<li>${track.title} — ${track.artist}</li>`).join("")}
      </ul>
    `;
    playlistResult.classList.remove("hidden");

  } catch (error) {
    console.error("Erro ao gerar playlist:", error);
    alert("Ocorreu um erro ao gerar a playlist. Tente novamente.");
  }
});