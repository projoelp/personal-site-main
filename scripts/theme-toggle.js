document.getElementById("theme-toggle").onclick = function() {
    let body = document.getElementsByTagName("body")[0];
    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {
        sessionStorage.setItem("theme", "dark");
    } else {
        sessionStorage.removeItem("theme");
    }
};

if (sessionStorage.getItem("theme") === "dark") {
    document.getElementsByTagName("body")[0].classList.add("dark");
}