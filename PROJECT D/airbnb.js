// airbnb.js - Complete Carousel Implementation
document.addEventListener('DOMContentLoaded', function() {
    console.log(" Airbnb Adventures - Initializing...");

    initializeCarousels();
    initializeEnhancedNavigation();
    initializeModalBookings();

     console.log(" All features initialized successfully!");
});

function initializeCarousels() {
    const carousels = document.querySelectorAll('.carousel');
    console.log(`Found ${carousels.length} carousels`);
    
    carousels.forEach((carousel, index) => {
        setupCarousel(carousel, index);
    });
}

function setupCarousel(carousel, index) {
    const prevBtn = carousel.querySelector('.prev');
    const nextBtn = carousel.querySelector('.next');
    const imagesContainer = carousel.querySelector('.carousel-images');
    const images = carousel.querySelectorAll('.carousel-images img');
    
    let currentIndex = 0;
    const totalImages = images.length;
    
    function updateCarouselPosition() {
        const offset = -currentIndex * 100;
        imagesContainer.style.transform = `translateX(${offset}%)`;
        updateButtonStates();
    }
    
    function updateButtonStates() {
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex === totalImages - 1;
        
        prevBtn.style.opacity = prevBtn.disabled ? '0' : '1';
        nextBtn.style.opacity = nextBtn.disabled ? '0' : '1';
        prevBtn.style.cursor = 'pointer';
        nextBtn.style.cursor ='pointer';
    }
    
    prevBtn.addEventListener('click', function() {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarouselPosition();
        }
    });
    
    nextBtn.addEventListener('click', function() {
        if (currentIndex < totalImages - 1) {
            currentIndex++;
            updateCarouselPosition();
        }
    });
    
    updateCarouselPosition();
}
// airbnb.js - Enhanced Navigation
function initializeEnhancedNavigation() {
    const navLinks = document.querySelectorAll('.navbar a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                smoothScrollToElement(targetElement);
            
                setActiveNavLink(this);
                
                highlightArrival(targetElement);
                
                updateBrowserURL(targetId);
            }
        });
    });
    
    initializeScrollSpy();
}

// 1. SMOOTH SCROLLING
function smoothScrollToElement(element) {
    const navbarHeight = document.querySelector('.navbar').offsetHeight;
    const targetPosition = element.offsetTop - navbarHeight - 20; 
    
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth' 
    });
}

// 2. ACTIVE STATE MANAGEMENT
function setActiveNavLink(clickedLink) {

    document.querySelectorAll('.navbar a').forEach(link => {
        link.classList.remove('active');
    });

    clickedLink.classList.add('active');
}

// 3. VISUAL FEEDBACK ON ARRIVAL
function highlightArrival(element) {
    element.style.transition = 'background-color 0.5s ease';
    element.style.backgroundColor = 'rgba(255, 90, 95, 0.1)';
    
    setTimeout(() => {
        element.style.backgroundColor = '';
    }, 1500);
}

// 4. UPDATE BROWSER URL
function updateBrowserURL(sectionId) {
    history.pushState(null, null, `#${sectionId}`);
}
// 5. SCROLLSPY TO HIGHLIGHT CURRENT SECTION
function initializeScrollSpy() {
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('[id]');
        const navLinks = document.querySelectorAll('.navbar a');
        const navbarHeight = document.querySelector('.navbar').offsetHeight;
        const scrollPosition = window.scrollY + navbarHeight + 100;
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });
}
// airbnb.js - Modal Booking System
function initializeModalBookings() {
    console.log("Initializing modal booking system...");
    
    const vehicleModal = document.getElementById('vehicleBookingModal');
    const propertyModal = document.getElementById('propertyBookingModal');
    
    const vehicleTriggers = document.querySelectorAll('.booking-vehicle-trigger');
    const bookNowTriggers = document.querySelectorAll('.book-now-trigger');
    
    const closeButtons = document.querySelectorAll('.close-modal');
    
    vehicleTriggers.forEach(trigger => {
        trigger.addEventListener('click', function(e) {
            e.preventDefault();
            openVehicleBookingModal();
        });
    });
    
    bookNowTriggers.forEach(trigger => {
        trigger.addEventListener('click', function(e) {
            e.preventDefault();
            openPropertyBookingModal();
        });
    });
    
    closeButtons.forEach(button => {
        button.addEventListener('click', closeModals);
    });
    
    window.addEventListener('click', function(e) {
        if (e.target === vehicleModal) closeModals();
        if (e.target === propertyModal) closeModals();
    });
   
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeModals();
    });
   
    initializePropertySelection();
    
    initializeFormSubmissions();
}

function openVehicleBookingModal() {
    const modal = document.getElementById('vehicleBookingModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; 
    
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('pickupDate').min = today;
    
    console.log("Vehicle booking modal opened");
}

function openPropertyBookingModal() {
    const modal = document.getElementById('propertyBookingModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('checkinDate').min = today;
    
    document.getElementById('checkinDate').addEventListener('change', function() {
        document.getElementById('checkoutDate').min = this.value;
    });
    
    console.log("Property booking modal opened");
}

function closeModals() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.style.display = 'none';
    });
    document.body.style.overflow = 'auto'; 

    document.getElementById('vehicleBookingForm').reset();
    document.getElementById('propertyBookingForm').reset();
    
    resetPropertySelection();
    
    console.log("Modals closed");
}

function initializePropertySelection() {
    const propertyOptions = document.querySelectorAll('.property-option');
    const propertyForm = document.getElementById('propertyBookingForm');
    const propertySelection = document.querySelector('.property-selection');
    
    propertyOptions.forEach(option => {
        option.addEventListener('click', function() {

            propertyOptions.forEach(opt => opt.classList.remove('selected'));
            
            this.classList.add('selected');
    
            const propertyName = this.querySelector('h4').textContent;
            document.getElementById('selectedPropertyName').textContent = `Selected: ${propertyName}`;
            this.dataset.type;
            
            propertySelection.style.display = 'none';
            propertyForm.style.display = 'block';
        });
    });
    
    document.querySelector('.back-btn').addEventListener('click', function() {
        propertyForm.style.display = 'none';
        propertySelection.style.display = 'block';
        resetPropertySelection();
    });
}

function resetPropertySelection() {
    const propertyOptions = document.querySelectorAll('.property-option');
    propertyOptions.forEach(opt => opt.classList.remove('selected'));
    
    const propertySelection = document.querySelector('.property-selection');
    const propertyForm = document.getElementById('propertyBookingForm');
    
    propertySelection.style.display = 'block';
    propertyForm.style.display = 'none';
}

function initializeFormSubmissions() {

    document.getElementById('vehicleBookingForm').addEventListener('submit', function(e) {
        e.preventDefault();
        submitVehicleBooking(this);
    });
    
    document.getElementById('propertyBookingForm').addEventListener('submit', function(e) {
        e.preventDefault();
        submitPropertyBooking(this);
    });
}

function submitVehicleBooking(form) {
    const formData = new FormData(form);
    const bookingData = {
        vehicleType: document.getElementById('vehicleType').value,
        rentalPeriod: document.getElementById('rentalPeriod').value,
        pickupDate: document.getElementById('pickupDate').value,
        pickupTime: document.getElementById('pickupTime').value,
        pickupLocation: document.getElementById('pickupLocation').value,
        specialRequests: document.getElementById('specialRequests').value,
        passengers: document.getElementById('vehiclePassengers').value,
        timestamp: new Date().toISOString()
    };
    
    console.log('Vehicle Booking Submitted:', bookingData);
    
    showBookingSuccess('Vehicle', bookingData);
    closeModals();
}

function submitPropertyBooking(form) {
    const selectedProperty = document.querySelector('.property-option.selected h4').textContent;
    
    const formData = new FormData(form);
    const bookingData = {
        propertyType: selectedProperty,
        checkinDate: document.getElementById('checkinDate').value,
        checkoutDate: document.getElementById('checkoutDate').value,
        adults: document.getElementById('adults').value,
        children: document.getElementById('children').value,
        guestName: document.getElementById('guestName').value,
        guestEmail: document.getElementById('guestEmail').value,
        guestPhone: document.getElementById('guestPhone').value,
        specialRequests: document.getElementById('propertyRequests').value,
        timestamp: new Date().toISOString()
    };
    
    console.log('Property Booking Submitted:', bookingData);
    
    showBookingSuccess('Property', bookingData);
    closeModals();
}

function showBookingSuccess(type, data) {
    let message = '';
    
    if (type === 'Vehicle') {
        message = `🚗 Vehicle Booking Confirmed!\n\n` +
                 `Vehicle Type: ${data.vehicleType}\n` +
                 `Rental Period: ${data.rentalPeriod}\n` +
                 `Pickup: ${data.pickupDate} at ${data.pickupTime}\n` +
                 `Location: ${data.pickupLocation}\n` +
                 `Passengers: ${data.passengers}\n\n` +
                 `We'll contact you shortly to confirm details!`;
    } else {
        message = `🏠 Property Booking Confirmed!\n\n` +
                 `Property: ${data.propertyType}\n` +
                 `Check-in: ${data.checkinDate}\n` +
                 `Check-out: ${data.checkoutDate}\n` +
                 `Guests: ${data.adults} adults, ${data.children} children\n` +
                 `Name: ${data.guestName}\n` +
                 `Contact: ${data.guestPhone}\n\n` +
                 `Thank you for booking with Adventures Airbnb!`;
    }
    
    alert(message);

}
