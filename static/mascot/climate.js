// Months are on the destination's calendar. Weather weights set the rhythm of play.
window.RaskellClimate = (() => {
  const seasons = ["Spring", "Summer", "Autumn", "Winter"];
  const clear = { Clear: 56, Breezy: 17, Mist: 8, "Light rain": 14, Sunshower: 5 };
  const wet = { Clear: 15, Overcast: 12, Breezy: 10, Mist: 9, "Light rain": 42, Sunshower: 12 };
  const cool = { Clear: 28, Overcast: 18, Breezy: 16, Mist: 10, "Light rain": 26, Sunshower: 2 };
  const snowy = { Clear: 29, Overcast: 11, Breezy: 10, Mist: 11, "Light rain": 19, Snow: 20 };
  const maritime = { Clear: 35, Breezy: 33, Mist: 9, "Light rain": 15, Sunshower: 8 };
  const foggy = { Clear: 25, Breezy: 17, Mist: 58 };
  const harbourSpring = { Clear: 17, Overcast: 8, Breezy: 12, Mist: 29, "Light rain": 29, Sunshower: 5 };
  const dry = { Clear: 75, Breezy: 25 };
  const fairCoast = { Clear: 64, Breezy: 23, Mist: 6, "Light rain": 5, Sunshower: 2 };
  const islandSummer = { Clear: 62, Breezy: 24, "Light rain": 8, Sunshower: 6 };
  const phase = (month, season, skies, label = season) => ({ month, season, skies, label });
  const mainland = [
    phase(3, "Spring", clear), phase(6, "Summer", wet, "Baiu rains"),
    phase(8, "Summer", clear), phase(9, "Autumn", clear), phase(12, "Winter", snowy)
  ];
  const coral = [
    phase(3, "Spring", maritime), phase(5, "Spring", wet, "Baiu rains"),
    phase(7, "Summer", islandSummer), phase(10, "Autumn", maritime), phase(12, "Winter", cool, "Mild winter")
  ];
  const harbour = [
    phase(3, "Spring", harbourSpring, "Misty spring"), phase(5, "Summer", wet, "Monsoon season"),
    phase(10, "Autumn", fairCoast, "Dry autumn"), phase(12, "Winter", cool, "Cool winter")
  ];
  const bay = [
    phase(3, "Spring", maritime), phase(6, "Summer", foggy, "Fog season"),
    phase(9, "Autumn", fairCoast, "Clear autumn"), phase(12, "Winter", wet, "Rainy winter")
  ];
  const rhine = [phase(3, "Spring", clear), phase(6, "Summer", clear), phase(9, "Autumn", cool), phase(12, "Winter", snowy)];
  const coast = summer => [
    phase(3, "Spring", maritime), phase(6, "Summer", summer, "Dry summer"),
    phase(9, "Autumn", maritime), phase(12, "Winter", wet, "Rainy winter")
  ];
  const andes = [
    phase(3, "Autumn", clear), phase(6, "Winter", wet, "Rainy winter"),
    phase(9, "Spring", clear), phase(12, "Summer", dry, "Dry summer")
  ];

  const foothills = { calendar: mainland, daylightSwing: 1.3, seasonalTrees: true, fireflies: true };
  const coastLight = { coastal: true, mild: true, daylightSwing: 1.2 };
  const regions = {
    home: foothills,
    lake: { ...foothills, morningMist: 1.8 },
    town: { ...foothills, fireflies: false },
    terraces: { ...foothills, morningMist: 1.5 },
    bus: foothills,
    shore: { ...coastLight, calendar: coral, daylightSwing: .8 },
    hongkong: { ...coastLight, calendar: harbour, daylightSwing: .7 },
    sf: { ...coastLight, calendar: bay, marineFog: true },
    basel: { calendar: rhine, daylightSwing: 1.9, seasonalTrees: true, morningMist: 1.5 },
    telaviv: { ...coastLight, calendar: coast(dry), dryGrass: true },
    santiago: { calendar: andes, daylightSwing: 1.25, southern: true, seasonalTrees: true, dryGrass: true },
    corfu: { ...coastLight, calendar: coast(islandSummer), daylightSwing: 1.4, dryGrass: true }
  };

  function localPhase(region, month, choice) {
    const calendar = region.calendar;
    const current = calendar.findLast(p => p.month <= month) || calendar.at(-1);
    return calendar.find(p => p.label === choice) || calendar.find(p => p.season === choice) || current;
  }
  function weatherWeights(region, phase, period) {
    const daylight = ["Morning", "Noon", "Afternoon", "Late afternoon"].includes(period);
    const morning = period === "Dawn" || period === "Morning";
    const weights = { ...phase.skies };
    if (!daylight) delete weights.Sunshower;
    if (morning && weights.Mist) weights.Mist *= region.morningMist || 1.35;
    return weights;
  }
  function pickWeather(weights, roll) {
    const total = Object.values(weights).reduce((a, b) => a + b, 0);
    let remaining = roll * total;
    for (const [weather, weight] of Object.entries(weights)) {
      remaining -= weight;
      if (remaining < 0) return weather;
    }
    return "Clear";
  }
  function weatherLabel(region, weather) {
    if (region.coastal && weather === "Breezy") return "Sea breeze";
    if (region.marineFog && weather === "Mist") return "Coastal fog";
    return weather;
  }
  return { regions, seasons, localPhase, weatherWeights, pickWeather, weatherLabel };
})();
