// Admin Dashboard JavaScript

// Global variables
let currentTab = 'dashboard';
let selectedLoad = null;
let selectedDriver = null;

// Initialize admin dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeAdminDashboard();
    setupEventListeners();
    loadDashboardData();
});

function initializeAdminDashboard() {
    // Set up sidebar navigation
    const sidebarItems = document.querySelectorAll('.sidebar-menu li');
    sidebarItems.forEach(item => {
        item.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            switchTab(tabName);
        });
    });
}

function setupEventListeners() {
    // Load management
    document.getElementById('addLoadForm').addEventListener('submit', handleAddLoad);
    document.getElementById('addDriverForm').addEventListener('submit', handleAddDriver);
    
    // Filters
    document.getElementById('loadStatusFilter').addEventListener('change', filterLoads);
    document.getElementById('loadSearch').addEventListener('input', filterLoads);
    document.getElementById('driverStatusFilter').addEventListener('change', filterDrivers);
    document.getElementById('driverSearch').addEventListener('input', filterDrivers);
    
    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
}

function switchTab(tabName) {
    // Update sidebar active state
    document.querySelectorAll('.sidebar-menu li').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    
    // Show/hide tab content
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.getElementById(tabName).classList.add('active');
    
    currentTab = tabName;
    
    // Load data for specific tabs
    switch(tabName) {
        case 'loads':
            loadLoadsData();
            break;
        case 'drivers':
            loadDriversData();
            break;
        case 'assignments':
            loadAssignmentsData();
            break;
        case 'analytics':
            loadAnalyticsData();
            break;
    }
}

function loadDashboardData() {
    const loadManager = new LoadManager();
    const loads = loadManager.loads;
    const drivers = loadManager.drivers;
    
    // Update statistics
    document.getElementById('totalLoads').textContent = loads.length;
    document.getElementById('totalDrivers').textContent = drivers.filter(d => d.status === 'active').length;
    document.getElementById('pendingLoads').textContent = loads.filter(l => l.status === 'pending').length;
    document.getElementById('completedLoads').textContent = loads.filter(l => l.status === 'completed').length;
    
    // Load recent activity
    loadRecentActivity();
}

function loadRecentActivity() {
    const loadManager = new LoadManager();
    const activities = [];
    
    // Get recent loads
    const recentLoads = loadManager.loads
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);
    
    recentLoads.forEach(load => {
        activities.push({
            type: 'load',
            title: `New load from ${load.pickupLocation} to ${load.deliveryLocation}`,
            description: `${load.loadType} - ${load.weight}kg`,
            time: formatTimeAgo(load.createdAt)
        });
    });
    
    // Get recent drivers
    const recentDrivers = loadManager.drivers
        .sort((a, b) => new Date(b.joinedAt) - new Date(a.joinedAt))
        .slice(0, 3);
    
    recentDrivers.forEach(driver => {
        activities.push({
            type: 'driver',
            title: `New driver registered: ${driver.name}`,
            description: `${driver.vehicleType} - ${driver.areasCovered}`,
            time: formatTimeAgo(driver.joinedAt)
        });
    });
    
    // Sort by time and display
    activities.sort((a, b) => new Date(b.time) - new Date(a.time));
    displayRecentActivity(activities.slice(0, 10));
}

function displayRecentActivity(activities) {
    const container = document.getElementById('recentActivity');
    container.innerHTML = '';
    
    activities.forEach(activity => {
        const item = document.createElement('div');
        item.className = 'activity-item';
        item.innerHTML = `
            <div class="activity-icon ${activity.type}">
                <i class="fas fa-${activity.type === 'load' ? 'box' : 'user'}"></i>
            </div>
            <div class="activity-content">
                <h4>${activity.title}</h4>
                <p>${activity.description}</p>
            </div>
            <div class="activity-time">${activity.time}</div>
        `;
        container.appendChild(item);
    });
}

function loadLoadsData() {
    const loadManager = new LoadManager();
    const loads = loadManager.loads;
    displayLoadsTable(loads);
}

function displayLoadsTable(loads) {
    const tbody = document.getElementById('loadsTableBody');
    tbody.innerHTML = '';
    
    loads.forEach(load => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${load.id}</td>
            <td>${load.pickupLocation}</td>
            <td>${load.deliveryLocation}</td>
            <td>${load.loadType}</td>
            <td>${load.weight}kg</td>
            <td>${formatDate(load.pickupDate)}</td>
            <td><span class="status-badge ${load.status}">${load.status}</span></td>
            <td>${load.assignedDriver ? getDriverName(load.assignedDriver) : 'Unassigned'}</td>
            <td>
                <div class="action-buttons">
                    ${load.status === 'pending' ? '<button class="btn-small primary" onclick="assignLoad(' + load.id + ')">Assign</button>' : ''}
                    <button class="btn-small secondary" onclick="editLoad(' + load.id + ')">Edit</button>
                    <button class="btn-small danger" onclick="deleteLoad(' + load.id + ')">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function loadDriversData() {
    const loadManager = new LoadManager();
    const drivers = loadManager.drivers;
    displayDriversTable(drivers);
}

function displayDriversTable(drivers) {
    const tbody = document.getElementById('driversTableBody');
    tbody.innerHTML = '';
    
    drivers.forEach(driver => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${driver.name}</td>
            <td>${driver.phone}</td>
            <td>${driver.vehicleType}</td>
            <td>${driver.areasCovered}</td>
            <td>${driver.csFleetNumber}</td>
            <td><span class="status-badge ${driver.status}">${driver.status}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn-small primary" onclick="editDriver(${driver.id})">Edit</button>
                    <button class="btn-small ${driver.status === 'active' ? 'danger' : 'primary'}" 
                            onclick="toggleDriverStatus(${driver.id})">
                        ${driver.status === 'active' ? 'Deactivate' : 'Activate'}
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function loadAssignmentsData() {
    const loadManager = new LoadManager();
    const pendingLoads = loadManager.getPendingLoads();
    const availableDrivers = loadManager.getAvailableDrivers();
    
    displayPendingLoads(pendingLoads);
    displayAvailableDrivers(availableDrivers);
}

function displayPendingLoads(loads) {
    const container = document.getElementById('pendingLoadsList');
    container.innerHTML = '';
    
    loads.forEach(load => {
        const item = document.createElement('div');
        item.className = 'load-item';
        item.setAttribute('data-load-id', load.id);
        item.innerHTML = `
            <h4>${load.pickupLocation} → ${load.deliveryLocation}</h4>
            <p>${load.loadType} • ${load.weight}kg • ${formatDate(load.pickupDate)}</p>
        `;
        item.addEventListener('click', function() {
            selectLoad(load.id);
        });
        container.appendChild(item);
    });
}

function displayAvailableDrivers(drivers) {
    const container = document.getElementById('availableDriversList');
    container.innerHTML = '';
    
    drivers.forEach(driver => {
        const item = document.createElement('div');
        item.className = 'driver-item';
        item.setAttribute('data-driver-id', driver.id);
        item.innerHTML = `
            <h4>${driver.name}</h4>
            <p>${driver.vehicleType} • ${driver.areasCovered}</p>
        `;
        item.addEventListener('click', function() {
            selectDriver(driver.id);
        });
        container.appendChild(item);
    });
}

function selectLoad(loadId) {
    selectedLoad = loadId;
    document.querySelectorAll('.load-item').forEach(item => {
        item.classList.remove('selected');
    });
    document.querySelector(`[data-load-id="${loadId}"]`).classList.add('selected');
    
    if (selectedLoad && selectedDriver) {
        showAssignmentModal();
    }
}

function selectDriver(driverId) {
    selectedDriver = driverId;
    document.querySelectorAll('.driver-item').forEach(item => {
        item.classList.remove('selected');
    });
    document.querySelector(`[data-driver-id="${driverId}"]`).classList.add('selected');
    
    if (selectedLoad && selectedDriver) {
        showAssignmentModal();
    }
}

function showAssignmentModal() {
    const modal = document.getElementById('assignmentModal');
    const content = document.getElementById('assignmentContent');
    
    const loadManager = new LoadManager();
    const load = loadManager.loads.find(l => l.id === selectedLoad);
    const driver = loadManager.drivers.find(d => d.id === selectedDriver);
    
    content.innerHTML = `
        <div class="assignment-details">
            <h3>Load Details</h3>
            <p><strong>Route:</strong> ${load.pickupLocation} → ${load.deliveryLocation}</p>
            <p><strong>Type:</strong> ${load.loadType}</p>
            <p><strong>Weight:</strong> ${load.weight}kg</p>
            <p><strong>Date:</strong> ${formatDate(load.pickupDate)}</p>
        </div>
        <div class="assignment-details">
            <h3>Driver Details</h3>
            <p><strong>Name:</strong> ${driver.name}</p>
            <p><strong>Phone:</strong> ${driver.phone}</p>
            <p><strong>Vehicle:</strong> ${driver.vehicleType}</p>
            <p><strong>Areas:</strong> ${driver.areasCovered}</p>
        </div>
        <div class="assignment-actions">
            <button class="btn-primary" onclick="confirmAssignment()">Confirm Assignment</button>
            <button class="btn-secondary" onclick="closeAssignmentModal()">Cancel</button>
        </div>
    `;
    
    modal.style.display = 'block';
}

function confirmAssignment() {
    const loadManager = new LoadManager();
    const success = loadManager.assignLoad(selectedLoad, selectedDriver);
    
    if (success) {
        showNotification('Load assigned successfully!', 'success');
        closeAssignmentModal();
        loadAssignmentsData();
        loadDashboardData();
    } else {
        showNotification('Failed to assign load. Please try again.', 'error');
    }
}

function loadAnalyticsData() {
    // Initialize charts
    initializeLoadsChart();
    initializePerformanceChart();
}

function initializeLoadsChart() {
    const ctx = document.getElementById('loadsChart');
    if (!ctx) return;
    
    const loadManager = new LoadManager();
    const loads = loadManager.loads;
    
    const statusCounts = {
        pending: loads.filter(l => l.status === 'pending').length,
        assigned: loads.filter(l => l.status === 'assigned').length,
        'in-transit': loads.filter(l => l.status === 'in-transit').length,
        completed: loads.filter(l => l.status === 'completed').length
    };
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(statusCounts),
            datasets: [{
                data: Object.values(statusCounts),
                backgroundColor: [
                    '#f59e0b',
                    '#3b82f6',
                    '#10b981',
                    '#6b7280'
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function initializePerformanceChart() {
    const ctx = document.getElementById('performanceChart');
    if (!ctx) return;
    
    // Generate sample monthly data
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const completedLoads = [12, 19, 15, 25, 22, 30];
    const pendingLoads = [3, 5, 4, 7, 6, 8];
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: months,
            datasets: [{
                label: 'Completed Loads',
                data: completedLoads,
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                tension: 0.4
            }, {
                label: 'Pending Loads',
                data: pendingLoads,
                borderColor: '#f59e0b',
                backgroundColor: 'rgba(245, 158, 11, 0.1)',
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Modal functions
function openAddLoadModal() {
    document.getElementById('addLoadModal').style.display = 'block';
}

function closeAddLoadModal() {
    document.getElementById('addLoadModal').style.display = 'none';
    document.getElementById('addLoadForm').reset();
}

function openAddDriverModal() {
    document.getElementById('addDriverModal').style.display = 'block';
}

function closeAddDriverModal() {
    document.getElementById('addDriverModal').style.display = 'none';
    document.getElementById('addDriverForm').reset();
}

function closeAssignmentModal() {
    document.getElementById('assignmentModal').style.display = 'none';
    selectedLoad = null;
    selectedDriver = null;
    document.querySelectorAll('.load-item, .driver-item').forEach(item => {
        item.classList.remove('selected');
    });
}

// Form handlers
function handleAddLoad(e) {
    e.preventDefault();
    
    const formData = {
        pickupLocation: document.getElementById('adminPickupLocation').value,
        deliveryLocation: document.getElementById('adminDeliveryLocation').value,
        loadType: document.getElementById('adminLoadType').value,
        weight: document.getElementById('adminWeight').value,
        pickupDate: document.getElementById('adminPickupDate').value,
        priority: document.getElementById('adminPriority').value,
        instructions: document.getElementById('adminInstructions').value
    };
    
    const loadManager = new LoadManager();
    loadManager.addLoad(formData);
    
    showNotification('Load added successfully!', 'success');
    closeAddLoadModal();
    loadLoadsData();
    loadDashboardData();
}

function handleAddDriver(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('adminDriverName').value,
        phone: document.getElementById('adminDriverPhone').value,
        email: document.getElementById('adminDriverEmail').value,
        vehicleType: document.getElementById('adminVehicleType').value,
        licenseNumber: document.getElementById('adminLicenseNumber').value,
        areasCovered: document.getElementById('adminAreasCovered').value,
        csFleetNumber: document.getElementById('adminCsFleetNumber').value
    };
    
    const loadManager = new LoadManager();
    loadManager.addDriver(formData);
    
    showNotification('Driver added successfully!', 'success');
    closeAddDriverModal();
    loadDriversData();
    loadDashboardData();
}

// Filter functions
function filterLoads() {
    const statusFilter = document.getElementById('loadStatusFilter').value;
    const searchTerm = document.getElementById('loadSearch').value.toLowerCase();
    
    const loadManager = new LoadManager();
    let loads = loadManager.loads;
    
    if (statusFilter) {
        loads = loads.filter(load => load.status === statusFilter);
    }
    
    if (searchTerm) {
        loads = loads.filter(load => 
            load.pickupLocation.toLowerCase().includes(searchTerm) ||
            load.deliveryLocation.toLowerCase().includes(searchTerm) ||
            load.loadType.toLowerCase().includes(searchTerm)
        );
    }
    
    displayLoadsTable(loads);
}

function filterDrivers() {
    const statusFilter = document.getElementById('driverStatusFilter').value;
    const searchTerm = document.getElementById('driverSearch').value.toLowerCase();
    
    const loadManager = new LoadManager();
    let drivers = loadManager.drivers;
    
    if (statusFilter) {
        drivers = drivers.filter(driver => driver.status === statusFilter);
    }
    
    if (searchTerm) {
        drivers = drivers.filter(driver => 
            driver.name.toLowerCase().includes(searchTerm) ||
            driver.phone.includes(searchTerm) ||
            driver.areasCovered.toLowerCase().includes(searchTerm)
        );
    }
    
    displayDriversTable(drivers);
}

// Action functions
function assignLoad(loadId) {
    selectedLoad = loadId;
    switchTab('assignments');
}

function editLoad(loadId) {
    // Implementation for editing loads
    showNotification('Edit functionality coming soon!', 'warning');
}

function deleteLoad(loadId) {
    if (confirm('Are you sure you want to delete this load?')) {
        const loadManager = new LoadManager();
        loadManager.loads = loadManager.loads.filter(load => load.id !== loadId);
        loadManager.saveLoads();
        showNotification('Load deleted successfully!', 'success');
        loadLoadsData();
        loadDashboardData();
    }
}

function editDriver(driverId) {
    // Implementation for editing drivers
    showNotification('Edit functionality coming soon!', 'warning');
}

function toggleDriverStatus(driverId) {
    const loadManager = new LoadManager();
    const driver = loadManager.drivers.find(d => d.id === driverId);
    if (driver) {
        driver.status = driver.status === 'active' ? 'inactive' : 'active';
        loadManager.saveDrivers();
        showNotification(`Driver ${driver.status} successfully!`, 'success');
        loadDriversData();
        loadDashboardData();
    }
}

function getDriverName(driverId) {
    const loadManager = new LoadManager();
    const driver = loadManager.drivers.find(d => d.id === driverId);
    return driver ? driver.name : 'Unknown';
}

// Utility functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB');
}

function formatTimeAgo(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

function exportData() {
    const loadManager = new LoadManager();
    const data = {
        loads: loadManager.loads,
        drivers: loadManager.drivers,
        exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `alburaq-logistics-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification('Data exported successfully!', 'success');
}

function generateReport(type) {
    showNotification(`${type} report generation started!`, 'info');
    // Implementation for report generation
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        window.location.href = 'index.html';
    }
}
