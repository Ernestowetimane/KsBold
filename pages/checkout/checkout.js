// ===== CHECKOUT PAGE JAVASCRIPT =====

// Global Variables
let currentStep = 1;
let currentLanguage = 'pt';
let customerData = {};
let paymentData = {};

// Language Translations
const translations = {
    pt: {
        'Information': 'Informações',
        'Payment': 'Pagamento',
        'Confirmation': 'Confirmação',
        'Customer Information': 'Informações do Cliente',
        'First Name': 'Nome',
        'Last Name': 'Sobrenome',
        'Email': 'Email',
        'Phone': 'Telefone',
        'Address': 'Endereço',
        'City': 'Cidade',
        'Postal Code': 'Código Postal',
        'Special Instructions': 'Instruções Especiais',
        'Continue to Payment': 'Continuar para Pagamento',
        'Payment Method': 'Método de Pagamento',
        'Secure mobile payment': 'Pagamento móvel seguro',
        'Digital wallet': 'Carteira digital',
        'Instant payment': 'Pagamento instantâneo',
        'International payment': 'Pagamento internacional',
        'Bank Transfer': 'Transferência Bancária',
        'Direct transfer': 'Transferência direta',
        'Credit/Debit Card': 'Cartão de Crédito/Débito',
        'Visa, Mastercard': 'Visa, Mastercard',
        'Card Details': 'Detalhes do Cartão',
        'Card Number': 'Número do Cartão',
        'Expiry': 'Validade',
        'Phone Number': 'Número de Telefone',
        'Number': 'Número',
        'Bank Information': 'Informações Bancárias',
        'Bank:': 'Banco:',
        'Account:': 'Conta:',
        'IBAN:': 'IBAN:',
        'Reference:': 'Referência:',
        'Back': 'Voltar',
        'Review Order': 'Revisar Pedido',
        'Delivery Information': 'Informações de Entrega',
        'Order Summary': 'Resumo do Pedido',
        'I agree to the terms and conditions': 'Concordo com os termos e condições',
        'Place Order': 'Finalizar Pedido',
        'Baby Footprint Editing': 'Edição de Pezinhos de Bebê',
        'Custom artistic editing': 'Edição artística personalizada',
        'Quantity:': 'Quantidade:',
        'Subtotal:': 'Subtotal:',
        'Delivery:': 'Entrega:',
        'Free': 'Grátis',
        'Processing Fee:': 'Taxa de Processamento:',
        'Total:': 'Total:',
        'Secure Payment': 'Pagamento Seguro',
        'SSL Encrypted': 'SSL Criptografado',
        'Processing your order...': 'Processando seu pedido...'
    },
    en: {
        'Information': 'Information',
        'Payment': 'Payment',
        'Confirmation': 'Confirmation',
        'Customer Information': 'Customer Information',
        'First Name': 'First Name',
        'Last Name': 'Last Name',
        'Email': 'Email',
        'Phone': 'Phone',
        'Address': 'Address',
        'City': 'City',
        'Postal Code': 'Postal Code',
        'Special Instructions': 'Special Instructions',
        'Continue to Payment': 'Continue to Payment',
        'Payment Method': 'Payment Method',
        'Secure mobile payment': 'Secure mobile payment',
        'Digital wallet': 'Digital wallet',
        'Instant payment': 'Instant payment',
        'International payment': 'International payment',
        'Bank Transfer': 'Bank Transfer',
        'Direct transfer': 'Direct transfer',
        'Credit/Debit Card': 'Credit/Debit Card',
        'Visa, Mastercard': 'Visa, Mastercard',
        'Card Details': 'Card Details',
        'Card Number': 'Card Number',
        'Expiry': 'Expiry',
        'Phone Number': 'Phone Number',
        'Number': 'Number',
        'Bank Information': 'Bank Information',
        'Bank:': 'Bank:',
        'Account:': 'Account:',
        'IBAN:': 'IBAN:',
        'Reference:': 'Reference:',
        'Back': 'Back',
        'Review Order': 'Review Order',
        'Delivery Information': 'Delivery Information',
        'Order Summary': 'Order Summary',
        'I agree to the terms and conditions': 'I agree to the terms and conditions',
        'Place Order': 'Place Order',
        'Baby Footprint Editing': 'Baby Footprint Editing',
        'Custom artistic editing': 'Custom artistic editing',
        'Quantity:': 'Quantity:',
        'Subtotal:': 'Subtotal:',
        'Delivery:': 'Delivery:',
        'Free': 'Free',
        'Processing Fee:': 'Processing Fee:',
        'Total:': 'Total:',
        'Secure Payment': 'Secure Payment',
        'SSL Encrypted': 'SSL Encrypted',
        'Processing your order...': 'Processing your order...'
    }
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeCheckout();
    setupEventListeners();
    updateProgressBar();
});

// Initialize Checkout
function initializeCheckout() {
    // Set initial language
    const savedLanguage = localStorage.getItem('ksbold-language') || 'pt';
    setLanguage(savedLanguage);
    
    // Generate bank reference
    generateBankReference();
    
    // Setup form validation
    setupFormValidation();
}

// Setup Event Listeners
function setupEventListeners() {
    // Language selector
    const langToggle = document.getElementById('lang-toggle');
    const langDropdown = document.getElementById('lang-dropdown');
    
    if (langToggle && langDropdown) {
        langToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            langDropdown.classList.toggle('active');
        });
        
        // Language options
        langDropdown.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('click', function() {
                const lang = this.getAttribute('data-lang');
                setLanguage(lang);
                langDropdown.classList.remove('active');
            });
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function() {
            langDropdown.classList.remove('active');
        });
    }
    
    // Payment method selection
    const paymentOptions = document.querySelectorAll('input[name="payment-method"]');
    paymentOptions.forEach(option => {
        option.addEventListener('change', handlePaymentMethodChange);
    });
    
    // Form inputs for real-time validation
    const formInputs = document.querySelectorAll('input, textarea, select');
    formInputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
    });
    
    // Card number formatting
    const cardNumberInput = document.getElementById('card-number');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', formatCardNumber);
    }
    
    // Expiry date formatting
    const expiryInput = document.getElementById('expiry');
    if (expiryInput) {
        expiryInput.addEventListener('input', formatExpiryDate);
    }
    
    // CVV validation
    const cvvInput = document.getElementById('cvv');
    if (cvvInput) {
        cvvInput.addEventListener('input', formatCVV);
    }
}

// Language Functions
function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('ksbold-language', lang);
    
    // Update current language display
    const currentLangElement = document.getElementById('current-lang');
    if (currentLangElement) {
        currentLangElement.textContent = lang.toUpperCase();
    }
    
    // Update all translatable elements
    const translatableElements = document.querySelectorAll('[data-pt], [data-en]');
    translatableElements.forEach(element => {
        const text = element.getAttribute(`data-${lang}`);
        if (text) {
            if (element.tagName === 'INPUT' && element.type === 'text') {
                element.placeholder = text;
            } else {
                element.textContent = text;
            }
        }
    });
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
}

// Step Navigation Functions
function nextStep() {
    if (validateCurrentStep()) {
        if (currentStep < 3) {
            currentStep++;
            updateStep();
            updateProgressBar();
        }
    }
}

function prevStep() {
    if (currentStep > 1) {
        currentStep--;
        updateStep();
        updateProgressBar();
    }
}

function updateStep() {
    // Hide all steps
    document.querySelectorAll('.checkout-step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Show current step
    const currentStepElement = document.getElementById(`step-${currentStep}`);
    if (currentStepElement) {
        currentStepElement.classList.add('active');
    }
    
    // Update review content if on step 3
    if (currentStep === 3) {
        updateOrderReview();
    }
}

function updateProgressBar() {
    const progressSteps = document.querySelectorAll('.progress-step');
    progressSteps.forEach((step, index) => {
        if (index < currentStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

// Validation Functions
function validateCurrentStep() {
    switch (currentStep) {
        case 1:
            return validateCustomerInfo();
        case 2:
            return validatePaymentMethod();
        case 3:
            return validateTermsAgreement();
        default:
            return true;
    }
}

function validateCustomerInfo() {
    const requiredFields = ['first-name', 'last-name', 'email', 'phone', 'address', 'city'];
    let isValid = true;
    
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field && !field.value.trim()) {
            showFieldError(field, 'Este campo é obrigatório');
            isValid = false;
        } else if (field) {
            clearFieldError(field);
        }
    });
    
    // Email validation
    const emailField = document.getElementById('email');
    if (emailField && emailField.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailField.value)) {
            showFieldError(emailField, 'Email inválido');
            isValid = false;
        }
    }
    
    // Phone validation
    const phoneField = document.getElementById('phone');
    if (phoneField && phoneField.value) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{9,}$/;
        if (!phoneRegex.test(phoneField.value)) {
            showFieldError(phoneField, 'Telefone inválido');
            isValid = false;
        }
    }
    
    if (isValid) {
        // Store customer data
        customerData = {
            firstName: document.getElementById('first-name').value,
            lastName: document.getElementById('last-name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            postalCode: document.getElementById('postal-code').value,
            specialInstructions: document.getElementById('special-instructions').value
        };
    }
    
    return isValid;
}

function validatePaymentMethod() {
    const selectedPayment = document.querySelector('input[name="payment-method"]:checked');
    if (!selectedPayment) {
        showNotification('Por favor, selecione um método de pagamento', 'error');
        return false;
    }
    
    const paymentMethod = selectedPayment.value;
    
    // Validate payment details based on method
    if (paymentMethod === 'card') {
        return validateCardDetails();
    } else if (['mpesa', 'emola', 'mkesh'].includes(paymentMethod)) {
        return validateMobilePayment();
    }
    
    // Store payment data
    paymentData = {
        method: paymentMethod,
        details: getPaymentDetails(paymentMethod)
    };
    
    return true;
}

function validateCardDetails() {
    const cardNumber = document.getElementById('card-number').value.replace(/\s/g, '');
    const expiry = document.getElementById('expiry').value;
    const cvv = document.getElementById('cvv').value;
    
    if (!cardNumber || cardNumber.length < 13) {
        showNotification('Número do cartão inválido', 'error');
        return false;
    }
    
    if (!expiry || expiry.length !== 5) {
        showNotification('Data de validade inválida', 'error');
        return false;
    }
    
    if (!cvv || cvv.length < 3) {
        showNotification('CVV inválido', 'error');
        return false;
    }
    
    return true;
}

function validateMobilePayment() {
    const mobileNumber = document.getElementById('mobile-number').value;
    if (!mobileNumber) {
        showNotification('Por favor, insira o número de telefone', 'error');
        return false;
    }
    
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{9,}$/;
    if (!phoneRegex.test(mobileNumber)) {
        showNotification('Número de telefone inválido', 'error');
        return false;
    }
    
    return true;
}

function validateTermsAgreement() {
    const termsCheckbox = document.getElementById('terms-agreement');
    if (!termsCheckbox.checked) {
        showNotification('Por favor, aceite os termos e condições', 'error');
        return false;
    }
    return true;
}

// Field Validation Helpers
function validateField(event) {
    const field = event.target;
    const value = field.value.trim();
    
    if (field.hasAttribute('required') && !value) {
        showFieldError(field, 'Este campo é obrigatório');
        return false;
    }
    
    // Specific validations
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showFieldError(field, 'Email inválido');
            return false;
        }
    }
    
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{9,}$/;
        if (!phoneRegex.test(value)) {
            showFieldError(field, 'Telefone inválido');
            return false;
        }
    }
    
    clearFieldError(field);
    return true;
}

function showFieldError(field, message) {
    clearFieldError(field);
    
    field.style.borderColor = '#e74c3c';
    
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.style.color = '#e74c3c';
    errorElement.style.fontSize = '0.85rem';
    errorElement.style.marginTop = '0.25rem';
    
    field.parentNode.appendChild(errorElement);
}

function clearFieldError(field) {
    if (typeof field === 'object' && field.target) {
        field = field.target;
    }
    
    field.style.borderColor = '';
    
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

// Payment Method Handling
function handlePaymentMethodChange(event) {
    const selectedMethod = event.target.value;
    const paymentDetails = document.getElementById('payment-details');
    const allForms = document.querySelectorAll('.payment-form');
    
    // Hide all payment forms
    allForms.forEach(form => {
        form.style.display = 'none';
    });
    
    // Show payment details section
    paymentDetails.style.display = 'block';
    
    // Show specific form based on payment method
    if (selectedMethod === 'card') {
        document.getElementById('card-form').style.display = 'block';
    } else if (['mpesa', 'emola', 'mkesh'].includes(selectedMethod)) {
        document.getElementById('mobile-form').style.display = 'block';
    } else if (selectedMethod === 'bank') {
        document.getElementById('bank-form').style.display = 'block';
    } else if (selectedMethod === 'paypal') {
        // PayPal would redirect to PayPal's site
        paymentDetails.style.display = 'none';
    }
}

// Input Formatting Functions
function formatCardNumber(event) {
    let value = event.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
    const formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    event.target.value = formattedValue;
}

function formatExpiryDate(event) {
    let value = event.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    event.target.value = value;
}

function formatCVV(event) {
    event.target.value = event.target.value.replace(/[^0-9]/g, '').substring(0, 4);
}

// Order Review Functions
function updateOrderReview() {
    updateDeliveryReview();
    updatePaymentReview();
    updateOrderSummaryReview();
}

function updateDeliveryReview() {
    const deliveryReview = document.getElementById('delivery-review');
    if (deliveryReview && customerData) {
        deliveryReview.innerHTML = `
            <p><strong>${customerData.firstName} ${customerData.lastName}</strong></p>
            <p>${customerData.address}</p>
            <p>${customerData.city}${customerData.postalCode ? ', ' + customerData.postalCode : ''}</p>
            <p>${customerData.phone}</p>
            <p>${customerData.email}</p>
            ${customerData.specialInstructions ? `<p><em>${customerData.specialInstructions}</em></p>` : ''}
        `;
    }
}

function updatePaymentReview() {
    const paymentReview = document.getElementById('payment-review');
    const selectedPayment = document.querySelector('input[name="payment-method"]:checked');
    
    if (paymentReview && selectedPayment) {
        const paymentLabel = selectedPayment.parentNode.querySelector('.payment-info h3').textContent;
        paymentReview.innerHTML = `<p><strong>${paymentLabel}</strong></p>`;
        
        // Add payment details if available
        const paymentDetails = getPaymentDetails(selectedPayment.value);
        if (paymentDetails) {
            paymentReview.innerHTML += `<p>${paymentDetails}</p>`;
        }
    }
}

function updateOrderSummaryReview() {
    const orderSummaryReview = document.getElementById('order-summary-review');
    if (orderSummaryReview) {
        orderSummaryReview.innerHTML = `
            <div class="review-order-item">
                <p><strong>Edição de Pezinhos de Bebê</strong></p>
                <p>Quantidade: 1</p>
                <p>Preço: 500 MT</p>
            </div>
            <div class="review-totals" style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid #e0e0e0;">
                <p>Subtotal: 500 MT</p>
                <p>Taxa de Processamento: 25 MT</p>
                <p><strong>Total: 525 MT</strong></p>
            </div>
        `;
    }
}

function getPaymentDetails(method) {
    switch (method) {
        case 'card':
            const cardNumber = document.getElementById('card-number')?.value;
            return cardNumber ? `**** **** **** ${cardNumber.slice(-4)}` : '';
        case 'mpesa':
        case 'emola':
        case 'mkesh':
            const mobileNumber = document.getElementById('mobile-number')?.value;
            return mobileNumber || '';
        case 'bank':
            return 'Transferência bancária';
        case 'paypal':
            return 'PayPal';
        default:
            return '';
    }
}

// Order Placement
function placeOrder() {
    if (!validateTermsAgreement()) {
        return;
    }
    
    // Show loading overlay
    showLoadingOverlay();
    
    // Simulate order processing
    setTimeout(() => {
        // Generate order number
        const orderNumber = generateOrderNumber();
        
        // Store order data
        const orderData = {
            orderNumber: orderNumber,
            customer: customerData,
            payment: paymentData,
            items: [
                {
                    name: 'Edição de Pezinhos de Bebê',
                    quantity: 1,
                    price: 500
                }
            ],
            total: 525,
            date: new Date().toISOString()
        };
        
        // Store in localStorage for success page
        localStorage.setItem('ksbold-order', JSON.stringify(orderData));
        
        // Redirect to success page
        window.location.href = 'success.html';
    }, 3000);
}

// Utility Functions
function generateOrderNumber() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `KSB${year}${month}${day}${random}`;
}

function generateBankReference() {
    const reference = 'KSB-' + new Date().getFullYear() + '-' + 
                     Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    const bankReferenceElement = document.getElementById('bank-reference');
    if (bankReferenceElement) {
        bankReferenceElement.textContent = reference;
    }
}

function showLoadingOverlay() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
        overlay.style.display = 'flex';
    }
}

function hideLoadingOverlay() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 2rem;
        right: 2rem;
        background: ${type === 'error' ? '#e74c3c' : '#4CAF50'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

function setupFormValidation() {
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        .field-error {
            animation: fadeIn 0.3s ease;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-5px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);
}

