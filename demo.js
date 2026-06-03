// Auto Demo Script
document.addEventListener('DOMContentLoaded', () => {
    // Check if we are running the demo via URL query
    const urlParams = new URLSearchParams(window.location.search);
    const isDemo = urlParams.get('demo') === 'true';

    // Propagate demo state to localStorage to persist across page loads
    if (isDemo) {
        localStorage.setItem('running_demo', 'true');
        // Clear old browser URL to indicate active demo mode visually
        window.history.replaceState({}, document.title, window.location.pathname);
    }

    if (localStorage.getItem('running_demo') === 'true') {
        // Add a visual indicator to the screen
        const demoBadge = document.createElement('div');
        demoBadge.innerHTML = '<div style="display:flex;align-items:center;gap:8px;"><div style="width:10px;height:10px;background:red;border-radius:50%;animation:pulse 1s infinite;"></div> <b>LIVE AUTOMATED DEMO</b></div>';
        demoBadge.style.cssText = 'position:fixed;top:20px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,0.8);color:white;padding:10px 20px;border-radius:30px;z-index:9999;font-family:sans-serif;border:1px solid rgba(255,255,255,0.2);box-shadow:0 10px 30px rgba(0,0,0,0.5);';

        // Add pulse animation style
        const style = document.createElement('style');
        style.textContent = '@keyframes pulse { 0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(255, 0, 0, 0.7); } 70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(255, 0, 0, 0); } 100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(255, 0, 0, 0); } }';
        document.head.appendChild(style);
        document.body.appendChild(demoBadge);

        runDemoSequence();
    }
});

async function runDemoSequence() {
    const isLoginPage = window.location.pathname.includes('index.html') || window.location.pathname === '/';
    const isDashboard = window.location.pathname.includes('dashboard.html');

    if (isLoginPage) {
        console.log("Starting Demo on Login Page...");
        const erpIdInput = document.getElementById('erp-id');
        const erpPassInput = document.getElementById('erp-password');
        const loginBtn = document.querySelector('button[type="submit"]');

        if (erpIdInput && erpPassInput && loginBtn) {
            await sleep(1500);

            // Clear inputs first
            erpIdInput.value = '';
            erpPassInput.value = '';

            await typeText(erpIdInput, 'orataro123');
            await sleep(800);
            await typeText(erpPassInput, 'password123');
            await sleep(1000);

            loginBtn.style.transform = 'scale(0.95)'; // Simulate mousedown
            await sleep(200);
            loginBtn.style.transform = 'scale(1)'; // Simulate mouseup
            loginBtn.click();
        }
    } else if (isDashboard) {
        console.log("Continuing Demo on Dashboard...");
        await sleep(2500); // 2.5 seconds to view active dashboard initially

        // Let's highlight and click some tabs to show interactivity
        const tabsToVisit = [
            'attendance-view',
            'homework-view',
            'timetable-view',
            'fees-view',
            'dashboard-main' // Cycle back to dashboard
        ];

        for (const tabId of tabsToVisit) {
            const tabLink = document.querySelector(`a[data-target="${tabId}"]`);
            if (tabLink) {
                // Flash the link background slightly to show "hover"
                tabLink.style.background = 'rgba(255,255,255,0.1)';
                await sleep(400);
                tabLink.click();
                tabLink.style.background = '';
                await sleep(2500); // Wait on each tab for 2.5 seconds
            }
        }

        // Finally logout to end the demo
        await sleep(1500);
        localStorage.removeItem('running_demo'); // End demo so it doesn't loop forever

        const logoutBtn = document.querySelector('.logout-btn');
        if (logoutBtn) {
            logoutBtn.style.background = 'rgba(255,0,0,0.1)';
            await sleep(400);
            logoutBtn.click();
        }
    }
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function typeText(element, text) {
    element.focus();
    for (let i = 0; i < text.length; i++) {
        element.value += text[i];
        // Dispatch input event to trigger any listeners if needed
        element.dispatchEvent(new Event('input', { bubbles: true }));
        await sleep(150); // Typing speed
    }
}
