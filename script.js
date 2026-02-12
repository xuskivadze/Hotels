let section = document.querySelector(".cardss");


fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetAll")
    .then(wamogeba => wamogeba.json())
    .then(wamoigo => {
        console.log(wamoigo)
        wamoigo.splice(6);
        wamoigo.forEach((cards) => section.innerHTML += gamotana(cards))
    });
;


function gamotana(cards) {
    console.log(cards)
    return `
 <div class="cardss_divv">
       <img class="cardss_img"  src=" ${cards.images[0].source}"  />
        <div class="cardss_div" >
            <p>${cards.name}</p>
            <p class="cardss_p"> ფასი: ${cards.
            pricePerNight} $</p>
            
        </div>
        <button class="cardss_button" > <a href="booknow.html"> Book Now </a> </button>
   </div>

    `

}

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





