
document.getElementById("vuosi").textContent = new Date().getFullYear();
 
const napit = document.querySelectorAll(".filter-btn");
const kortit = document.querySelectorAll("#tyolista [data-kategoria]");
 
napit.forEach(function (nappi) {
  nappi.addEventListener("click", function () {
    const valittu = nappi.dataset.suodatin;
 
    napit.forEach(function (n) {
      n.classList.toggle("active", n === nappi);
      n.setAttribute("aria-pressed", n === nappi ? "true" : "false");
    });
 
    kortit.forEach(function (kortti) {
      kortti.hidden = valittu !== "kaikki" && kortti.dataset.kategoria !== valittu;
    });
  });
});
 
const lomake = document.getElementById("yhteyslomake");
const ilmoitus = document.getElementById("lomake-ilmoitus");
 
lomake.addEventListener("submit", function (event) {
  event.preventDefault(); 
 
  if (!lomake.checkValidity()) {
    lomake.classList.add("was-validated");
    return;
  }
 
  ilmoitus.hidden = false;
  lomake.reset();
  lomake.classList.remove("was-validated");
});
 