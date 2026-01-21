document.addEventListener('DOMContentLoaded', () => {
    // Check if we are on the dashboard page
    if (document.getElementById('dashboard-content')) {
        fetchUserData();
    }
});

async function fetchUserData() {
    try {
        const response = await fetch('/user');
        
        if (response.status === 401) {
            // Unauthorized, redirect to login
            window.location.href = '/index.html';
            return;
        }

        if (response.ok) {
            const userData = await response.json();
            populateDashboard(userData);
        } else {
            console.error('Failed to fetch user data');
        }
    } catch (error) {
        console.error('Error fetching user data:', error);
    }
}

function populateDashboard(user) {
    const dashboardContent = document.getElementById('dashboard-content');
    const userName = document.getElementById('user-name');
    const userEmail = document.getElementById('user-email');
    const userImage = document.getElementById('user-image');

    if (user && user.displayName) {
        userName.textContent = user.displayName;
    }
    
    // Passport google strategy user object structure usually has emails array and photos array
    if (user.emails && user.emails.length > 0) {
        userEmail.textContent = user.emails[0].value;
    }

    if (user.photos && user.photos.length > 0) {
        userImage.src = user.photos[0].value;
    } else {
        // Fallback or placeholder
        userImage.src = 'https://via.placeholder.com/100';
    }

    // Reveal the dashboard
    dashboardContent.style.display = 'block';
}
