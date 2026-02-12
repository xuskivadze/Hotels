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




let section = document.querySelector(".hotels");

fetch("https://hotelbooking.stepprojects.ge/api/Hotels/GetAll")
.then(wamogeba => wamogeba.json() )
.then( wamoigo => {
   wamoigo.forEach( (hotelss) => section.innerHTML += hotelscards(hotelss))
});

function hotelscards(hotelss){
    console.log(hotelss)
    return `
 <div class="cardss_divv">
       <img class="cardss_img"  src=" ${hotelss.featuredImage}"  />
        <div class="cardss_div" >
            <p>${hotelss.name}</p>
            
            
        </div>
        <button class="cardss_button" > <a href="rooms.html">VIEW ROOMS</a>  </button>
   </div>

    `
}



