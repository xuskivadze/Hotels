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



let tbody = document.querySelector(".tbodyy");

fetch("https://hotelbooking.stepprojects.ge/api/Booking", {
    headers: {
        'accept': '*/*'  
    }
})
.then(response => {
    if (!response.ok) {
        throw new Error(`Error: ${response.statusText}`);
    }
    return response.json();  
})
.then(data => {
    console.log('Received data:', data); 
    data.forEach(item => {
        let row = document.createElement("tr");
        row.innerHTML = `
            <td>${item.customerName}</td>  
            <td>${item.isConfirmed ? "Confirmed" : "Pending"}</td> 
            <td>${item.checkInDate}</td>  
            <td>${item.checkOutDate}</td> 
            <td>${item.totalPrice}</td> 
            <td><button class="btn btn-danger" onclick="deleteBooking(${item.id})">Delete</button></td>  <!-- მოქმედება: წაშლა -->
        `;
        tbody.appendChild(row);  
    });
})
.catch(error => {
    console.error("Error:", error); 
    alert("Failed to load booking data.");
});
