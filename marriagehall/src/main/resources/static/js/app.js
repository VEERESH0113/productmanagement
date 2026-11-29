/**
 * =========================================================================
 *  Marriage Hall Booking Management System - Frontend Controller
 *  Institution: Alva's Institute of Engineering and Technology (AIET)
 *  Demonstrates:
 *    - HTML5 & Bootstrap 5 Dynamic Manipulation
 *    - Modern JavaScript (ES6+)
 *    - async / await and Promise architectures
 *    - Fetch API for full REST CRUD operations
 *    - URLSearchParams for dynamic query filtering
 *    - Robust client-side validation & server error response handling
 * =========================================================================
 */

// ==================== REST API Configuration ====================
const API_BASE_URL = "http://localhost:8080/api/v1/hall-bookings";

// ==================== Application State ====================
let isEditMode = false;
let targetDeleteId = null;

// ==================== DOMContentLoaded Initialization ====================
document.addEventListener("DOMContentLoaded", () => {
    // 1. Initial data fetch to display all bookings and update metrics
    displayBookings();

    // 2. Set min date for the event date picker to tomorrow
    const eventDateInput = document.getElementById("eventDate");
    if (eventDateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const yyyy = tomorrow.getFullYear();
        const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
        const dd = String(tomorrow.getDate()).padStart(2, '0');
        eventDateInput.min = `${yyyy}-${mm}-${dd}`;
    }

    // 3. Register form submission event
    const bookingForm = document.getElementById("bookingForm");
    if (bookingForm) {
        bookingForm.addEventListener("submit", async (event) => {
            event.preventDefault();
            if (validateForm()) {
                if (isEditMode) {
                    await updateBooking();
                } else {
                    await addBooking();
                }
            }
        });
    }

    // 4. Register modal confirmation delete button
    const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");
    if (confirmDeleteBtn) {
        confirmDeleteBtn.addEventListener("click", async () => {
            if (targetDeleteId !== null) {
                await cancelBooking(targetDeleteId);
            }
        });
    }
});

// ==================== 1. ADD BOOKING (POST) ====================
/**
 * Adds a new booking record using async/await and Fetch API.
 * Endpoint: POST /api/v1/hall-bookings
 */
async function addBooking() {
    const bookingData = getFormData();

    try {
        showLoading();
        const response = await fetch(API_BASE_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(bookingData)
        });

        const data = await response.json();

        if (response.status === 201) {
            showAlert("success", `Booking created successfully! Generated Booking ID: <strong>#${data.bookingID}</strong>`);
            resetForm();
            await displayBookings();
        } else {
            handleError(data);
        }
    } catch (error) {
        console.error("Network or execution error in addBooking:", error);
        showAlert("danger", "Failed to communicate with the server. Ensure Spring Boot is running on port 8080.");
    } finally {
        hideLoading();
    }
}

// ==================== 2. DISPLAY ALL BOOKINGS (GET) ====================
/**
 * Retrieves all bookings and refreshes the table and dashboard counters.
 * Endpoint: GET /api/v1/hall-bookings
 */
async function displayBookings() {
    const tableBody = document.getElementById("bookingsTableBody");
    try {
        const response = await fetch(API_BASE_URL, {
            method: "GET",
            headers: { "Accept": "application/json" }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const bookings = await response.json();
        renderBookingsTable(bookings, "bookingsTableBody");
        updateDashboard(bookings);
    } catch (error) {
        console.error("Error loading bookings from backend:", error);
        if (tableBody) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="8" class="text-center text-danger py-4">
                        <i class="bi bi-exclamation-octagon display-6"></i>
                        <p class="mt-2 mb-0 fw-semibold">Cannot connect to backend server (http://localhost:8080).</p>
                        <small class="text-muted">Please start the Spring Boot application and check MySQL connectivity.</small>
                    </td>
                </tr>
            `;
        }
    }
}

// ==================== 3. GET BOOKING BY ID (GET) ====================
/**
 * Fetches a single booking by ID and populates the form for editing.
 * Endpoint: GET /api/v1/hall-bookings/{id}
 */
async function getBookingById(id) {
    try {
        showLoading();
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: "GET",
            headers: { "Accept": "application/json" }
        });

        const data = await response.json();

        if (response.ok) {
            populateForm(data);
        } else {
            handleError(data);
        }
    } catch (error) {
        console.error(`Error fetching booking #${id}:`, error);
        showAlert("danger", `Could not retrieve details for Booking #${id}.`);
    } finally {
        hideLoading();
    }
}

// ==================== 4. UPDATE BOOKING (PUT) ====================
/**
 * Updates an existing booking record.
 * Endpoint: PUT /api/v1/hall-bookings/{id}
 */
async function updateBooking() {
    const bookingID = document.getElementById("bookingID").value;
    const bookingData = getFormData();

    try {
        showLoading();
        const response = await fetch(`${API_BASE_URL}/${bookingID}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(bookingData)
        });

        const data = await response.json();

        if (response.status === 200) {
            showAlert("success", `Booking #${bookingID} updated successfully!`);
            resetForm();
            await displayBookings();
        } else {
            handleError(data);
        }
    } catch (error) {
        console.error(`Error updating booking #${bookingID}:`, error);
        showAlert("danger", "Failed to update booking. Please verify the entered details.");
    } finally {
        hideLoading();
    }
}

// ==================== 5. CANCEL / DELETE BOOKING (DELETE) ====================
/**
 * Deletes/Cancels a booking by ID.
 * Endpoint: DELETE /api/v1/hall-bookings/{id}
 */
async function cancelBooking(id) {
    try {
        showLoading();
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: "DELETE"
        });

        // Close delete confirmation modal
        const deleteModalEl = document.getElementById("deleteModal");
        const modalInstance = bootstrap.Modal.getInstance(deleteModalEl);
        if (modalInstance) {
            modalInstance.hide();
        }

        if (response.status === 204) {
            showAlert("success", `Booking #${id} has been successfully cancelled and removed.`);
            await displayBookings();
        } else {
            const data = await response.json();
            handleError(data);
        }
    } catch (error) {
        console.error(`Error cancelling booking #${id}:`, error);
        showAlert("danger", `Could not cancel booking #${id}. Check server logs.`);
    } finally {
        hideLoading();
        targetDeleteId = null;
    }
}

// ==================== 6. DATE RANGE REPORT (URLSearchParams) ====================
/**
 * Generates Date Range Report using URLSearchParams.
 * Endpoint: GET /api/v1/hall-bookings/reports/dates?start=YYYY-MM-DD&end=YYYY-MM-DD
 */
async function generateDateReport() {
    const start = document.getElementById("reportStartDate").value;
    const end = document.getElementById("reportEndDate").value;

    if (!start || !end) {
        showAlert("warning", "Please select both a Start Date and an End Date.");
        return;
    }

    if (start > end) {
        showAlert("warning", "Start Date cannot be greater than End Date.");
        return;
    }

    // Construct query parameters cleanly with URLSearchParams
    const params = new URLSearchParams({
        start: start,
        end: end
    });

    try {
        showLoading();
        const requestUrl = `${API_BASE_URL}/reports/dates?${params.toString()}`;
        const response = await fetch(requestUrl, {
            method: "GET",
            headers: { "Accept": "application/json" }
        });

        if (!response.ok) {
            throw new Error(`Report query failed with status ${response.status}`);
        }

        const bookings = await response.json();
        showReportResults(bookings, `Date Range Report: [${start} to ${end}]`);
    } catch (error) {
        console.error("Error generating date report:", error);
        showAlert("danger", "Failed to retrieve date range report.");
    } finally {
        hideLoading();
    }
}

// ==================== 7. CAPACITY REPORT (URLSearchParams) ====================
/**
 * Generates Hall Capacity Report using URLSearchParams.
 * Endpoint: GET /api/v1/hall-bookings/reports/capacity?minCapacity=N
 */
async function generateCapacityReport() {
    const minCapacity = document.getElementById("reportMinCapacity").value;

    if (!minCapacity || parseInt(minCapacity, 10) <= 0) {
        showAlert("warning", "Please specify a valid minimum capacity (> 0).");
        return;
    }

    // Construct query parameters cleanly with URLSearchParams
    const params = new URLSearchParams({
        minCapacity: minCapacity
    });

    try {
        showLoading();
        const requestUrl = `${API_BASE_URL}/reports/capacity?${params.toString()}`;
        const response = await fetch(requestUrl, {
            method: "GET",
            headers: { "Accept": "application/json" }
        });

        if (!response.ok) {
            throw new Error(`Report query failed with status ${response.status}`);
        }

        const bookings = await response.json();
        showReportResults(bookings, `Capacity Report: [Capacity &ge; ${minCapacity} Guests]`);
    } catch (error) {
        console.error("Error generating capacity report:", error);
        showAlert("danger", "Failed to retrieve capacity report.");
    } finally {
        hideLoading();
    }
}

// ==================== 8. STATUS REPORT (URLSearchParams) ====================
/**
 * Generates Booking Status Report using URLSearchParams.
 * Endpoint: GET /api/v1/hall-bookings/reports/status?status=STATUS
 */
async function generateStatusReport() {
    const status = document.getElementById("reportStatus").value;

    if (!status) {
        showAlert("warning", "Please select a booking status filter (CONFIRMED, PENDING, or CANCELLED).");
        return;
    }

    // Construct query parameters cleanly with URLSearchParams
    const params = new URLSearchParams({
        status: status
    });

    try {
        showLoading();
        const requestUrl = `${API_BASE_URL}/reports/status?${params.toString()}`;
        const response = await fetch(requestUrl, {
            method: "GET",
            headers: { "Accept": "application/json" }
        });

        if (!response.ok) {
            throw new Error(`Report query failed with status ${response.status}`);
        }

        const bookings = await response.json();
        showReportResults(bookings, `Status Filter Report: [Status = ${status}]`);
    } catch (error) {
        console.error("Error generating status report:", error);
        showAlert("danger", "Failed to retrieve status report.");
    } finally {
        hideLoading();
    }
}

// ==================== UI & FORM HELPER METHODS ====================

/**
 * Extracts form values into a clean payload object.
 */
function getFormData() {
    return {
        customerName: document.getElementById("customerName").value.trim(),
        hallName: document.getElementById("hallName").value.trim(),
        eventDate: document.getElementById("eventDate").value,
        hallCapacity: parseInt(document.getElementById("hallCapacity").value, 10),
        rentAmount: parseFloat(document.getElementById("rentAmount").value),
        bookingStatus: document.getElementById("bookingStatus").value.trim()
    };
}

/**
 * Client-Side Validation matching Assessment Rubric rules.
 */
function validateForm() {
    let isValid = true;

    // 1. Customer Name
    const customerName = document.getElementById("customerName");
    if (!customerName.value.trim()) {
        setInvalid(customerName);
        isValid = false;
    } else {
        setValid(customerName);
    }

    // 2. Hall Name
    const hallName = document.getElementById("hallName");
    if (!hallName.value.trim()) {
        setInvalid(hallName);
        isValid = false;
    } else {
        setValid(hallName);
    }

    // 3. Event Date (must be in the future, not today or past)
    const eventDate = document.getElementById("eventDate");
    const today = new Date().toISOString().split("T")[0];
    if (!eventDate.value || eventDate.value <= today) {
        setInvalid(eventDate);
        isValid = false;
    } else {
        setValid(eventDate);
    }

    // 4. Hall Capacity (must be > 50)
    const hallCapacity = document.getElementById("hallCapacity");
    const capacityVal = parseInt(hallCapacity.value, 10);
    if (isNaN(capacityVal) || capacityVal <= 50) {
        setInvalid(hallCapacity);
        isValid = false;
    } else {
        setValid(hallCapacity);
    }

    // 5. Rent Amount (must be > 0)
    const rentAmount = document.getElementById("rentAmount");
    const rentVal = parseFloat(rentAmount.value);
    if (isNaN(rentVal) || rentVal <= 0) {
        setInvalid(rentAmount);
        isValid = false;
    } else {
        setValid(rentAmount);
    }

    // 6. Booking Status
    const bookingStatus = document.getElementById("bookingStatus");
    const validStatuses = ["CONFIRMED", "PENDING", "CANCELLED"];
    if (!bookingStatus.value || !validStatuses.includes(bookingStatus.value)) {
        setInvalid(bookingStatus);
        isValid = false;
    } else {
        setValid(bookingStatus);
    }

    if (!isValid) {
        showAlert("warning", "Please fix the highlighted form errors before submitting.");
    }

    return isValid;
}

function setInvalid(element) {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
}

function setValid(element) {
    element.classList.remove("is-invalid");
    element.classList.add("is-valid");
}

/**
 * Loads selected booking data into the form for updating.
 */
function populateForm(booking) {
    isEditMode = true;
    document.getElementById("bookingID").value = booking.bookingID;
    document.getElementById("customerName").value = booking.customerName;
    document.getElementById("hallName").value = booking.hallName;
    document.getElementById("eventDate").value = booking.eventDate;
    document.getElementById("hallCapacity").value = booking.hallCapacity;
    document.getElementById("rentAmount").value = booking.rentAmount;
    document.getElementById("bookingStatus").value = booking.bookingStatus;

    // Update Header and Save Button for Edit Mode
    document.getElementById("formTitle").innerHTML = `
        <i class="bi bi-pencil-square me-2 text-gold"></i>Edit Booking (ID: #${booking.bookingID})
    `;
    document.getElementById("submitBtn").innerHTML = `
        <i class="bi bi-arrow-up-circle-fill me-1"></i> Update Booking
    `;

    // Smooth scroll to form
    const formSection = document.getElementById("booking-form-section");
    if (formSection) {
        formSection.scrollIntoView({ behavior: "smooth" });
    }
}

/**
 * Resets the form back to Add Booking default state.
 */
function resetForm() {
    isEditMode = false;
    const form = document.getElementById("bookingForm");
    if (form) form.reset();

    document.getElementById("bookingID").value = "";
    document.getElementById("formTitle").innerHTML = `
        <i class="bi bi-plus-circle me-2"></i>Add New Booking
    `;
    document.getElementById("submitBtn").innerHTML = `
        <i class="bi bi-check-circle-fill me-1"></i> Save Booking
    `;

    const inputs = document.querySelectorAll(".form-control, .form-select");
    inputs.forEach(el => el.classList.remove("is-valid", "is-invalid"));
}

/**
 * Renders list of bookings into the table body.
 */
function renderBookingsTable(bookings, tbodyId) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;

    if (!bookings || bookings.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="text-center text-muted py-5">
                    <i class="bi bi-inbox display-6 text-secondary"></i>
                    <p class="mt-2 mb-0">No booking records found in the database.</p>
                </td>
            </tr>
        `;
        return;
    }

    let rowsHtml = "";
    bookings.forEach(booking => {
        const badge = getStatusBadge(booking.bookingStatus);
        const formattedRent = Number(booking.rentAmount).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

        rowsHtml += `
            <tr>
                <td class="px-3 fw-bold text-purple">#${booking.bookingID}</td>
                <td class="fw-semibold">${escapeHtml(booking.customerName)}</td>
                <td><i class="bi bi-building me-1 text-muted"></i>${escapeHtml(booking.hallName)}</td>
                <td><span class="text-dark"><i class="bi bi-calendar3 me-1 text-muted"></i>${booking.eventDate}</span></td>
                <td><i class="bi bi-people me-1 text-muted"></i>${booking.hallCapacity}</td>
                <td class="fw-bold text-dark">₹${formattedRent}</td>
                <td>${badge}</td>
                <td class="text-center px-3">
                    <button type="button" class="btn btn-edit btn-sm me-1"
                            onclick="getBookingById(${booking.bookingID})" title="Edit Booking">
                        <i class="bi bi-pencil-fill"></i> Edit
                    </button>
                    <button type="button" class="btn btn-cancel-table btn-sm"
                            onclick="confirmDelete(${booking.bookingID})" title="Cancel Booking">
                        <i class="bi bi-trash-fill"></i> Cancel
                    </button>
                </td>
            </tr>
        `;
    });

    tbody.innerHTML = rowsHtml;
}

/**
 * Helper to display appropriate Bootstrap status badge.
 */
function getStatusBadge(status) {
    const upper = (status || "").toUpperCase();
    if (upper === "CONFIRMED") {
        return `<span class="badge-confirmed"><i class="bi bi-check-circle-fill me-1"></i>CONFIRMED</span>`;
    } else if (upper === "PENDING") {
        return `<span class="badge-pending"><i class="bi bi-clock-history me-1"></i>PENDING</span>`;
    } else if (upper === "CANCELLED") {
        return `<span class="badge-cancelled"><i class="bi bi-x-circle-fill me-1"></i>CANCELLED</span>`;
    }
    return `<span class="badge bg-secondary">${status}</span>`;
}

/**
 * Updates Live Overview metrics cards.
 */
function updateDashboard(bookings) {
    if (!bookings) bookings = [];
    const total = bookings.length;
    const confirmed = bookings.filter(b => (b.bookingStatus || "").toUpperCase() === "CONFIRMED").length;
    const pending = bookings.filter(b => (b.bookingStatus || "").toUpperCase() === "PENDING").length;
    const cancelled = bookings.filter(b => (b.bookingStatus || "").toUpperCase() === "CANCELLED").length;

    document.getElementById("totalBookings").innerText = total;
    document.getElementById("confirmedBookings").innerText = confirmed;
    document.getElementById("pendingBookings").innerText = pending;
    document.getElementById("cancelledBookings").innerText = cancelled;
}

/**
 * Triggers modal confirmation for deleting.
 */
function confirmDelete(id) {
    targetDeleteId = id;
    const modalEl = document.getElementById("deleteModal");
    if (modalEl) {
        const modal = new bootstrap.Modal(modalEl);
        modal.show();
    }
}

/**
 * Displays results in the reports table.
 */
function showReportResults(bookings, title) {
    const card = document.getElementById("reportResultsCard");
    const titleEl = document.getElementById("reportResultsTitle");
    const tbody = document.getElementById("reportTableBody");

    if (titleEl) titleEl.innerHTML = title;
    if (card) card.style.display = "block";

    if (!bookings || bookings.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-muted py-4">
                    <i class="bi bi-search display-6"></i>
                    <p class="mt-2 mb-0">No hall bookings match the selected report filter criteria.</p>
                </td>
            </tr>
        `;
        showAlert("info", `Report generated: 0 matching records found.`);
        return;
    }

    let rowsHtml = "";
    bookings.forEach(b => {
        const badge = getStatusBadge(b.bookingStatus);
        const formattedRent = Number(b.rentAmount).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

        rowsHtml += `
            <tr>
                <td class="px-3 fw-bold text-purple">#${b.bookingID}</td>
                <td>${escapeHtml(b.customerName)}</td>
                <td>${escapeHtml(b.hallName)}</td>
                <td>${b.eventDate}</td>
                <td>${b.hallCapacity}</td>
                <td class="fw-bold">₹${formattedRent}</td>
                <td>${badge}</td>
            </tr>
        `;
    });

    tbody.innerHTML = rowsHtml;
    showAlert("success", `Report generated successfully: Found ${bookings.length} record(s).`);

    card.scrollIntoView({ behavior: "smooth" });
}

function hideReportResults() {
    const card = document.getElementById("reportResultsCard");
    if (card) card.style.display = "none";
}

/**
 * System alert handler with auto-dismiss.
 */
function showAlert(type, message) {
    const alertDiv = document.getElementById("alertMessage");
    if (!alertDiv) return;

    alertDiv.className = `alert alert-${type} alert-dismissible fade show shadow-sm`;
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    alertDiv.classList.remove("d-none");

    window.scrollTo({ top: 0, behavior: "smooth" });

    setTimeout(() => {
        alertDiv.classList.add("d-none");
    }, 6000);
}

/**
 * Processes structured JSON error response from GlobalExceptionHandler.
 */
function handleError(errorObj) {
    if (!errorObj) {
        showAlert("danger", "An unexpected error occurred.");
        return;
    }

    if (errorObj.details && Array.isArray(errorObj.details) && errorObj.details.length > 0) {
        const listItems = errorObj.details.map(d => `<li>${escapeHtml(d)}</li>`).join("");
        showAlert("danger", `<strong>Validation Error (${errorObj.status}):</strong><ul class="mb-0 mt-1">${listItems}</ul>`);
    } else if (errorObj.message) {
        showAlert("danger", `<strong>Error (${errorObj.status || 400}):</strong> ${escapeHtml(errorObj.message)}`);
    } else {
        showAlert("danger", "Request failed. Please check form inputs.");
    }
}

/**
 * Loading Spinner display control.
 */
function showLoading() {
    let overlay = document.getElementById("loadingSpinnerOverlay");
    if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "loadingSpinnerOverlay";
        overlay.className = "spinner-overlay";
        overlay.innerHTML = `
            <div class="spinner-border" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
        `;
        document.body.appendChild(overlay);
    }
    overlay.style.display = "flex";
}

function hideLoading() {
    const overlay = document.getElementById("loadingSpinnerOverlay");
    if (overlay) {
        overlay.style.display = "none";
    }
}

/**
 * Security: Escapes HTML to prevent Cross-Site Scripting (XSS).
 */
function escapeHtml(str) {
    if (!str) return "";
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
