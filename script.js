function searchCar() {

    let search = document.getElementById("search").value.toLowerCase();

    let fuel = document.getElementById("fuel").value;

    let year = Number(document.getElementById("year").value);

    let price = Number(document.getElementById("price").value);

    let cars = document.getElementsByClassName("car");

    for (let i = 0; i < cars.length; i++) {

        let name = cars[i].getElementsByTagName("h3")[0].innerText.toLowerCase();

        let carFuel = cars[i].getAttribute("data-fuel");

        let carYear = Number(cars[i].getAttribute("data-year"));

        let carPrice = Number(cars[i].getAttribute("data-price"));

        if (
            name.includes(search) &&
            (fuel == "" || carFuel == fuel) &&
            carYear >= year &&
            (price == 0 || carPrice <= price)
        ) {
            cars[i].style.display = "";
        }
        else {
            cars[i].style.display = "none";
        }

    }
}

function resetFilters() {

    document.getElementById("search").value = "";
    document.getElementById("fuel").value = "";
    document.getElementById("year").value = "0";
    document.getElementById("price").value = "0";

    searchCar();
}

function showPhone(button) {

    let car = button.parentElement;

    let phone = car.getElementsByClassName("phone")[0];

    phone.innerText = "Телефон: 0888123456";

}
