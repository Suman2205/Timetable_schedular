// backend/models/Unavailability.js
const mongoose = require('mongoose');
const { Schema } = mongoose;

const UnavailabilitySchema = new Schema({
  teacher: { type: Schema.Types.ObjectId, ref: 'Teacher', required: true },
  day:     { type: String, enum: ['Monday','Tuesday','Wednesday','Thursday','Friday'], required: true },
  slot:    { type: String, required: true }
});

UnavailabilitySchema.index({ teacher: 1, day: 1, slot: 1 }, { unique: true });

UnavailabilitySchema.set('toObject', {
  transform(doc, ret) {
    return {
      teacher: ret.teacher.name,
      day:     ret.day,
      slot:    ret.slot
    };
  }
});

module.exports = mongoose.model('Unavailability', UnavailabilitySchema);
