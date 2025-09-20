const express = require('express');
const connectDB = require('./database');
require('dotenv').config();

const classRoutes = require('./routes/classRoutes');
const subjectRoutes = require('./routes/subjectRoutes');
const teacherRoutes = require('./routes/teacherRoutes');
const roomRoutes = require('./routes/roomRoutes');
const timeslotRoutes = require('./routes/timeslotRoutes');
const dayRoutes = require('./routes/dayRoutes');
const constraintRoutes = require('./routes/constraintRoutes');
const unavailabilityRoutes = require('./routes/unavailabilityRoutes');
const lectureRequirementRoutes = require('./routes/lectureRequirementRoutes');
const generateRoutes = require('./routes/generateRoutes');

const app = express();
app.use(express.json());

connectDB();

app.use('/api/classes', classRoutes);
app.use('/api/subjects', subjectRoutes);
app.use('/api/teachers', teacherRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/timeslots', timeslotRoutes);
app.use('/api/days', dayRoutes);
app.use('/api/constraints', constraintRoutes);
app.use('/api/unavailability', unavailabilityRoutes);
app.use('/api/lecture-requirements', lectureRequirementRoutes);
app.use('/api', generateRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
