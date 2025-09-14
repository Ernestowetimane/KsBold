// ===== SUCCESS PAGE JAVASCRIPT =====

// Global Variables
let currentLanguage = 'pt';
let orderData = {};

// Language Translations
const translations = {
    pt: {
        'Order Confirmed!': 'Pedido Confirmado!',
        'Thank you! Your order has been received and is being processed.': 'Obrigado! Seu pedido foi recebido e está sendo processado.',
        'Order Details': 'Detalhes do Pedido',
        'Order Number:': 'Número do Pedido:',
        'Order Date:': 'Data do Pedido:',
        'Total Paid:': 'Total Pago:',
        'Payment Method:': 'Método de Pagamento:',
        'Status:': 'Status:',
        'Confirmed': 'Confirmado',
        'What happens next?': 'O que acontece agora?',
        'Order Received': 'Pedido Recebido',
        'Your order has been confirmed and registered in our system.': 'Seu pedido foi confirmado e registrado em nosso sistema.',
        'Production Started': 'Produção Iniciada',
        'Our team will start working on your project within 24 hours.': 'Nossa equipe começará a trabalhar no seu projeto em até 24 horas.',
        'Review and Approval': 'Revisão e Aprovação',
        'We\'ll send a preview for your approval before finalization.': 'Enviaremos uma prévia para sua aprovação antes da finalização.',
        'Delivery': 'Entrega',
        'Your finished product will be delivered as agreed.': 'Seu produto finalizado será entregue conforme acordado.',
        'Contact Information': 'Informações de Contato',
        'You will receive updates via email and WhatsApp. If you have any questions, contact us:': 'Você receberá atualizações por email e WhatsApp. Se tiver alguma dúvida, entre em contato conosco:',
        'WhatsApp Support': 'WhatsApp Suporte',
        'Track Order': 'Rastrear Pedido',
        'Back to Home': 'Voltar ao Início',
        'Continue Shopping': 'Continuar Comprando',
        'Share your experience': 'Compartilhe sua experiência',
        'Email Confirmation': 'Confirmação por Email',
        'A confirmation email has been sent to:': 'Um email de confirmação foi enviado para:',
        'Please check your inbox and spam folder.': 'Verifique sua caixa de entrada e spam.',
        'Got it': 'Entendi'
    },
    en: {
        'Order Confirmed!': 'Order Confirmed!',
        'Thank you! Your order has been received and is being processed.': 'Thank you! Your order has been received and is being processed.',
        'Order Details': 'Order Details',
        'Order Number:': 'Order Number:',
        'Order Date:': 'Order Date:',
        'Total Paid:': 'Total Paid:',
        'Payment Method:': 'Payment Method:',
        'Status:': 'Status:',
        'Confirmed': 'Confirmed',
        'What happens next?': 'What happens next?',
        'Order Received': 'Order Received',
        'Your order has been confirmed and registered in our system.': 'Your order has been confirmed and registered in our system.',
        'Production Started': 'Production Started',
        'Our team will start working on your project within 24 hours.': 'Our team will start working on your project within 24 hours.',
        'Review and Approval': 'Review and Approval',
        'We\'ll send a preview for your approval before finalization.': 'We\'ll send a preview for your approval before finalization.',
        'Delivery': 'Delivery',
        'Your finished product will be delivered as agreed.': 'Your finished product will be delivered as agreed.',
        'Contact Information': 'Contact Information',
        'You will receive updates via email and WhatsApp. If you have any questions, contact us:': 'You will receive updates via email and WhatsApp. If you have any questions, contact us:',
        'WhatsApp Support': 'WhatsApp Support',
        'Track Order': 'Track Order',
        'Back to Home': 'Back to Home',
        'Continue Shopping': 'Continue Shopping',
        'Share your experience': 'Share your experience',
        'Email Confirmation': 'Email Confirmation',
        'A confirmation email has been sent to:': 'A confirmation email has been sent to:',
        'Please check your inbox and spam folder.': 'Please check your inbox and spam folder.',
        'Got it': 'Got it'
    }
};

// Payment Method Names
const paymentMethodNames = {
    pt: {
        'mpesa': 'M-Pesa',
        'emola': 'E-Mola',
        'mkesh': 'Mkesh',
        'paypal': 'PayPal',
        'bank': 'Transferência Bancária',
        'card': 'Cartão de Crédito/Débito'
    },
    en: {
        'mpesa': 'M-Pesa',
        'emola': 'E-Mola',
        'mkesh': 'Mkesh',
        'paypal': 'PayPal',
        'bank': 'Bank Transfer',
        'card': 'Credit/Debit Card'
    }
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeSuccessPage();
    setupEventListeners();
    startConfettiAnimation();
    showEmailConfirmationModal();
});

// Initialize Success Page
function initializeSuccessPage() {
    // Set initial language
    const savedLanguage = localStorage.getItem('ksbold-language') || 'pt';
    setLanguage(savedLanguage);
    
    // Load order data
    loadOrderData();
    
    // Update order details
    updateOrderDetails();
    
    // Setup animations
    setupAnimations();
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
            element.textContent = text;
        }
    });
    
    // Update payment method name if order data exists
    if (orderData.payment) {
        updatePaymentMethodDisplay();
    }
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
}

// Order Data Functions
function loadOrderData() {
    // Try to load from localStorage first
    const storedOrder = localStorage.getItem('ksbold-order');
    if (storedOrder) {
        orderData = JSON.parse(storedOrder);
    } else {
        // Fallback to demo data
        orderData = {
            orderNumber: 'KSB2024002',
            date: new Date().toISOString(),
            total: 525,
            payment: {
                method: 'mpesa'
            },
            customer: {
                email: 'cliente@email.com'
            }
        };
    }
}

function updateOrderDetails() {
    // Update order number
    const orderNumberElement = document.getElementById('order-number');
    if (orderNumberElement && orderData.orderNumber) {
        orderNumberElement.textContent = orderData.orderNumber;
    }
    
    // Update order date
    const orderDateElement = document.getElementById('order-date');
    if (orderDateElement && orderData.date) {
        const date = new Date(orderData.date);
        const formattedDate = currentLanguage === 'pt' 
            ? date.toLocaleDateString('pt-PT', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })
            : date.toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              });
        orderDateElement.textContent = formattedDate;
    }
    
    // Update total paid
    const totalPaidElement = document.getElementById('total-paid');
    if (totalPaidElement && orderData.total) {
        totalPaidElement.textContent = `${orderData.total} MT`;
    }
    
    // Update payment method
    updatePaymentMethodDisplay();
    
    // Update confirmation email
    const confirmationEmailElement = document.getElementById('confirmation-email');
    if (confirmationEmailElement && orderData.customer && orderData.customer.email) {
        confirmationEmailElement.textContent = orderData.customer.email;
    }
    
    // Update WhatsApp link with order number
    updateWhatsAppLink();
}

function updatePaymentMethodDisplay() {
    const paymentMethodElement = document.getElementById('payment-method');
    if (paymentMethodElement && orderData.payment && orderData.payment.method) {
        const methodName = paymentMethodNames[currentLanguage][orderData.payment.method] || orderData.payment.method;
        paymentMethodElement.textContent = methodName;
    }
}

function updateWhatsAppLink() {
    const whatsappBtn = document.querySelector('.whatsapp-btn');
    if (whatsappBtn && orderData.orderNumber) {
        const message = currentLanguage === 'pt' 
            ? `Olá! Acabei de fazer um pedido (${orderData.orderNumber}) e gostaria de mais informações.`
            : `Hello! I just placed an order (${orderData.orderNumber}) and would like more information.`;
        
        whatsappBtn.href = `https://wa.me/+258123456789?text=${encodeURIComponent(message)}`;
    }
}

// Animation Functions
function setupAnimations() {
    // Animate timeline steps with delay
    const timelineSteps = document.querySelectorAll('.timeline-step');
    timelineSteps.forEach((step, index) => {
        setTimeout(() => {
            step.style.opacity = '0';
            step.style.transform = 'translateX(-20px)';
            step.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                step.style.opacity = '1';
                step.style.transform = 'translateX(0)';
            }, 100);
        }, index * 200);
    });
    
    // Animate action buttons
    const actionButtons = document.querySelectorAll('.action-buttons .btn');
    actionButtons.forEach((btn, index) => {
        setTimeout(() => {
            btn.style.opacity = '0';
            btn.style.transform = 'translateY(20px)';
            btn.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                btn.style.opacity = '1';
                btn.style.transform = 'translateY(0)';
            }, 100);
        }, 1000 + (index * 100));
    });
}

function startConfettiAnimation() {
    const confettiContainer = document.getElementById('confetti-container');
    if (!confettiContainer) return;
    
    // Create confetti pieces
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            createConfettiPiece(confettiContainer);
        }, i * 100);
    }
    
    // Stop confetti after 5 seconds
    setTimeout(() => {
        confettiContainer.innerHTML = '';
    }, 5000);
}

function createConfettiPiece(container) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    
    // Random position and color
    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.backgroundColor = getRandomColor();
    confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
    confetti.style.animationDelay = Math.random() * 2 + 's';
    
    container.appendChild(confetti);
    
    // Remove after animation
    setTimeout(() => {
        if (confetti.parentNode) {
            confetti.parentNode.removeChild(confetti);
        }
    }, 5000);
}

function getRandomColor() {
    const colors = ['#667eea', '#764ba2', '#4CAF50', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Modal Functions
function showEmailConfirmationModal() {
    // Show modal after 2 seconds
    setTimeout(() => {
        const modal = document.getElementById('email-modal');
        if (modal) {
            modal.style.display = 'flex';
            
            // Auto-close after 5 seconds
            setTimeout(() => {
                closeEmailModal();
            }, 5000);
        }
    }, 2000);
}

function closeEmailModal() {
    const modal = document.getElementById('email-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Social Sharing Functions
function shareOnFacebook() {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(currentLanguage === 'pt' 
        ? 'Acabei de fazer um pedido na KSBold! Mal posso esperar para ver o resultado!'
        : 'Just placed an order with KSBold! Can\'t wait to see the result!');
    
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`, '_blank', 'width=600,height=400');
}

function shareOnInstagram() {
    // Instagram doesn't have direct sharing API, so we copy text to clipboard
    const text = currentLanguage === 'pt' 
        ? 'Acabei de fazer um pedido na KSBold! 🎨✨ #KSBold #Arte #Personalizado'
        : 'Just placed an order with KSBold! 🎨✨ #KSBold #Art #Custom';
    
    copyToClipboard(text);
    showNotification(currentLanguage === 'pt' 
        ? 'Texto copiado! Cole no Instagram.' 
        : 'Text copied! Paste on Instagram.', 'success');
}

function shareOnWhatsApp() {
    const text = encodeURIComponent(currentLanguage === 'pt' 
        ? `Acabei de fazer um pedido na KSBold! Pedido: ${orderData.orderNumber}. Confira: ${window.location.href}`
        : `Just placed an order with KSBold! Order: ${orderData.orderNumber}. Check it out: ${window.location.href}`);
    
    window.open(`https://wa.me/?text=${text}`, '_blank');
}

// Utility Functions
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text);
    } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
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
        max-width: 300px;
    `;
    notification.textContent = message;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Add CSS for animations
function addAnimationStyles() {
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
        .timeline-step {
            opacity: 1;
            transform: translateX(0);
        }
        .action-buttons .btn {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
}

// Initialize animation styles
addAnimationStyles();

// Clean up localStorage after successful display
setTimeout(() => {
    localStorage.removeItem('ksbold-order');
}, 10000); // Remove after 10 seconds

