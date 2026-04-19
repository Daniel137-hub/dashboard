// script.js for Equa Dashboard functionality

// Time Tracker functionality
let startTime, endTime;

const trackTime = () => {
    startTime = new Date();
    console.log(`Tracking started at: ${startTime.toUTCString()}`);
};

const stopTracking = () => {
    endTime = new Date();
    const timeSpent = (endTime - startTime) / 1000; // in seconds
    console.log(`Tracking stopped at: ${endTime.toUTCString()}`);
    console.log(`Time spent: ${timeSpent} seconds`);
};

// Chart Rendering functionality
const renderChart = (data) => {
    const ctx = document.getElementById('myChart').getContext('2d');
    const myChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.labels,
            datasets: [{
                label: 'My Data',
                data: data.values,
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1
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
};

// Interactive elements functionality
const interactiveElement = document.getElementById('interactive');
interactiveElement.addEventListener('click', () => {
    interactiveElement.style.backgroundColor = 'lightblue';
    console.log('Interactive element clicked!');
});

// Dynamic content updates functionality
const updateContent = (newContent) => {
    const contentDiv = document.getElementById('content');
    contentDiv.innerHTML = newContent;
};

// Example usage
trackTime(); // to start time tracking
