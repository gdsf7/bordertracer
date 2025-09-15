document.addEventListener('DOMContentLoaded', () => {

    // --- DOM Element Selection ---
    const borderStatusLight = document.getElementById('border-status-light');
    const waitTimeEl = document.getElementById('wait-time');
    const myStatusText = document.getElementById('my-status-text');
    const timeInQueueEl = document.getElementById('time-in-queue');
    const checkInBtn = document.getElementById('check-in-btn');
    const checkOutBtn = document.getElementById('check-out-btn');
    const docsBtn = document.getElementById('docs-btn');
    const modalOverlay = document.getElementById('docs-modal-overlay');
    const closeModalBtn = document.getElementById('close-modal-btn');

    // --- State Management ---
    let driverState = {
        isCheckedIn: false,
        checkInTime: null,
        waitingTimer: null
    };

    // --- Functions ---

    /**
     * Updates the border status card with random data to simulate live updates.
     */
    function updateBorderStatus() {
        const statuses = [
            { class: 'green', time: `~ ${Math.floor(Math.random() * 30) + 30}min` },
            { class: 'yellow', time: `~ 2h ${Math.floor(Math.random() * 30)}min` },
            { class: 'red', time: `~ 4h ${Math.floor(Math.random() * 30) + 15}min` }
        ];
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        
        borderStatusLight.className = `status-light ${randomStatus.class}`;
        waitTimeEl.textContent = randomStatus.time;
    }

    /**
     * Formats the time elapsed since check-in into HH:MM:SS format.
     */
    function formatTime(milliseconds) {
        const totalSeconds = Math.floor(milliseconds / 1000);
        const hours = Math.floor(totalSeconds / 3600).toString().padStart(2, '0');
        const minutes = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
        const seconds = (totalSeconds % 60).toString().padStart(2, '0');
        return `${hours}:${minutes}:${seconds}`;
    }

    /**
     * Handles the driver checking into the queue.
     */
    function handleCheckIn() {
        if (driverState.isCheckedIn) return;

        driverState.isCheckedIn = true;
        driverState.checkInTime = new Date();

        // Update UI
        myStatusText.textContent = 'Aguardando na fila...';
        checkInBtn.disabled = true;
        checkOutBtn.disabled = false;

        // Start timer
        driverState.waitingTimer = setInterval(() => {
            const elapsedTime = new Date() - driverState.checkInTime;
            timeInQueueEl.textContent = formatTime(elapsedTime);
        }, 1000);
    }
    
    /**
     * Handles the driver checking out of the queue.
     */
    function handleCheckOut() {
        if (!driverState.isCheckedIn) return;

        // Stop timer
        clearInterval(driverState.waitingTimer);
        driverState.isCheckedIn = false;
        
        // Update UI
        myStatusText.innerHTML = 'Liberado! Obrigado por colaborar. ✅';
        checkInBtn.disabled = true;
        checkOutBtn.disabled = true;
    }

    /**
     * Opens or closes the document modal.
     */
    function toggleModal(forceClose = false) {
        if (forceClose) {
             modalOverlay.classList.remove('active');
        } else {
             modalOverlay.classList.toggle('active');
        }
    }

    // --- Event Listeners ---
    checkInBtn.addEventListener('click', handleCheckIn);
    checkOutBtn.addEventListener('click', handleCheckOut);
    docsBtn.addEventListener('click', () => toggleModal());
    closeModalBtn.addEventListener('click', () => toggleModal(true));
    modalOverlay.addEventListener('click', (event) => {
        // Close modal if clicking on the overlay itself
        if (event.target === modalOverlay) {
            toggleModal(true);
        }
    });

    // --- Initializations ---
    // Start simulating live border data updates every 7 seconds
    setInterval(updateBorderStatus, 7000);
});