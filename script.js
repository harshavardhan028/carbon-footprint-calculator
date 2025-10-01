// ===========================
// CO2 Emission Factors
// ===========================
const CO2_FACTORS = {
    transport: {
        car: 0.12,      // kg CO2 per km
        bike: 0.05,     // kg CO2 per km
        bus: 0.08,      // kg CO2 per km
        train: 0.04,    // kg CO2 per km
        walking: 0      // kg CO2 per km
    },
    electricity: {
        coal: 0.92,     // kg CO2 per kWh
        renewable: 0.1  // kg CO2 per kWh
    },
    waste: {
        plastic: 0.1,   // kg CO2 per item
        paper: 0.05     // kg CO2 per item
    },
    diet: {
        vegetarian: 2,      // kg CO2 per day
        flexitarian: 3.5,   // kg CO2 per day
        'non-vegetarian': 5 // kg CO2 per day
    }
};

// Global variables
let currentChart = null;
let currentChartType = 'pie';
let emissionsData = null;

// ===========================
// Theme Toggle
// ===========================
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// ===========================
// Form Submission & Calculation
// ===========================
const carbonForm = document.getElementById('carbonForm');
const resultsSection = document.getElementById('resultsSection');

carbonForm.addEventListener('submit', (e) => {
    e.preventDefault();
    calculateFootprint();
});

function calculateFootprint() {
    // Get form values
    const travelDistance = parseFloat(document.getElementById('travelDistance').value);
    const transportMode = document.getElementById('transportMode').value;
    const electricity = parseFloat(document.getElementById('electricity').value);
    const energySource = document.getElementById('energySource').value;
    const plasticWaste = parseFloat(document.getElementById('plasticWaste').value);
    const paperWaste = parseFloat(document.getElementById('paperWaste').value);
    const dietType = document.getElementById('dietType').value;

    // Calculate emissions for each category
    const travelEmissions = travelDistance * CO2_FACTORS.transport[transportMode];
    const electricityEmissions = electricity * CO2_FACTORS.electricity[energySource];
    const plasticEmissions = plasticWaste * CO2_FACTORS.waste.plastic;
    const paperEmissions = paperWaste * CO2_FACTORS.waste.paper;
    const wasteEmissions = plasticEmissions + paperEmissions;
    const dietEmissions = CO2_FACTORS.diet[dietType];

    // Calculate total daily emissions
    const dailyEmissions = travelEmissions + electricityEmissions + wasteEmissions + dietEmissions;
    const monthlyEmissions = dailyEmissions * 30;
    const yearlyEmissions = (dailyEmissions * 365) / 1000; // Convert to tons

    // Store emissions data
    emissionsData = {
        daily: dailyEmissions,
        monthly: monthlyEmissions,
        yearly: yearlyEmissions,
        breakdown: {
            travel: travelEmissions,
            electricity: electricityEmissions,
            waste: wasteEmissions,
            food: dietEmissions
        },
        inputs: {
            travelDistance,
            transportMode,
            electricity,
            energySource,
            plasticWaste,
            paperWaste,
            dietType
        }
    };

    // Display results
    displayResults(emissionsData);

    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// ===========================
// Display Results
// ===========================
function displayResults(data) {
    // Show results section
    resultsSection.style.display = 'block';

    // Update summary cards
    document.getElementById('dailyEmission').textContent = data.daily.toFixed(2);
    document.getElementById('monthlyEmission').textContent = data.monthly.toFixed(2);
    document.getElementById('yearlyEmission').textContent = data.yearly.toFixed(2);

    // Calculate Green Score (0-100)
    const greenScore = calculateGreenScore(data.yearly);
    document.getElementById('greenScore').textContent = greenScore;

    // Update comparison
    updateComparison(data.yearly);

    // Update badges
    updateBadges(data);

    // Create chart
    createChart(data.breakdown);

    // Generate suggestions
    generateSuggestions(data);

    // Check history
    checkHistory(data.yearly);

    // Save to localStorage
    saveToHistory(data);
}

// ===========================
// Green Score Calculation
// ===========================
function calculateGreenScore(yearlyTons) {
    // Global average is 4.5 tons/year
    // Score: 100 = 0 tons, 50 = 4.5 tons, 0 = 9+ tons
    const globalAvg = 4.5;
    let score;

    if (yearlyTons <= globalAvg) {
        // Better than average
        score = 50 + ((globalAvg - yearlyTons) / globalAvg) * 50;
    } else {
        // Worse than average
        score = Math.max(0, 50 - ((yearlyTons - globalAvg) / globalAvg) * 50);
    }

    return Math.round(score);
}

// ===========================
// Comparison with Global Average
// ===========================
function updateComparison(yearlyTons) {
    const globalAvg = 4.5;
    const userBar = document.getElementById('userBar');
    const comparisonMessage = document.getElementById('comparisonMessage');

    // Calculate percentage width (max 100%)
    const percentage = Math.min((yearlyTons / globalAvg) * 100, 200);
    userBar.style.width = percentage + '%';

    // Update message
    const difference = Math.abs(yearlyTons - globalAvg).toFixed(2);
    if (yearlyTons < globalAvg) {
        comparisonMessage.innerHTML = `🎉 Great job! Your footprint is <strong>${difference} tons lower</strong> than the global average!`;
        comparisonMessage.style.color = 'var(--accent-primary)';
    } else if (yearlyTons > globalAvg) {
        comparisonMessage.innerHTML = `⚠️ Your footprint is <strong>${difference} tons higher</strong> than the global average. Let's work on reducing it!`;
        comparisonMessage.style.color = '#e63946';
    } else {
        comparisonMessage.innerHTML = `You're right at the global average. There's room for improvement!`;
        comparisonMessage.style.color = '#ff9500';
    }
}

// ===========================
// Badges System
// ===========================
function updateBadges(data) {
    const badgesContainer = document.getElementById('badgesContainer');
    badgesContainer.innerHTML = '';

    const badges = [
        {
            name: '🌱 Eco Beginner',
            condition: data.yearly < 6,
            description: 'Starting your green journey'
        },
        {
            name: '♻️ Eco Warrior',
            condition: data.yearly < 4.5,
            description: 'Below global average!'
        },
        {
            name: '⚡ Energy Saver',
            condition: data.breakdown.electricity < 5,
            description: 'Low electricity emissions'
        },
        {
            name: '🚴 Green Commuter',
            condition: data.breakdown.travel < 3,
            description: 'Eco-friendly travel'
        },
        {
            name: '🌿 Plant-Based Champion',
            condition: data.inputs.dietType === 'vegetarian',
            description: 'Vegetarian lifestyle'
        },
        {
            name: '🏆 Carbon Hero',
            condition: data.yearly < 3,
            description: 'Outstanding footprint!'
        },
        {
            name: '♻️ Waste Warrior',
            condition: data.breakdown.waste < 1,
            description: 'Minimal waste generation'
        },
        {
            name: '🌍 Planet Guardian',
            condition: data.yearly < 2,
            description: 'Exceptional environmental care'
        }
    ];

    badges.forEach((badge, index) => {
        const badgeElement = document.createElement('div');
        badgeElement.className = `badge ${badge.condition ? '' : 'locked'}`;
        badgeElement.innerHTML = `${badge.name}`;
        badgeElement.title = badge.description;
        badgeElement.style.animationDelay = `${index * 0.1}s`;
        badgesContainer.appendChild(badgeElement);
    });
}

// ===========================
// Chart Creation
// ===========================
function createChart(breakdown) {
    const ctx = document.getElementById('emissionsChart').getContext('2d');

    // Destroy existing chart
    if (currentChart) {
        currentChart.destroy();
    }

    const chartData = {
        labels: ['Travel', 'Electricity', 'Waste', 'Food'],
        datasets: [{
            label: 'CO₂ Emissions (kg/day)',
            data: [
                breakdown.travel.toFixed(2),
                breakdown.electricity.toFixed(2),
                breakdown.waste.toFixed(2),
                breakdown.food.toFixed(2)
            ],
            backgroundColor: [
                'rgba(255, 99, 132, 0.8)',
                'rgba(54, 162, 235, 0.8)',
                'rgba(255, 206, 86, 0.8)',
                'rgba(75, 192, 192, 0.8)'
            ],
            borderColor: [
                'rgba(255, 99, 132, 1)',
                'rgba(54, 162, 235, 1)',
                'rgba(255, 206, 86, 1)',
                'rgba(75, 192, 192, 1)'
            ],
            borderWidth: 2
        }]
    };

    const config = {
        type: currentChartType,
        data: chartData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: getComputedStyle(document.documentElement)
                            .getPropertyValue('--text-primary'),
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed + ' kg CO₂/day';
                        }
                    }
                }
            },
            ...(currentChartType === 'bar' && {
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: getComputedStyle(document.documentElement)
                                .getPropertyValue('--text-primary')
                        },
                        grid: {
                            color: getComputedStyle(document.documentElement)
                                .getPropertyValue('--border-color')
                        }
                    },
                    x: {
                        ticks: {
                            color: getComputedStyle(document.documentElement)
                                .getPropertyValue('--text-primary')
                        },
                        grid: {
                            color: getComputedStyle(document.documentElement)
                                .getPropertyValue('--border-color')
                        }
                    }
                }
            })
        }
    };

    currentChart = new Chart(ctx, config);
}

// Chart type toggle
document.querySelectorAll('.chart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.chart-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        currentChartType = e.target.dataset.chart;
        if (emissionsData) {
            createChart(emissionsData.breakdown);
        }
    });
});

// ===========================
// Suggestions Engine
// ===========================
function generateSuggestions(data) {
    const suggestionsContainer = document.getElementById('suggestionsContainer');
    suggestionsContainer.innerHTML = '';

    const suggestions = [];
    const breakdown = data.breakdown;

    // Find the highest contributor
    const categories = [
        { name: 'travel', value: breakdown.travel },
        { name: 'electricity', value: breakdown.electricity },
        { name: 'waste', value: breakdown.waste },
        { name: 'food', value: breakdown.food }
    ];
    categories.sort((a, b) => b.value - a.value);

    // Generate suggestions based on highest contributors
    categories.forEach((category, index) => {
        if (index < 3) { // Show top 3 suggestions
            const tipsList = getSuggestionsForCategory(category.name, data.inputs);
            suggestions.push(...tipsList);
        }
    });

    // Display suggestions
    suggestions.slice(0, 5).forEach((suggestion, index) => {
        const suggestionElement = document.createElement('div');
        suggestionElement.className = 'suggestion';
        suggestionElement.style.animationDelay = `${index * 0.1}s`;
        suggestionElement.innerHTML = `
            <div class="suggestion-title">${suggestion.title}</div>
            <div class="suggestion-text">${suggestion.text}</div>
        `;
        suggestionsContainer.appendChild(suggestionElement);
    });
}

function getSuggestionsForCategory(category, inputs) {
    const suggestions = {
        travel: [
            {
                title: '🚌 Switch to Public Transport',
                text: 'Using buses or trains can reduce your travel emissions by up to 50%. Consider carpooling for better savings.'
            },
            {
                title: '🚴 Bike or Walk for Short Distances',
                text: 'For trips under 5 km, cycling or walking produces zero emissions and keeps you healthy!'
            },
            {
                title: '🚗 Optimize Your Driving',
                text: 'Maintain proper tire pressure, avoid aggressive acceleration, and combine multiple errands into one trip.'
            }
        ],
        electricity: [
            {
                title: '💡 Switch to LED Bulbs',
                text: 'LED bulbs use 75% less energy than traditional bulbs and last 25 times longer.'
            },
            {
                title: '☀️ Consider Solar Energy',
                text: 'Installing solar panels can reduce your electricity emissions by up to 90% over time.'
            },
            {
                title: '❄️ Optimize Appliance Usage',
                text: 'Unplug devices when not in use, use natural cooling/heating when possible, and upgrade to energy-efficient appliances.'
            }
        ],
        waste: [
            {
                title: '♻️ Use Reusable Bags & Bottles',
                text: 'Replace single-use plastic items with reusable alternatives. One reusable bag can replace 1000+ plastic bags.'
            },
            {
                title: '📦 Reduce & Recycle',
                text: 'Sort your waste properly, compost organic matter, and buy products with minimal packaging.'
            },
            {
                title: '🔄 Embrace the Circular Economy',
                text: 'Repair instead of replace, donate old items, and buy second-hand when possible.'
            }
        ],
        food: [
            {
                title: '🥗 Try Meatless Mondays',
                text: 'Reducing meat consumption by just one day per week can cut your food emissions by 15%.'
            },
            {
                title: '🌾 Choose Local & Seasonal',
                text: 'Buying local, seasonal produce reduces transportation emissions and supports local farmers.'
            },
            {
                title: '🗑️ Reduce Food Waste',
                text: 'Plan meals, store food properly, and compost scraps. About 30% of food is wasted globally.'
            }
        ]
    };

    return suggestions[category] || [];
}

// ===========================
// History & Comparison
// ===========================
function checkHistory(currentYearly) {
    const history = JSON.parse(localStorage.getItem('carbonHistory') || '[]');
    
    if (history.length > 0) {
        const historyCard = document.getElementById('historyCard');
        historyCard.style.display = 'block';

        const lastEntry = history[history.length - 1];
        const previousYearly = lastEntry.yearly;
        const change = currentYearly - previousYearly;
        const changePercent = ((change / previousYearly) * 100).toFixed(1);

        document.getElementById('previousFootprint').textContent = `${previousYearly.toFixed(2)} tons/year`;
        document.getElementById('currentFootprint').textContent = `${currentYearly.toFixed(2)} tons/year`;
        
        const changeElement = document.getElementById('footprintChange');
        if (change < 0) {
            changeElement.innerHTML = `<span style="color: var(--accent-primary);">↓ ${Math.abs(change).toFixed(2)} tons (${Math.abs(changePercent)}% reduction!) 🎉</span>`;
            changeElement.classList.add('positive');
        } else if (change > 0) {
            changeElement.innerHTML = `<span style="color: #e63946;">↑ ${change.toFixed(2)} tons (${changePercent}% increase)</span>`;
            changeElement.classList.add('negative');
        } else {
            changeElement.textContent = 'No change';
        }
    }
}

function saveToHistory(data) {
    const history = JSON.parse(localStorage.getItem('carbonHistory') || '[]');
    
    const entry = {
        date: new Date().toISOString(),
        yearly: data.yearly,
        daily: data.daily,
        breakdown: data.breakdown
    };

    history.push(entry);

    // Keep only last 10 entries
    if (history.length > 10) {
        history.shift();
    }

    localStorage.setItem('carbonHistory', JSON.stringify(history));
}

// ===========================
// Share Functionality
// ===========================
const shareBtn = document.getElementById('shareBtn');
const shareModal = document.getElementById('shareModal');
const closeModal = document.querySelector('.close');
const copyBtn = document.getElementById('copyBtn');

shareBtn.addEventListener('click', () => {
    if (emissionsData) {
        const greenScore = calculateGreenScore(emissionsData.yearly);
        const shareText = `🌍 My Carbon Footprint Results:
        
📊 Daily: ${emissionsData.daily.toFixed(2)} kg CO₂
📅 Yearly: ${emissionsData.yearly.toFixed(2)} tons CO₂
🏆 Green Score: ${greenScore}/100

Breakdown:
🚗 Travel: ${emissionsData.breakdown.travel.toFixed(2)} kg/day
⚡ Electricity: ${emissionsData.breakdown.electricity.toFixed(2)} kg/day
♻️ Waste: ${emissionsData.breakdown.waste.toFixed(2)} kg/day
🍽️ Food: ${emissionsData.breakdown.food.toFixed(2)} kg/day

Calculate yours at: [Your Website URL]
#CarbonFootprint #SustainableLiving #ClimateAction`;

        document.getElementById('shareText').textContent = shareText;
        shareModal.style.display = 'block';
    }
});

closeModal.addEventListener('click', () => {
    shareModal.style.display = 'none';
    document.getElementById('shareMessage').style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === shareModal) {
        shareModal.style.display = 'none';
        document.getElementById('shareMessage').style.display = 'none';
    }
});

copyBtn.addEventListener('click', () => {
    const shareText = document.getElementById('shareText').textContent;
    navigator.clipboard.writeText(shareText).then(() => {
        document.getElementById('shareMessage').style.display = 'block';
        setTimeout(() => {
            document.getElementById('shareMessage').style.display = 'none';
        }, 3000);
    });
});

// ===========================
// Reset Functionality
// ===========================
const resetBtn = document.getElementById('resetBtn');

resetBtn.addEventListener('click', () => {
    carbonForm.reset();
    resultsSection.style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===========================
// Initialize
// ===========================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🌍 Carbon Footprint Calculator loaded successfully!');
});
