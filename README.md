# Weight Track Calculator 🏃‍♂️⚖️

A modern, responsive web application built with TypeScript that calculates your Basal Metabolic Rate (BMR), Total Daily Energy Expenditure (TDEE), and optimal calorie ranges based on your personal data and activity level.

## ✨ Features

- **BMR Calculation**: Calculate your Basal Metabolic Rate using the Mifflin-St Jeor equation
- **TDEE Calculation**: Get your Total Daily Energy Expenditure based on activity level
- **Optimal Calorie Ranges**: Receive personalized minimum and maximum calorie recommendations
- **Gender-specific formulas**: Accurate calculations for both men and women
- **Activity level integration**: Choose from High, Moderate, or Low activity levels
- **Input validation**: Smart validation prevents calculations with invalid data
- **Responsive design**: Clean, modern UI that works on all devices
- **Type-safe**: Built with TypeScript for better code quality and maintainability

## 🚀 Demo

![Calculator Interface](appExample.png)

*Enter your personal data (gender, age, height, weight, activity level) and get instant metabolic calculations.*

## 🛠️ Technologies Used

- **TypeScript** - Type-safe JavaScript for better development experience
- **HTML5** - Semantic markup for accessibility
- **CSS3** - Modern styling with Flexbox and Grid layouts
- **Webpack** - Module bundler for optimized builds
- **Hot Module Replacement** - Fast development with live reloading

## 📊 Calculation Methodology

### BMR (Basal Metabolic Rate)
Uses the **Mifflin-St Jeor Equation**:

**For Women:**
```
BMR = 655.1 + (9.563 × weight_kg) + (1.850 × height_cm) - (4.676 × age_years)
```

**For Men:**
```
BMR = 66.47 + (13.75 × weight_kg) + (5.003 × height_cm) - (6.755 × age_years)
```

### TDEE (Total Daily Energy Expenditure)
```
TDEE = BMR × Activity Level Factor
```

**Activity Level Factors:**
- **High Activity (1.725)**: Intense exercise 6-7 days/week
- **Moderate Activity (1.55)**: Moderate exercise 3-5 days/week
- **Low Activity (1.375)**: Light exercise 1-3 days/week

### Optimal Calorie Ranges
- **Minimum Calories**: 90% of TDEE (for lean maintenance)
- **Maximum Calories**: 110% of TDEE (for muscle gain)

## 🏗️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/weight-track-calculator.git
   cd weight-track-calculator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run serve
   ```

4. **Open your browser**
   ```
   http://localhost:8080
   ```

### Build for Production

```bash
npm run build
```

The optimized build will be available in the `dist/` directory.

## 📁 Project Structure

```
weight-track-calculator/
├── public/                 # Static assets
│   ├── index.html         # Main HTML file
│   ├── css/
│   │   ├── reset.css      # CSS reset
│   │   └── styles.css     # Main styles
│   └── img/
│       └── robot02.png    # UI assets
├── src/
│   └── index.ts           # Main TypeScript file
├── dist/                  # Built files (generated)
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── webpack.config.js      # Webpack configuration
└── README.md             # This file
```

## 💻 Usage

1. **Select your gender** from the dropdown menu
2. **Enter your age** in years
3. **Input your height** in centimeters
4. **Input your weight** in kilograms
5. **Choose your activity level**:
   - High: Intense exercise 6-7 days/week
   - Moderate: Moderate exercise 3-5 days/week
   - Low: Light exercise 1-3 days/week
6. **Click "Calculate"** to get your results

### Results Explained

- **BMR**: The calories your body burns at rest
- **TDEE**: Your total daily energy expenditure including activity
- **Optimal Kcal min**: Recommended minimum daily calories
- **Optimal Kcal max**: Recommended maximum daily calories

## 🔧 Development Scripts

- `npm run serve` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run watch` - Watch mode for development

## 🎨 Customization

### Adding New Activity Levels

To add new activity levels, modify the `ActivityLevel` enum in `src/index.ts`:

```typescript
enum ActivityLevel {
    HIGH = 1.725,
    MODERATE = 1.55,
    LOW = 1.375,
    SEDENTARY = 1.2  // New level
}
```

### Styling

Customize the appearance by modifying `public/css/styles.css`. The design uses:
- CSS Grid for layout
- Flexbox for component alignment
- CSS custom properties for theming

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📋 Roadmap

- [ ] Add metric/imperial unit conversion
- [ ] Include body fat percentage calculations
- [ ] Add goal-based calorie recommendations
- [ ] Implement data persistence
- [ ] Add charts and progress tracking
- [ ] Mobile app version

## 📝 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**ChicoRafa** - [GitHub Profile](https://github.com/chicorafa)

## 🙏 Acknowledgments

- Mifflin-St Jeor equation for BMR calculations
- Modern web development practices and TypeScript community
- Clean, accessible design principles

---

⭐ **Star this repository if you found it helpful!** ⭐