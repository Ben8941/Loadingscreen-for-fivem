let progress = 0;
const bar = document.getElementById("progressbar");
const tip = document.getElementById("hint-text");

setInterval(() => {
    if (progress < 100) {
        progress += Math.random() * 5;
        bar.style.width = progress + "%";
    }
}, 500);

fetch('locale.json')
  .then(response => response.json())
  .then(data => {
      document.getElementById('server-name').innerText = data.serverName;
      document.getElementById('connecting').innerText = data.subtitle;

      const tips = data.tips;
      let index = 0;
      setInterval(() => {
          document.getElementById('hint-text').innerText = tips[index];
          index = (index + 1) % tips.length;
      }, 4000);
  })
  .catch(err => console.error("local.json error:", err));