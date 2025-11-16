const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// File upload configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed'));
    }
  },
});

// Mock LLM service (replace with actual OpenAI/Anthropic integration)
const mockLLMResponse = async (message, courseId) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  return {
    message: `This is a mock response to: "${message}". In production, this would be powered by an LLM that has access to your course materials.`,
    courseContent: null,
    pdfUrl: null,
    videoUrl: null,
    videoTimestamps: null,
  };
};

// Routes
app.post('/api/chat', async (req, res) => {
  try {
    const { message, courseId } = req.body;

    if (!message || !courseId) {
      return res.status(400).json({ error: 'Message and courseId are required' });
    }

    const response = await mockLLMResponse(message, courseId);
    res.json(response);
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Failed to process message' });
  }
});

app.post('/api/materials/upload', upload.single('file'), async (req, res) => {
  try {
    const { courseId } = req.body;
    const file = req.file;

    if (!file || !courseId) {
      return res.status(400).json({ error: 'File and courseId are required' });
    }

    // In production, process the PDF and extract content
    res.json({
      success: true,
      materialId: `material-${Date.now()}`,
      filename: file.filename,
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Failed to upload material' });
  }
});

app.post('/api/courses/generate-content', upload.array('materials'), async (req, res) => {
  try {
    const { courseId } = req.body;
    const files = req.files;

    if (!courseId || !files || files.length === 0) {
      return res.status(400).json({ error: 'CourseId and materials are required' });
    }

    // Mock generated content structure
    const generatedContent = [
      {
        id: 'unit1',
        title: 'Unit 1 - Introduction',
        children: ['Overview', 'Key Concepts', 'Learning Objectives'],
      },
      {
        id: 'unit2',
        title: 'Unit 2 - Core Topics',
        children: ['Topic A', 'Topic B', 'Topic C'],
      },
    ];

    res.json(generatedContent);
  } catch (error) {
    console.error('Content generation error:', error);
    res.status(500).json({ error: 'Failed to generate content' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
