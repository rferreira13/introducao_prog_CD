(function () {
  function applyLink() {
    try {

      var el = document.querySelector(".md-header__topic .md-ellipsis");
      if (!el) return;

      var nome = "Rafael Marinho Ferreira";
      var url = "https://www.linkedin.com/in/rafael-ferreira-data-scientist/";

      var before = document.createTextNode("Estudos de ");
      var after = document.createTextNode(" em Introdução à Programação para Ciência de Dados");

      var a = document.createElement("a");
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = nome;

      a.style.textDecoration = "none";

      // Substitui o conteúdo atual
      el.textContent = "";
      el.appendChild(before);
      el.appendChild(a);
      el.appendChild(after);
    } catch (e) {

      console && console.debug && console.debug("brand-linkedin error:", e);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyLink);
  } else {
    applyLink();
  }

  document.addEventListener("DOMContentSwitch", applyLink);
})();
