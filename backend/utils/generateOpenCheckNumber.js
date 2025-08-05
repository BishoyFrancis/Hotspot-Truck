const Counter = require('../models/counterModel');

async function getNextSequenceValue(sequenceName) {
    const sequenceDocument = await Counter.findOneAndUpdate(
        { _id: sequenceName },
        { $inc: { sequence_value: 1 } },
        { new: true, upsert: true }
    );
    return sequenceDocument.sequence_value;
}

async function generateOrderNumber() {
    try {
        // const prefix = 'ORD';
        // const date = new Date().toISOString().slice(2, 10).replace(/-/g, '');
        const sequenceNumber = await getNextSequenceValue('openchecknumber');
        // const orderNumber = `${prefix}-${date}-${sequenceNumber}`;
        // return orderNumber;
        return sequenceNumber;
    } catch (error) {
        console.error('Error generating order number:', error);
        throw new Error('Error generating order number');
    }
}

module.exports = generateOrderNumber;