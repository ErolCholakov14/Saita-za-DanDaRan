function searchCar() {

    let search = document.getElementById("search").value;

    let cars = document.getElementsByClassName("car");

    for (let i = 0; i < cars.length; i++) {

        let name = cars[i].getElementsByTagName("h3")[0].innerText;

        if (name.toLowerCase().includes(search.toLowerCase())) {
            cars[i].style.display = "block";
        }
        else {
            cars[i].style.display = "none";
        }

    }
}

function showPhone() {
    document.getElementById("phone").innerText = "Телефон: 0888123456";
}

function showPhone2() {
    document.getElementById("phone2").innerText = "Телефон: 0888234567";
}

function showPhone3() {
    document.getElementById("phone3").innerText = "Телефон: 0888345678";
}