const mongoose = require("mongoose");

const accountSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId
    },
   accountId: {
        type: mongoose.Schema.Types.ObjectId
    },
    accountName: {
        type: String,
        required: true
    },
    accountNumber: {
        type: String,
        required: true
    },
    pin: {
        type: String,
        required: true
    },
    accountType:{
        type: String,
        enum: ['savings', 'current'],
        default: 'savings'
    },
    balance: {
        type: Number,
        default: 12000
    },
    isBlocked: {
        type: Boolean,
        default: false
    },
    transferAttempts: {
        type: Number,
        default: 0  
    },
    lockUntil: {
        type: Date
    }
}, {timestamps: true});

const account = mongoose.model('accounts', accountSchema);

module.exports= account;