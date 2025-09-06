
let para = document.getElementById("para")

onlineCompiler = () => {
    if (navigator.onLine) {
        para.innerText = " ✔️ You are online"
        para.style.color = "green"
    } else {
         para.innerText = "❌ You are offline"
       para.style.color = "red"
    }

}
onlineCompiler()
window.addEventListener("online" , onlineCompiler)
window.addEventListener("offline" , onlineCompiler)