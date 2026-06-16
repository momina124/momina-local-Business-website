const btn = document.getElementById("darkModeBtn");

btn.addEventListener("click", () => {
document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
btn.innerHTML = "☀️";
}else{
btn.innerHTML = "🌙";
}
});