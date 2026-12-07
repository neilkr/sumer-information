const cities = {
  uruk: { number: "01 / 05", symbol: "𒀭", label: "THE GREAT CITY", name: "Uruk", description: "One of the world's earliest great cities, Uruk was home to monumental temples and some of the earliest known writing.", known: "Early writing & grand temples" },
  nippur: { number: "02 / 05", symbol: "✳", label: "THE SACRED CENTER", name: "Nippur", description: "A sacred city for many Sumerians, Nippur was home to the great temple of Enlil, an important god of wind and authority.", known: "Enlil's temple & religious life" },
  lagash: { number: "03 / 05", symbol: "𒀸", label: "THE CITY-STATE", name: "Lagash", description: "Lagash was a powerful city-state known through inscriptions, beautiful carved monuments, and a long rivalry with nearby Umma.", known: "Art, rulers & ancient inscriptions" },
  ur: { number: "04 / 05", symbol: "𒆳", label: "THE ROYAL CITY", name: "Ur", description: "A thriving city near the ancient Gulf, Ur is famous for its royal cemetery and the great ziggurat built under King Ur-Nammu.", known: "Royal tombs & the Great Ziggurat" },
  eridu: { number: "05 / 05", symbol: "≈", label: "THE ANCIENT BEGINNING", name: "Eridu", description: "Sumerian tradition remembered Eridu as the first city. Its long history includes temples associated with Enki, god of wisdom and fresh water.", known: "Early temples & the god Enki" }
};

const pins = document.querySelectorAll(".map-pin");
pins.forEach((pin) => {
  pin.addEventListener("click", () => {
    const city = cities[pin.dataset.city];
    if (!city) return;
    for (const otherPin of pins) {
      const selected = otherPin === pin;
      otherPin.classList.toggle("active", selected);
      otherPin.setAttribute("aria-pressed", String(selected));
    }
    for (const field of ["number", "symbol", "label", "name", "description", "known"]) {
      document.getElementById(`city-${field}`).textContent = city[field];
    }
  });
});
