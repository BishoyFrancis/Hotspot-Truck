const express = require('express');
const router = express.Router();
const Counter = require('../models/counterModel');

const generateOrderNumber = require('../utils/generateOrderNumberFunction');
// Function to get the next sequence value
// async function getNextSequenceValue(sequenceName) {
//     const sequenceDocument = await Counter.findOneAndUpdate(
//         { _id: sequenceName },
//         { $inc: { sequence_value: 1 } },
//         { new: true, upsert: true }
//     );
//     return sequenceDocument.sequence_value;
// }
// Route to generate a new order number
router.get('/generateOrderNumber', async (req, res) => {
try {
    const orderNumber = await generateOrderNumber();
    res.status(200).send({ orderNumber });
} catch (error) {
    console.error('Error generating order number:', error);
    return res.status(500).send({ error: 'Error generating order number' });
}
});

// Route to reset the counter
router.post('/resetCounter', async (req, res) => {
    try {
        const sequenceName = req.body.sequenceName || 'orderid';
        await Counter.findOneAndUpdate(
            { _id: sequenceName },
            { sequence_value: 0 },
            { upsert: true }
        );
        res.status(200).send({ message: 'Counter reset successfully' });
    } catch (error) {
        res.status(500).send({ error: 'Error resetting counter' });
    }
});

module.exports = router;