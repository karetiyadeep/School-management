// Initialize Icons
lucide.createIcons();

// Handle Login Submission
async function handleLogin(e) {
    e.preventDefault();

    const erpId = document.getElementById('erp-id').value;
    const password = document.getElementById('erp-password').value;
    const btn = document.querySelector('.btn-primary');

    if (erpId && password) {

        // Button Loading State
        const originalText = btn.innerHTML;
        btn.innerHTML = `<i data-lucide="loader-2" class="spin"></i> Authenticating...`;
        lucide.createIcons();
        btn.disabled = true;

        try {
            const response = await fetch('http://localhost:8082/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ erp_id: erpId, password: password })
            });

            const data = await response.json();

            if (data.success) {
                // Store user data in localStorage for the dashboard to use
                localStorage.setItem('erp_user', JSON.stringify(data.user));
                window.location.href = 'dashboard.html';
            } else {
                alert("Login Failed: " + data.message);
                btn.innerHTML = originalText;
                btn.disabled = false;
                lucide.createIcons();
            }
        } catch (error) {
            alert("Error connecting to server. Is it running?");
            btn.innerHTML = originalText;
            btn.disabled = false;
            lucide.createIcons();
        }

    } else {
        alert("Please enter both ERP ID and Password.");
    }
}

// Handle Logout
function handleLogout() {
    localStorage.removeItem('erp_user');
    window.location.href = 'index.html';
}

// Tab Switching Logic for Dashboard
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.sidebar-nav a[data-target]');
    const views = document.querySelectorAll('.dashboard-view');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            // Remove active from all links and views
            navLinks.forEach(nav => nav.parentElement.classList.remove('active'));
            views.forEach(view => {
                view.style.display = 'none';
                view.classList.remove('active-view');
            });

            // Add active to clicked link and select corresponding view
            this.parentElement.classList.add('active');
            const targetId = this.getAttribute('data-target');
            const targetView = document.getElementById(targetId);

            if (targetView) {
                targetView.style.display = 'block';
                targetView.classList.add('active-view');
            }
        });
    });
});

