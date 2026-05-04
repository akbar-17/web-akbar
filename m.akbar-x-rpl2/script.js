document.querySelectorAll('.card').forEach((card, i) => {
  let clicked = false;

  card.addEventListener('click', () => {
    if (!clicked) {
      card.style.background = "#dff9fb";
      card.textContent = "Clicked!";
      clicked = true;
    } else {
      card.style.background = "gold";
      card.textContent = `Content ${i + 1}`;
      clicked = false;
    }
  });
});