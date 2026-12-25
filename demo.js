// A small copy of what the app does: tap a label to peel it off, and the addresses move to the ones that are left.
const demo = document.querySelector("[data-demo]");
if (demo) {
  const cells = [...demo.querySelectorAll(".cell")];
  const addresses = JSON.parse(demo.dataset.addresses);
  const words = JSON.parse(demo.dataset.words);
  const status = demo.parentElement.querySelector("output");

  const place = () => {
    const free = cells.filter((cell) => cell.getAttribute("aria-pressed") === "false");
    cells.forEach((cell) => { cell.textContent = ""; cell.setAttribute("aria-label", words.gone); });
    free.forEach((cell, index) => {
      const address = addresses[index] ?? "";
      cell.textContent = address;
      cell.setAttribute("aria-label", address.replaceAll("\n", ", ") || words.blank);
    });
    status.textContent = free.length >= addresses.length
      ? words.fits.replace("{n}", free.length)
      : words.more.replace("{n}", addresses.length - free.length);
  };

  demo.addEventListener("click", (event) => {
    const cell = event.target.closest(".cell");
    if (!cell) return;
    cell.setAttribute("aria-pressed", String(cell.getAttribute("aria-pressed") === "false"));
    place();
  });
  place();
}
