const GOOGLE_MAPS_API_KEY = "SUA_CHAVE_DE_API"; // Substitua pela sua chave real
const searchBtn = document.getElementById("searchBtn");
const locationInput = document.getElementById("location");
const serviceSelect = document.getElementById("service");
const resultsSection = document.getElementById("results");
const institutionsList = document.getElementById("institutionsList");

searchBtn.addEventListener("click", async () => {
  const location = locationInput.value.trim();
  const service = serviceSelect.value;

  if (!location) {
    alert("Por favor, informe a localização.");
    return;
  }

  try {
    // Etapa 1: Geocodificar o local para obter latitude e longitude
    const geoRes = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(location)}&key=${GOOGLE_MAPS_API_KEY}`
    );
    const geoData = await geoRes.json();

    if (!geoData.results.length) {
      alert("Localização não encontrada.");
      return;
    }

    const { lat, lng } = geoData.results[0].geometry.location;

    // Etapa 2: Buscar instituições com base na localização e tipo de serviço
    const query = service === "Todos os serviços" ? "centro de saúde ansiedade" : service;

    const placesRes = await fetch(
      `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(query)}+perto+de+${lat},${lng}&key=${GOOGLE_MAPS_API_KEY}`
    );
    const placesData = await placesRes.json();

    institutionsList.innerHTML = "";

    if (!placesData.results.length) {
      institutionsList.innerHTML = "<p>Nenhuma instituição encontrada.</p>";
    } else {
      placesData.results.forEach(place => {
        const div = document.createElement("div");
        div.className = "institution";
        div.innerHTML = `
          <h3>${place.name}</h3>
          <p>${place.formatted_address}</p>
          <p><strong>Nota:</strong> ${place.rating || "N/A"} ⭐</p>
        `;
        institutionsList.appendChild(div);
      });
    }

    resultsSection.classList.remove("hidden");
  } catch (error) {
    console.error("Erro ao buscar instituições:", error);
    alert("Ocorreu um erro ao buscar instituições. Tente novamente.");
  }
});