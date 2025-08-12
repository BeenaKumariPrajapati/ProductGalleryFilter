const filterButtons = document.querySelectorAll(".filter-btn");
const productItems = document.querySelectorAll(".product-item");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");

    productItems.forEach(item => {
      if (filter === "all" || item.classList.contains(filter)) {
        item.style.display = "flex";
      } else {
        item.style.display = "none";
      }
    });
  });
});
