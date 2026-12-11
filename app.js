function openMenu() {
    let menu = document.getElementById("menu");
    menu.style.display = "flex";
      menu.style.transform = "scale(1)";
      menu.style.opacity = "1";
}

function closeMenu() {
    let menu = document.getElementById("menu");
    menu.style.transform = "scale(0)";
    menu.style.opacity = "0";
      menu.style.display = "none";
}
