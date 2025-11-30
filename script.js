const form = document.getElementById("form");
const input = document.getElementById("input");
const list = document.getElementById("list");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const text = input.value.trim();
    if (text === "") return;

    const li = document.createElement("li");
    li.className = "list-group-item";

    li.onclick = function() {
        li.classList.toggle("done");
    }

    li.ondblclick = function() {
        li.remove();
    }

    li.textContent = text;
    list.appendChild(li);

    input.value = "";
});
