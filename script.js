const listItems = document.querySelectorAll("li");

listItems.forEach((item) => {
  item.addEventListener("mouseover", () => {
    item.querySelector("path").classList.add("path");
  });

  item.addEventListener("mouseout", () => {
    item.querySelector("path").classList.remove("path");
  });
});
