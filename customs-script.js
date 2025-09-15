document.addEventListener('DOMContentLoaded', () => {

    // --- 1. DATA SIMULATION ---
    // In a real application, this would be an API call.
    const truckDatabase = {
        "ABC-1234": {
            plate: "ABC-1234",
            carrier: "TransLog Brasil",
            cargo: "Electronics (Laptops)",
            overallStatus: "ok",
            statusText: "Documents OK",
            documents: [
                { name: "Commercial Invoice", status: "approved" },
                { name: "Bill of Lading (MIC/DTA)", status: "approved" },
                { name: "ANVISA Certificate", status: "approved" }
            ]
        },
        "GHI-5678": {
            plate: "GHI-5678",
            carrier: "AgroCargas S.A.",
            cargo: "Perishable Goods (Soybeans)",
            overallStatus: "pending",
            statusText: "Awaiting MAPA Inspection",
            documents: [
                { name: "Commercial Invoice", status: "approved" },
                { name: "Phytosanitary Certificate", status: "pending" },
                { name: "Bill of Lading (MIC/DTA)", status: "approved" }
            ]
        },
        "JKL-9012": {
            plate: "JKL-9012",
            carrier: "Importex Global",
            cargo: "Pharmaceuticals",
            overallStatus: "error",
            statusText: "Document Mismatch",
            documents: [
                { name: "Commercial Invoice", status: "approved" },
                { name: "Bill of Lading (MIC/DTA)", status: "missing" },
                { name: "Import License", status: "approved" }
            ]
        }
    };

    // --- 2. DOM ELEMENT REFERENCES ---
    const searchForm = document.getElementById('search-form');
    const plateInput = document.getElementById('plate-input');
    const truckDisplay = document.getElementById('truck-display');
    const initialMessage = document.getElementById('initial-message');
    const activityList = document.getElementById('activity-list');

    // --- 3. EVENT LISTENERS ---
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const plate = plateInput.value.trim().toUpperCase();
        if (plate) {
            fetchAndDisplayTruckData(plate);
        }
    });

    // --- 4. CORE FUNCTIONS ---

    /**
     * Fetches truck data from the simulated database and calls the display function.
     * @param {string} plate - The license plate to look up.
     */
    function fetchAndDisplayTruckData(plate) {
        const truckData = truckDatabase[plate];
        if (truckData) {
            displayTruckInfo(truckData);
        } else {
            displayErrorMessage(plate);
        }
    }

    /**
     * Dynamically creates and injects HTML to display truck information.
     * @param {object} data - The truck data object.
     */
    function displayTruckInfo(data) {
        const statusClassMap = { ok: 'status-ok', pending: 'status-pending', error: 'status-error' };
        
        // Generate the list of documents
        const documentsHTML = data.documents.map(doc => `
            <li>
                <span>${doc.name}</span>
                <div class="doc-status-item ${doc.status}">
                    <span>${doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}</span>
                    <button class="view-doc-btn">
                        <span class="material-icons-outlined">visibility</span> View
                    </button>
                </div>
            </li>
        `).join('');

        // Create the full HTML for the display panel
        const truckInfoHTML = `
            <div class="display-header">
                <div class="plate-info">
                    <h3>${data.plate}</h3>
                    <p>${data.carrier}</p>
                </div>
                <div class="overall-status ${statusClassMap[data.overallStatus]}">
                    <span class="material-icons-outlined">${data.overallStatus === 'ok' ? 'check_circle' : data.overallStatus === 'pending' ? 'hourglass_empty' : 'error'}</span>
                    <span>${data.statusText}</span>
                </div>
            </div>
            <div class="display-body">
                <div class="info-section">
                    <h4>Cargo Information</h4>
                    <p id="display-cargo">${data.cargo}</p>
                </div>
                <div class="info-section">
                    <h4>Document Checklist</h4>
                    <ul id="document-list">${documentsHTML}</ul>
                </div>
            </div>
            <div class="display-actions">
                <button class="action-btn flag-btn" data-plate="${data.plate}"><span class="material-icons-outlined">flag</span> Flag for Inspection</button>
                <button class="action-btn clear-btn" data-plate="${data.plate}"><span class="material-icons-outlined">check</span> Clear Truck</button>
            </div>
        `;

        truckDisplay.innerHTML = truckInfoHTML;

        // Add event listeners to the new action buttons
        truckDisplay.querySelector('.clear-btn').addEventListener('click', handleClearTruck);
        truckDisplay.querySelector('.flag-btn').addEventListener('click', handleFlagTruck);
    }

    /**
     * Displays an error message when a truck is not found.
     * @param {string} plate - The license plate that was not found.
     */
    function displayErrorMessage(plate) {
        truckDisplay.innerHTML = `
            <div class="error-message">
                <span class="material-icons-outlined">report_problem</span>
                <p>No data found for plate: ${plate}</p>
                <span>Please verify the license plate and try again.</span>
            </div>
        `;
    }

    /**
     * Resets the display panel to its initial state.
     */
    function resetDisplay() {
        truckDisplay.innerHTML = '';
        if (initialMessage) {
            truckDisplay.appendChild(initialMessage);
        }
        plateInput.value = '';
        plateInput.focus();
    }
    
    /**
     * Adds an entry to the "Recently Processed" log.
     * @param {string} plate - The license plate.
     * @param {string} action - 'cleared' or 'flagged'.
     */
    function logActivity(plate, action) {
        // Remove placeholder if it exists
        const placeholder = activityList.querySelector('.placeholder');
        if (placeholder) {
            placeholder.remove();
        }

        const now = new Date();
        const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const icon = action === 'cleared' ? 'check_circle' : 'flag';

        const li = document.createElement('li');
        li.innerHTML = `
            <span class="material-icons-outlined icon ${action}">${icon}</span>
            <span class="plate">${plate}</span>
            <span class="time">${timeString}</span>
        `;
        activityList.prepend(li);
    }


    // --- 5. ACTION HANDLERS ---
    
    function handleClearTruck(e) {
        const plate = e.currentTarget.dataset.plate;
        logActivity(plate, 'cleared');
        console.log(`Truck ${plate} cleared by agent.`);
        resetDisplay();
    }

    function handleFlagTruck(e) {
        const plate = e.currentTarget.dataset.plate;
        logActivity(plate, 'flagged');
        console.log(`Truck ${plate} flagged for secondary inspection.`);
        resetDisplay();
    }
    
    // --- 6. INITIALIZATION FOR SHOWCASE ---
    
    /**
     * Loads initial data into the display for demonstration purposes.
     */
    function loadShowcaseData() {
        const showcasePlate = "ABC-1234";
        plateInput.value = showcasePlate;
        fetchAndDisplayTruckData(showcasePlate);
    }

    // Load the showcase data when the page is ready.
    loadShowcaseData();
});