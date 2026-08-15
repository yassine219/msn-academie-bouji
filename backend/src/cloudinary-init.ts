import 'dotenv/config';
import { v2 as cloudinary } from 'cloudinary';

// This file exists purely to guarantee that Cloudinary is configured
// BEFORE any NestJS controllers or decorators are evaluated.
// Node.js module evaluation order guarantees this runs first if imported first.

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});
