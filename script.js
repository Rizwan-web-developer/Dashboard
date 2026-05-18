const container = document.querySelector(".container")
const hamburger = document.querySelector(".hamburger")
const logo = document.querySelector(".logo")
const bottom = document.querySelector(".bottom")
const icon = document.querySelector(".icon")
const item = document.querySelector("#item")
const item1 = document.querySelector("#item1")
const item2 = document.querySelector("#item2")
const item3 = document.querySelector("#item3")
const item4 = document.querySelector("#item4")


hamburger.addEventListener("click", () => {
    if (container.style.gridTemplateColumns === "60px 1fr") {
        container.style.gridTemplateColumns = "250px 1fr"
        container.style.transition = "0.5s"
        logo.style.display = "flex"
        bottom.style.display = "flex"
        item.style.display = "flex"
        item1.style.display = "flex"
        item2.style.display = "flex"
        item3.style.display = "flex"
        item4.style.display = "flex"


    } else {
        container.style.gridTemplateColumns = "60px 1fr"
        container.style.transition = "0.5s"
        icon.classList.add("active")
        bottom.style.display = "block"
        hamburger.style.marginBottom = "10px"
        logo.style.display = "none"
        item.style.display = "none"
        item1.style.display = "none"
        item2.style.display = "none"
        item3.style.display = "none"
        item4.style.display = "none"

    }
   
})