# 🌍 Carbon Footprint Calculator

A modern, interactive web application that helps users calculate, visualize, and reduce their daily carbon footprint. Built with pure HTML, CSS, and JavaScript (no backend required).

## ✨ Features

### Core Functionality
- **User Input Form** - Comprehensive form to capture daily activities:
  - Travel distance with mode selection (Car, Bike, Bus, Train, Walking)
  - Electricity usage with energy source (Coal/Normal vs Solar/Wind)
  - Plastic & paper waste tracking
  - Diet type (Vegetarian, Non-Vegetarian, Flexitarian)

- **Accurate CO₂ Calculations** - Uses scientifically-backed emission factors:
  - **Transport**: Car (0.12 kg/km), Bike (0.05 kg/km), Bus (0.08 kg/km), Train (0.04 kg/km), Walking (0 kg/km)
  - **Electricity**: Coal-based (0.92 kg/kWh), Solar/Wind (0.1 kg/kWh)
  - **Waste**: Plastic (0.1 kg/item), Paper (0.05 kg/item)
  - **Diet**: Vegetarian (2 kg/day), Flexitarian (3.5 kg/day), Non-Veg (5 kg/day)

- **Comprehensive Output Display**:
  - Daily, monthly, and yearly CO₂ emissions
  - Comparison with global average (4.5 tons/year)
  - Green Score (0-100) based on your footprint
  - Visual comparison bars

### Data Visualization
- **Interactive Charts** powered by Chart.js
  - Pie chart and bar chart views
  - Category breakdown (Travel, Electricity, Waste, Food)
  - Toggle between chart types
  - Responsive and color-coded

### Personalized Suggestions
- **Smart Recommendations Engine**:
  - Analyzes your highest emission contributors
  - Provides 5 personalized, actionable tips
  - Category-specific suggestions:
    - High transport → public transport/cycling tips
    - High electricity → energy saving & solar suggestions
    - High waste → reusable alternatives
    - High diet impact → plant-based meal options

### Gamification
- **Achievement System**:
  - 🌱 Eco Beginner
  - ♻️ Eco Warrior (below global average)
  - ⚡ Energy Saver
  - 🚴 Green Commuter
  - 🌿 Plant-Based Champion
  - 🏆 Carbon Hero
  - ♻️ Waste Warrior
  - 🌍 Planet Guardian

### Advanced Features
- **Dark/Light Mode Toggle** - Smooth theme switching with persistence
- **Comparison Mode** - Track your progress over time using LocalStorage
- **History Tracking** - View changes from your previous calculations
- **Share Results** - Copy formatted results to share on social media
- **Responsive Design** - Optimized for mobile, tablet, and desktop

## 🚀 Getting Started

### Installation

1. **Clone or download the project**:
   ```bash
   git clone <repository-url>
   cd EVS_project
   ```

2. **Open the application**:
   - Simply open `index.html` in your web browser
   - No server or build process required!

### Alternative: Using a Local Server

For the best experience, you can use a local server:

```bash
# Using Python 3
python3 -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (npx)
npx serve

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## 📁 Project Structure

```
EVS_project/
│
├── index.html          # Main HTML structure
├── styles.css          # All styling with dark/light themes
├── script.js           # Core JavaScript logic
└── README.md          # Documentation (this file)
```

## 🎨 Design Highlights

- **Modern UI/UX**: Clean, intuitive interface with eco-friendly green theme
- **Smooth Animations**: Fade-ins, slide-ins, and pop-in effects
- **Responsive Layout**: Mobile-first design that works on all screen sizes
- **Accessible**: Semantic HTML with proper ARIA labels
- **Icon Integration**: Emoji icons for visual appeal

## 🔧 Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid, Flexbox, and animations
- **JavaScript (ES6+)** - Vanilla JS for all functionality
- **Chart.js** - Data visualization library (loaded via CDN)
- **LocalStorage API** - Client-side data persistence

## 📊 How It Works

1. **User Input**: Fill out the form with your daily activities
2. **Calculation**: JavaScript calculates emissions using CO₂ factors
3. **Visualization**: Results displayed with charts and comparison metrics
4. **Analysis**: System identifies highest contributors
5. **Recommendations**: Personalized tips generated based on your data
6. **Tracking**: Results saved to LocalStorage for progress comparison

## 🌟 Key Features Breakdown

### Green Score Algorithm
```javascript
// Score calculation:
// 100 = 0 tons/year (perfect)
// 50 = 4.5 tons/year (global average)
// 0 = 9+ tons/year (high impact)
```

### Badge System
Badges are awarded based on:
- Overall yearly emissions
- Category-specific performance
- Diet choices
- Waste reduction efforts

### Suggestions Engine
- Identifies top 3 emission categories
- Provides 3-5 actionable tips per category
- Prioritizes quick wins and long-term changes

## 🎯 Usage Tips

1. **Be Accurate**: Enter realistic daily values for best results
2. **Track Progress**: Use the calculator regularly to monitor improvements
3. **Try Changes**: Implement suggestions and recalculate to see impact
4. **Share Results**: Motivate others by sharing your green score
5. **Set Goals**: Aim for badges and work towards reducing emissions

## 🌐 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Mobile Responsiveness

The application is fully responsive with breakpoints at:
- **Desktop**: > 768px
- **Tablet**: 481px - 768px
- **Mobile**: < 480px

## 🔒 Privacy

- **No data collection**: All data stays in your browser
- **LocalStorage only**: No external servers or databases
- **No tracking**: Zero analytics or third-party scripts (except Chart.js CDN)

## 🚧 Future Enhancements

Potential improvements:
- Export results as PDF
- More detailed transportation options (electric cars, etc.)
- Carbon offset suggestions
- Goal-setting features
- Community leaderboard (optional backend)
- Integration with smart home devices
- Multi-language support

## 🤝 Contributing

This project is open for improvements! Ideas for contributions:
- Add more emission factors
- Improve calculation accuracy
- Enhance UI/UX design
- Add new features
- Fix bugs or optimize code

## 📄 License

This project is open source and available for educational purposes.

## 🙏 Acknowledgments

- CO₂ emission factors based on research from EPA, IPCC, and environmental studies
- Chart.js for excellent data visualization
- The open-source community for inspiration

## 📞 Support

If you encounter any issues or have suggestions:
1. Check the browser console for errors
2. Ensure JavaScript is enabled
3. Try clearing browser cache and LocalStorage
4. Test in a different browser

## 🌱 Making a Difference

Remember: Small changes lead to big impacts! Every ton of CO₂ reduced helps in the fight against climate change.

**Start your journey towards a sustainable lifestyle today!** 🌍💚

---

Made with 💚 for Earth | 2025
