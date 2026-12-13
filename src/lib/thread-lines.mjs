// Static ink for the social card and for browsers without WebGL.
export const lines = `<svg viewBox="0 0 1200 480" preserveAspectRatio="none" fill="none" stroke="currentColor">
  ${Array.from({ length: 26 }, (_, i) => {
    const t = i / 25;
    const d = `M0 ${30 + 106*t} C290 ${135 + 100*t} 368 ${0 + 51*t} 670 ${102 + 90*t} S920 ${210 + 335*t} 1200 ${100 + 222*t}`;
    return `<path opacity="${(.075 + .28*t*t).toFixed(3)}" d="${d}"/>`;
  }).join("")}
</svg>`;
