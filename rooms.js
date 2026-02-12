function toggleMenu() {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const closeMenu = document.querySelector('.close-menu');

    navbar.classList.toggle('active');

    if (navbar.classList.contains('active')) {
        hamburger.style.display = 'none';
        closeMenu.style.display = 'block';
    } else {
        hamburger.style.display = 'block';
        closeMenu.style.display = 'none';
    }
}


// -------- hamburgeri მიწერია ----------


let section = document.querySelector(".roomscards");


let roomsData = [];

fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetAll")
    .then(response => response.json())
    .then(data => {
        roomsData = data;
    });

function filterRooms(hotelId) {
    showRooms(hotelId);
}

function showRooms(hotelId) {
    section.innerHTML = '';

    let filteredRooms;
    if (hotelId === 'all') {
        filteredRooms = roomsData;
    } else {
        filteredRooms = roomsData.filter(room => room.hotelId === hotelId);
    }

    filteredRooms.forEach(room => {
        section.innerHTML += gamotanaRooms(room);
    });
}






fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetAll")
    .then(wamogeba => wamogeba.json())
    .then(wamoigo => {
        console.log(wamoigo)
        wamoigo.forEach((cards) => section.innerHTML += gamotanaRooms(cards))
    });


function gamotanaRooms(room) {
    return `
  <div class="cardss_divv">
        <img class="cardss_img"  src=" ${room.images[0].source}"  />
         <div class="cardss_div" >
             <p>${room.name}</p>
             <p class="cardss_p"> ფასი: ${room.
            pricePerNight} $</p>
             
         </div>
         <button class="cardss_button" > <a href="booknow.html"> Book Now </a> </button>
    </div>
 
     `
}





function gamotanaRooms(room) {
    return `
    <div class="cardss_divv">
        <img class="cardss_img" src="${room.images[0].source}" />
        <div class="cardss_div">
            <p>${room.name}</p>
            <p class="cardss_p">ფასი: ${room.pricePerNight} $</p>
        </div>
        <button class="cardss_button">
            <a href="booknow.html?roomId=${room.id}">Book Now</a>
        </button>
    </div>
    `;
}


document.getElementById('priceRange').addEventListener('input', function () {
    var priceValue = this.value;
    document.getElementById('maxPrice').value = priceValue;
});
document.getElementById('maxPrice').addEventListener('input', function () {
    var priceValue = this.value;
    document.getElementById('priceRange').value = priceValue;
});

document.getElementById('resetFilter').addEventListener('click', function () {
    document.getElementById('priceRange').value = 1000;
    document.getElementById('maxPrice').value = 1000;
    document.getElementById('roomTypeSelect').value = '';
    document.getElementById('checkInDate').value = '';
    document.getElementById('checkOutDate').value = '';

    filterRooms('all');
});





function showRooms(hotelId) {
    section.innerHTML = '';

    let filteredRooms;
    if (hotelId === 'all') {
        filteredRooms = roomsData;
    } else {
        filteredRooms = roomsData.filter(room => room.hotelId === hotelId);
    }

    filteredRooms.forEach(room => {
        section.innerHTML += createRoomCard(room);
    });
}

function createRoomCard(room) {
    return `
    <div class="cardss_divv">
        <img class="cardss_img" src="${room.images[0].source}" />
        <div class="cardss_div">
            <p>${room.name}</p>
            <p class="cardss_p">ფასი: ${room.pricePerNight} $</p>
        </div>
        <button class="cardss_button">
            <a href="booknow.html?roomId=${room.id}">Book Now</a>
        </button>
    </div>
    `;
}





