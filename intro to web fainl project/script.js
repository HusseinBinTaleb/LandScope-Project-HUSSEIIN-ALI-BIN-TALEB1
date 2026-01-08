// Simple functions - no complications
function showDetails(landId) {
    const details = {
        1: "Land in Riyadh, Al Aziziyah - 600m² - Perfect for residential development",
        2: "Commercial land in Riyadh, King Fahd District - 850m²",
        3: "Industrial land in Riyadh, Al Malaz - 1200m²",
        4: "Commercial land in Jeddah, Al Hamra - 2080m²",
        5: "Residential land in Jeddah Corniche - 1500m²",
        6: "Residential land in Dammam, Al Shati - 300m²",
        7: "Industrial land in Dammam, King Fahd Port - 950m²",
        8: "Commercial land in Mecca, Al Aziziyah - 800m²",
        9: "Residential land in Mecca, Al Haram District - 650m²",
        10: "Commercial land in Medina, Al Haram Area - 750m²",
        11: "Residential land in Medina, Quba District - 920m²"
    };
    alert(details[landId] || "No details available");
}

function bookLand(landId) {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        alert("Please log in first to book a land.");
        return;
    }
    
    if (confirm("Do you want to book this land?")) {
        let bookings = JSON.parse(localStorage.getItem('bookings')) || {};
        if (!bookings[currentUser]) {
            bookings[currentUser] = [];
        }
        if (!bookings[currentUser].includes(landId)) {
            bookings[currentUser].push(landId);
            localStorage.setItem('bookings', JSON.stringify(bookings));
            alert("Land booked successfully!");
            showUserBookings();
        } else {
            alert("You already booked this land.");
        }
    }
}

function logout() {
    if (confirm("Are you sure you want to logout?")) {
        localStorage.removeItem('currentUser');
        document.getElementById('logout').style.display = 'none';
        alert("Logged out successfully.");
        window.location.href = 'index.html';
    }
}

function showUserBookings() {
    const currentUser = localStorage.getItem('currentUser');
    const bookingsSection = document.getElementById('purchased-lands-section');
    const tbody = document.querySelector('#purchased-lands-table tbody');
    
    if (!currentUser || !bookingsSection || !tbody) return;
    
    const bookings = JSON.parse(localStorage.getItem('bookings')) || {};
    const userBookings = bookings[currentUser] || [];
    
    tbody.innerHTML = '';
    
    if (userBookings.length > 0) {
        const landData = {
            1: {location: 'Riyadh - Al Aziziyah', area: 600, price: 'SAR 100,000', type: 'Residential'},
            2: {location: 'Riyadh - King Fahd District', area: 850, price: 'SAR 180,000', type: 'Commercial'},
            3: {location: 'Riyadh - Al Malaz', area: 1200, price: 'SAR 220,000', type: 'Industrial'},
            4: {location: 'Jeddah - Al Hamra', area: 2080, price: 'SAR 150,000', type: 'Commercial'},
            5: {location: 'Jeddah - Corniche', area: 1500, price: 'SAR 280,000', type: 'Residential'},
            6: {location: 'Dammam - Al Shati', area: 300, price: 'SAR 120,000', type: 'Residential'},
            7: {location: 'Dammam - King Fahd Port', area: 950, price: 'SAR 190,000', type: 'Industrial'},
            8: {location: 'Mecca - Al Aziziyah', area: 800, price: 'SAR 350,000', type: 'Commercial'},
            9: {location: 'Mecca - Al Haram District', area: 650, price: 'SAR 420,000', type: 'Residential'},
            10: {location: 'Medina - Al Haram Area', area: 750, price: 'SAR 380,000', type: 'Commercial'},
            11: {location: 'Medina - Quba District', area: 920, price: 'SAR 290,000', type: 'Residential'}
        };
        
        userBookings.forEach(landId => {
            const land = landData[landId];
            if (land) {
                const row = tbody.insertRow();
                row.innerHTML = `
                    <td>${landId}</td>
                    <td>${land.location}</td>
                    <td>${land.area}</td>
                    <td>${land.price}</td>
                    <td>${land.type}</td>
                    <td><img src="images/placeholder-land.jpg" alt="Land Image" class="land-img"></td>
                `;
            }
        });
        bookingsSection.style.display = 'block';
    } else {
        bookingsSection.style.display = 'none';
    }
}

function switchToRegister() {
    document.getElementById('login-section').classList.remove('active');
    document.getElementById('register-section').classList.add('active');
}

function switchToLogin() {
    document.getElementById('register-section').classList.remove('active');
    document.getElementById('login-section').classList.add('active');
}

// Wait for page to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Check if user is already logged in
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        document.getElementById('logout').style.display = 'block';
        showUserBookings();
    }
    
    // Switch between login and register
    const showRegisterBtn = document.getElementById('show-register');
    const showLoginBtn = document.getElementById('show-login');
    
    if (showRegisterBtn) {
        showRegisterBtn.addEventListener('click', switchToRegister);
    }
    if (showLoginBtn) {
        showLoginBtn.addEventListener('click', switchToLogin);
    }
    
    // Register form
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('reg-email').value;
            const password = document.getElementById('reg-password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            
            // Simple validation
            if (!email.includes('@')) {
                document.getElementById('register-message').textContent = "Please enter a valid email";
                document.getElementById('register-message').style.color = "red";
                return;
            }
            
            if (password.length < 6) {
                document.getElementById('register-message').textContent = "Password must be at least 6 characters";
                document.getElementById('register-message').style.color = "red";
                return;
            }
            
            if (password !== confirmPassword) {
                document.getElementById('register-message').textContent = "Passwords don't match";
                document.getElementById('register-message').style.color = "red";
                return;
            }
            
            // Save user
            let users = JSON.parse(localStorage.getItem('users')) || [];
            
            // Check if email already exists
            if (users.find(user => user.email === email)) {
                document.getElementById('register-message').textContent = "Email already registered";
                document.getElementById('register-message').style.color = "red";
                return;
            }
            
            // Add new user
            users.push({email: email, password: password});
            localStorage.setItem('users', JSON.stringify(users));
            
            document.getElementById('register-message').textContent = "Registration successful! You can now login.";
            document.getElementById('register-message').style.color = "green";
            
            // Clear form
            registerForm.reset();
            
            // Switch to login after 2 seconds
            setTimeout(switchToLogin, 2000);
        });
    }
    
    // Login form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            // Get users from storage
            const users = JSON.parse(localStorage.getItem('users')) || [];
            
            // Find user
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                // Login successful
                localStorage.setItem('currentUser', email);
                document.getElementById('login-message').textContent = "Login successful! Redirecting...";
                document.getElementById('login-message').style.color = "green";
                
                // Show logout button
                document.getElementById('logout').style.display = 'block';
                
                // Redirect to lands page
                setTimeout(() => {
                    window.location.href = 'lands.html';
                }, 2000);
                
            } else {
                document.getElementById('login-message').textContent = "Invalid email or password";
                document.getElementById('login-message').style.color = "red";
            }
        });
    }
    
    // Contact form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            
            if (!email.includes('@')) {
                document.getElementById('form-message').textContent = "Please enter a valid email";
                document.getElementById('form-message').style.color = "red";
                return;
            }
            
            document.getElementById('form-message').textContent = `Thank you ${name}! Your message has been sent.`;
            document.getElementById('form-message').style.color = "green";
            
            contactForm.reset();
        });
    }
    
    // Sort functionality
    const sortSelect = document.getElementById('sort-price');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            const table = document.getElementById('lands-table');
            const rows = Array.from(table.querySelectorAll('tr')).slice(1);
            
            rows.sort((a, b) => {
                const priceA = parseInt(a.dataset.price);
                const priceB = parseInt(b.dataset.price);
                
                if (this.value === 'low-to-high') {
                    return priceA - priceB;
                } else if (this.value === 'high-to-low') {
                    return priceB - priceA;
                } else {
                    return parseInt(a.cells[0].textContent) - parseInt(b.cells[0].textContent);
                }
            });
            
            const tbody = table.querySelector('tbody');
            rows.forEach(row => tbody.appendChild(row));
        });
    }
    
    // Filter functionality
    const filterSelect = document.getElementById('filter-city');
    if (filterSelect) {
        filterSelect.addEventListener('change', function() {
            const rows = document.querySelectorAll('#lands-table tr[data-city]');
            const filterValue = this.value;
            
            rows.forEach(row => {
                if (filterValue === 'all' || row.dataset.city === filterValue) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    }
});