const Tesseract = require('tesseract.js');
const path = require('path');

/**
 * Extract text from image using Tesseract OCR
 */
const extractTextFromImage = async (imagePath) => {
  try {
    console.log('🔍 Starting OCR on image:', imagePath);
    
    const { data: { text } } = await Tesseract.recognize(
      imagePath,
      'eng',
      {
        logger: info => console.log('OCR Progress:', info.status, info.progress)
      }
    );

    console.log('✅ OCR completed successfully');
    return text.trim();
  } catch (error) {
    console.error('❌ OCR Error:', error.message);
    throw new Error('Failed to extract text from image');
  }
};

module.exports = { extractTextFromImage };
