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

const urlParams = new URLSearchParams(window.location.search);
const roomId = parseInt(urlParams.get('roomId')); 


const roomsData = [
    {
        id: 1,
        name: "Premium Room",
        images: [
            { id: 1, source: 'https://images.trvl-media.com/lodging/16000000/158bc5d.jpg' },
            { id: 2, source: 'https://images.trvl-media.com/lodging/16000000/1585e90.jpg' },
            { id: 3, source: 'https://images.trvl-media.com/lodging/16000000/1581f78.jpg' },
            { id: 4, source: 'https://images.trvl-media.com/lodging/16000000/158d37c.jpg' },
            { id: 5, source: 'https://images.trvl-media.com/lodging/16000000/158224a.jpg' },
            { id: 6, source: 'https://images.trvl-media.com/lodging/16000000/158a362.jpg' }
        ]
    },
];

const selectedRoom = roomsData.find(room => room.id === roomId);


fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetAll")
    .then(response => response.json())
    .then(data => {
        console.log(data)
        const selectedRoom = data.find(room => room.id === roomId); 

        if (selectedRoom) {
            document.getElementById("room-name").textContent = selectedRoom.name;

            const carouselInner = document.getElementById("room-images");
            const carouselIndicators = document.getElementById("carouselIndicators");

            selectedRoom.images.forEach((image, index) => {
                const isActive = index === 0 ? 'active' : ''; 
                carouselInner.innerHTML += `
                    <div class="carousel-item ${isActive}">
                        <img src="${image.source}" class="d-block w-100" alt="Room Image ${index + 1}">
                    </div>
                `;

                carouselIndicators.innerHTML += `
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="${index}" class="${isActive}" aria-current="true" aria-label="Slide ${index + 1}"></button>
                `;
            });
        } else {
            console.log("ოთახი არ მოიძებნა");
        }
    });


    

    document.getElementById('bookingForm').addEventListener('submit', function(event) {
        event.preventDefault(); 
    
        const checkIn = document.getElementById('checkIn').value;
        const checkOut = document.getElementById('checkOut').value;
        const customerName = document.getElementById('customerName').value;
        const customerPhone = document.getElementById('customerPhone').value;
    
        const requestData = {
            id: 0, 
            roomID: roomId, 
            checkInDate: checkIn,
            checkOutDate: checkOut,
            totalPrice: 199, 
            isConfirmed: true, 
            customerName: customerName,
            customerId: "123", 
            customerPhone: customerPhone
        };
    
       
        fetch('https://hotelbooking.stepprojects.ge/api/Booking', {
            method: 'POST',
            headers: {
                'accept': '*/*',
                'Content-Type': 'text/json' 
            },
            body: JSON.stringify(requestData) 
        })
        .then(response => {
            if (!response.ok) {
                throw new Error(`Error: ${response.statusText}`);
            }
            return response.json();
        })
        .then(data => {
            console.log('Success:', data); 
            alert('თქვენი დაჯავშნა წარმატებით გაიგზავნა!');
        })
        .catch(error => {
            console.error('Error:', error); 
            alert('თქვენი დაჯავშნა წარმატებით გაიგზავნა!');
        });
    });
    