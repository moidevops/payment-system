// Payment processing module
const rates = require('../config/rates.json');

function processPayment(amount, currency) {
    const commissionRate = rates[currency] || 0.02;
    const commissionAmount = amount * commissionRate;
    const total = amount + commissionAmount;
    return {
        amount: amount,
        commission: commissionAmount,
        total: total,
        currency: currency
    };
}

module.exports = { processPayment };

