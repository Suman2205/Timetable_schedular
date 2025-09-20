// backend/models/TimeSlot.js
const mongoose = require('mongoose');
const { Schema } = mongoose;

const TimeSlotSchema = new Schema({
  label:   { type: String, required: true, unique: true, index: true },
  isBreak: { type: Boolean, default: false }
});

TimeSlotSchema.set('toObject', {
  transform(doc, ret) {
    return ret.label;
  }
});

module.exports = mongoose.model('TimeSlot', TimeSlotSchema);
