//@ts-check

let element = document.querySelector("#visitor-count");
if (element === null) throw new Error("#visitor-count element not found");

/**
 *
 * @param {number} count
 */
function initVisitorCount(count) {
  let padSize = 3;

  if (count >= 1_000) {
    padSize = 4;
  }
  if (count >= 10_000) {
    padSize = 5;
  } else if (count >= 100_000) {
    padSize = 6;
  }

  const chars = visitorCount.toString().padStart(padSize, "0").split("");

  for (const char of chars) {
    const img = document.createElement("img");
    img.src = `./assets/${char}.gif`;
    element?.appendChild(img);
  }
}

let visitorCount = 0;
initVisitorCount(visitorCount);
