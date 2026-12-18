const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
    const mySrc = myImage.getAttribute("src");

    if(mySrc === "images/13455740365_f39d9c2248_w.jpg") {
        myImage.setAttribute("src", "images/500px-Egusi_soup_with_ponmo_and_beef.jpg");
    } else {
        myImage.setAttribute("src", "images/13455740365_f39d9c2248_w.jpg");
    }
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
    const myName = prompt("Please enter your name");
    localStorage.setItem("name", myName);
    myHeading.textContent = `${myName}, Egusi Soup sweet oo!`;
}

if (!localStorage.getItem("name")) {
    setUserName();
} else {
    const storedName = localStorage.getItem("name");
    myHeading.textContent = `${storedName}, Egusi Soup sweet oo!`;
}

myButton.addEventListener("click", () => {
    setUserName();
})