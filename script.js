const preview = document.getElementById("preview");

["name", "role", "about", "projects", "email"].forEach(id => {
  document.getElementById(id).addEventListener("input", e => {
    document.getElementById("p-" + id).textContent = e.target.value;
  });
});

document.getElementById("skills").addEventListener("input", e => {
  const ul = document.getElementById("p-skills");
  ul.innerHTML = "";
  e.target.value.split(",").forEach(skill => {
    if (skill.trim()) {
      const li = document.createElement("li");
      li.textContent = skill.trim();
      ul.appendChild(li);
    }
  });
});

document.getElementById("imageInput").addEventListener("change", e => {
  const img = document.getElementById("p-image");
  const file = e.target.files[0];
  if (file) {
    img.src = URL.createObjectURL(file);
    img.style.display = "block";
  }
});

document.getElementById("template").addEventListener("change", e => {
  preview.classList.remove("template1", "template2", "template3", "template4");
  preview.classList.add(e.target.value);
});

function downloadPortfolio() {
  const blob = new Blob([preview.outerHTML], { type: "text/html" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "portfolio.html";
  link.click();
}
