import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    itemType: {
        type: String,
        enum: ['Lost', 'Found'],
        required: true
    },

    description: {
        type: String,
        required: true
    },

    category: {
        type: String,
        enum: [
            'Electronics',
            'Wallet',
            'Books',
            'ID Card',
            'Clothing',
            'Bags',
            'Accessories',
            'Other'
        ],
        required: true
    },

    image: {
        url: {
            type: String
        },
        public_id: {
            type: String
        }
    },

    location: {
        type: String,
        required: true
    },

    date: {
        type: Date,
        required: true
    },

    additionalDetails: {
        type: String
    },

    contact: {
        type: String,
        required: true
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    
    status: {
        type: String,
        enum: ['Pending', 'Complete'],
        default: 'Pending'
    }

}, { timestamps: true });

const Item = mongoose.model('item', itemSchema);

export default Item;
