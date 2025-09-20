// backend/models/Room.js
const mongoose = require('mongoose');
const { Schema } = mongoose;

const RoomSchema = new Schema({
  name:             { type: String, required: true, unique: true, index: true },
  type:             { type: String, enum: ['lecture','lab'], required: true },
  capacity:         { type: Number, required: true },
  equipment:        [{ type: String }],
  maintenanceSlots: [{ day: String, slot: String }]
});

RoomSchema.set('toObject', {
  virtuals: true,
  transform(doc, ret) {
    return {
      name:              ret.name,
      type:              ret.type,
      capacity:          ret.capacity,
      equipment:         ret.equipment,
      maintenance_slots: ret.maintenanceSlots
    };
  }
});

module.exports = mongoose.model('Room', RoomSchema);
