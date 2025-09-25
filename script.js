// BMI Calculator JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const unitRadios = document.querySelectorAll('input[name="unit"]');
    const heightInput = document.getElementById('height');
    const weightInput = document.getElementById('weight');
    const heightUnit = document.getElementById('height-unit');
    const weightUnit = document.getElementById('weight-unit');
    const calculateBtn = document.getElementById('calculate-btn');
    const resetBtn = document.getElementById('reset-btn');
    const resultDisplay = document.getElementById('result-display');
    const bmiValue = document.getElementById('bmi-value');
    const bmiCategory = document.getElementById('bmi-category');
    const bmiDescription = document.getElementById('bmi-description');

    // Unit change handler
    unitRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'metric') {
                heightUnit.textContent = 'cm';
                weightUnit.textContent = 'kg';
                heightInput.placeholder = '0';
                weightInput.placeholder = '0';
            } else {
                heightUnit.textContent = 'in';
                weightUnit.textContent = 'lbs';
                heightInput.placeholder = '0';
                weightInput.placeholder = '0';
            }
            
            // Clear inputs when switching units
            heightInput.value = '';
            weightInput.value = '';
            updateCalculateButton();
        });
    });

    // Input change handlers
    heightInput.addEventListener('input', updateCalculateButton);
    weightInput.addEventListener('input', updateCalculateButton);

    // Calculate button handler
    calculateBtn.addEventListener('click', calculateBMI);

    // Reset button handler
    resetBtn.addEventListener('click', resetCalculator);

    function updateCalculateButton() {
        const hasHeight = heightInput.value.trim() !== '';
        const hasWeight = weightInput.value.trim() !== '';
        
        calculateBtn.disabled = !(hasHeight && hasWeight);
        
        if (hasHeight && hasWeight) {
            calculateBtn.style.opacity = '1';
            calculateBtn.style.cursor = 'pointer';
        } else {
            calculateBtn.style.opacity = '0.5';
            calculateBtn.style.cursor = 'not-allowed';
        }
    }

    function calculateBMI() {
        const height = parseFloat(heightInput.value);
        const weight = parseFloat(weightInput.value);
        const unit = document.querySelector('input[name="unit"]:checked').value;

        if (!height || !weight || height <= 0 || weight <= 0) {
            alert('Please enter valid height and weight values');
            return;
        }

        let heightInM, weightInKg;

        // Convert to metric if imperial
        if (unit === 'imperial') {
            heightInM = height * 0.0254; // inches to meters
            weightInKg = weight * 0.453592; // pounds to kg
        } else {
            heightInM = height / 100; // cm to meters
            weightInKg = weight;
        }

        const bmi = weightInKg / (heightInM * heightInM);
        const roundedBMI = Math.round(bmi * 10) / 10;

        let category, description;

        if (bmi < 18.5) {
            category = 'Underweight';
            description = 'A BMI below 18.5 indicates underweight. Consider consulting with a healthcare professional for personalized advice on achieving a healthy weight.';
        } else if (bmi >= 18.5 && bmi < 25) {
            category = 'Normal weight';
            description = 'A BMI between 18.5 and 24.9 indicates normal weight. Keep maintaining your healthy lifestyle with balanced nutrition and regular exercise!';
        } else if (bmi >= 25 && bmi < 30) {
            category = 'Overweight';
            description = 'A BMI between 25 and 29.9 indicates overweight. Consider a balanced diet with reduced calories and regular physical activity to achieve a healthier weight.';
        } else {
            category = 'Obese';
            description = 'A BMI of 30 or higher indicates obesity. Consider consulting with a healthcare professional for a comprehensive weight management plan.';
        }

        // Display results
        bmiValue.textContent = roundedBMI;
        bmiCategory.textContent = category;
        bmiDescription.textContent = description;

        // Show result display and hide calculate button
        calculateBtn.style.display = 'none';
        resultDisplay.classList.remove('hidden');
        
        // Add animation
        resultDisplay.style.opacity = '0';
        resultDisplay.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
            resultDisplay.style.transition = 'all 0.3s ease-in-out';
            resultDisplay.style.opacity = '1';
            resultDisplay.style.transform = 'translateY(0)';
        }, 10);
    }

    function resetCalculator() {
        // Hide result display and show calculate button
        resultDisplay.classList.add('hidden');
        calculateBtn.style.display = 'block';
        
        // Clear inputs
        heightInput.value = '';
        weightInput.value = '';
        
        // Update button state
        updateCalculateButton();
        
        // Reset to metric units
        document.querySelector('input[value="metric"]').checked = true;
        heightUnit.textContent = 'cm';
        weightUnit.textContent = 'kg';
    }

    // Initialize button state
    updateCalculateButton();

    // Add smooth scrolling for better UX
    function smoothScrollTo(element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }

    // Add focus management
    heightInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            weightInput.focus();
        }
    });

    weightInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !calculateBtn.disabled) {
            calculateBMI();
        }
    });

    // Add input validation
    function validateNumberInput(input) {
        input.addEventListener('input', function() {
            // Remove any non-numeric characters except decimal point
            this.value = this.value.replace(/[^0-9.]/g, '');
            
            // Ensure only one decimal point
            const parts = this.value.split('.');
            if (parts.length > 2) {
                this.value = parts[0] + '.' + parts.slice(1).join('');
            }
            
            // Limit decimal places to 2
            if (parts[1] && parts[1].length > 2) {
                this.value = parseFloat(this.value).toFixed(2);
            }
        });
    }

    validateNumberInput(heightInput);
    validateNumberInput(weightInput);

    // Add visual feedback for form interactions
    [heightInput, weightInput].forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
            this.parentElement.style.transition = 'transform 0.2s ease-in-out';
        });

        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });
});