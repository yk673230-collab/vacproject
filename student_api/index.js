import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const app = express();
const PORT = 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/studentdb';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const distPath = join(__dirname, '../dist');

console.log('Serving static files from:', distPath);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the dist folder (frontend build)
app.use(express.static(distPath));

// MongoDB connection setup
const studentSchema = new mongoose.Schema({
  studentName: { type: String, required: true, trim: true },
  usn: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  phone: { type: String, required: true, trim: true },
  branch: { type: String, required: true },
  semester: { type: String, required: true },
  gender: { type: String, required: true },
  dob: { type: String, required: true },
  address: { type: String, required: true },
}, { timestamps: true });

const Student = mongoose.model('Student', studentSchema);
let isDatabaseReady = false;

mongoose.connect(MONGODB_URI)
  .then(() => {
    isDatabaseReady = true;
    console.log('MongoDB connected successfully');
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error.message);
    console.log('Please make sure MongoDB is running or set MONGODB_URI');
  });

// API Routes
app.get('/api/health', (req, res) => {
  res.json({
    message: 'API is running',
    database: isDatabaseReady ? 'connected' : 'disconnected',
  });
});

// GET all students
app.get('/api/students', async (req, res) => {
  if (!isDatabaseReady) {
    return res.status(503).json({ error: 'Database is not connected yet' });
  }

  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch students' });
  }
});

// POST a new student
app.post('/api/students', async (req, res) => {
  if (!isDatabaseReady) {
    return res.status(503).json({ error: 'Database is not connected yet' });
  }

  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json(student);
  } catch (error) {
    res.status(400).json({ error: 'Failed to save student' });
  }
});

// PUT update a student
app.put('/api/students/:id', async (req, res) => {
  if (!isDatabaseReady) {
    return res.status(503).json({ error: 'Database is not connected yet' });
  }

  try {
    const updatedStudent = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedStudent) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json(updatedStudent);
  } catch (error) {
    res.status(400).json({ error: 'Failed to update student' });
  }
});

// DELETE a student
app.delete('/api/students/:id', async (req, res) => {
  if (!isDatabaseReady) {
    return res.status(503).json({ error: 'Database is not connected yet' });
  }

  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);
    if (!deletedStudent) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(400).json({ error: 'Failed to delete student' });
  }
});

// Serve index.html for all other routes (SPA routing) - must be last
app.use((req, res) => {
  res.sendFile(join(distPath, 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Frontend available at http://localhost:${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api`);
});