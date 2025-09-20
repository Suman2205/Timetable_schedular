// backend/models/Day.js
const mongoose = require('mongoose');
const { Schema } = mongoose;

const DaySchema = new Schema({
  name: { type: String, enum: ['Monday','Tuesday','Wednesday','Thursday','Friday'], unique: true, index: true }
});

DaySchema.set('toObject', {
  transform(doc, ret) {
    return ret.name;
  }
});

module.exports = mongoose.model('Day', DaySchema);
