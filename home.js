{
const $ = id => document.getElementById(id);

// The month that fills in. Without this script, the page shows the finished painting.
const month = $("month"), count = $("count"), add = $("add"), all = $("all");
const picture = day => `pictures/month-${String(day).padStart(2, "0")}.webp`;
const loaded = {};
const load = day => loaded[day] ??= new Promise(done => {
  const image = new Image();
  image.onload = image.onerror = done;
  image.src = picture(day);
});
let day = 0, run = 0;
const words = () => day === 0 ? "A bare canvas, ready when you are"
  : day === 20 ? "20 days painted, and it’s finished!"
  : day === 1 ? "1 day painted" : `${day} days painted`;
async function show(next, turn) {
  await load(next);
  if (turn !== run) return;
  day = next;
  month.src = picture(day);
  month.alt = day === 20 ? "A finished painting of a haystack at sunset"
    : day === 0 ? "A bare canvas" : "A painting of a haystack at sunset, partly filled in";
  count.textContent = words();
  add.textContent = day === 20 ? "Start again" : "Paint a day";
}
add.onclick = () => { const next = day === 20 ? 0 : day + 1; show(next, ++run); if (next < 20) load(next + 1); };
all.onclick = async () => {
  const turn = ++run;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return show(20, turn);
  for (let next = day === 20 ? 0 : day + 1; next <= 20 && turn === run; next++) {
    await show(next, turn);
    await new Promise(done => setTimeout(done, 170));
  }
};
$("try").hidden = false;
show(3, run);

// June 2026 begins on a Monday. Each painted day has the color of its dab.
const dabs = { 2: "#93C0DB", 4: "#F4C76B", 7: "#A9C78A", 9: "#93C0DB", 12: "#F39C7C", 13: "#F4C76B", 17: "#B9AEEA", 20: "#F5A6B9", 21: "#93C0DB", 24: "#F39C7C", 26: "#A9C78A", 28: "#F5A6B9" };
$("cal").innerHTML = "<span></span>" + Array.from({ length: 30 }, (_, i) =>
  dabs[i + 1] ? `<span class="dab" style="--c:${dabs[i + 1]}">${i + 1}</span>` : `<span>${i + 1}</span>`).join("");

// The reminder sounds.
const player = new Audio();
const quiet = () => document.querySelectorAll("#sounds .on").forEach(button => button.classList.remove("on"));
player.onended = quiet;
$("sounds").onclick = event => {
  const button = event.target.closest("button");
  if (!button) return;
  quiet();
  button.classList.add("on");
  player.src = `sounds/${button.dataset.s}.mp3`;
  player.play().catch(quiet);
};

// Sharing. Phones open their own share sheet, and other computers copy the address.
$("share").onclick = async () => {
  const url = "https://dailydoodleapp.com/";
  try {
    if (navigator.share) return await navigator.share({ title: "Daily Doodle", url });
  } catch (error) {
    if (error.name === "AbortError") return;
  }
  try {
    await navigator.clipboard.writeText(url);
    $("sent").textContent = "Link copied. Paste it into a message.";
  } catch {
    $("sent").textContent = "Send them to dailydoodleapp.com";
  }
};
}
