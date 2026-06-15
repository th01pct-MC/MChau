/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import multer from 'multer';
import { fileURLToPath } from 'url';

// Define __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Import types and data
import { UserRole, VisibilityType, ResourceTypeKey } from './src/types.js';
import { GRADES, TOPICS, LESSONS, INITIAL_RESOURCES, RESOURCE_TYPES } from './src/curriculum.js';

const app = express();
const PORT = 3000;

app.use(express.json());

// Paths for flat file database
const DB_FILE = path.join(process.cwd(), 'database.json');
const LOGS_FILE = path.join(process.cwd(), 'activity_logs.json');
const COLLECTIONS_FILE = path.join(process.cwd(), 'collections.json');
const UPLOADS_DIR = path.join(process.cwd(), 'uploads');

// Ensure directories exist
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Database initializers
function getResources() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(INITIAL_RESOURCES, null, 2), 'utf-8');
    return INITIAL_RESOURCES;
  }
  try {
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading database.json, rebuilding:", err);
    return INITIAL_RESOURCES;
  }
}

function saveResources(resources: any[]) {
  fs.writeFileSync(DB_FILE, JSON.stringify(resources, null, 2), 'utf-8');
}

function getLogs() {
  if (!fs.existsSync(LOGS_FILE)) {
    const initialLogs = [
      {
        id: "log-1",
        userId: "user-admin",
        userEmail: "th01pct@gmail.com",
        userFullName: "GV. Hà Thị Minh Châu",
        action: "Hệ thống được khởi tạo thành công",
        createdAt: "2026-06-15T02:00:00Z"
      }
    ];
    fs.writeFileSync(LOGS_FILE, JSON.stringify(initialLogs, null, 2), 'utf-8');
    return initialLogs;
  }
  try {
    const data = fs.readFileSync(LOGS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

function saveLogs(logs: any[]) {
  fs.writeFileSync(LOGS_FILE, JSON.stringify(logs, null, 2), 'utf-8');
}

function getCollections() {
  if (!fs.existsSync(COLLECTIONS_FILE)) {
    const initialCollections = [
      {
        id: "col-1",
        name: "Học liệu trọng tâm chuẩn bị thi Giữa kỳ I",
        description: "Bộ đề ôn luyện và sơ đồ tư duy ôn tập tổng hợp cho học sinh khối 10.",
        createdBy: "GV. Hà Thị Minh Châu",
        createdByEmail: "th01pct@gmail.com",
        resourceIds: ["res-2", "res-3"],
        createdAt: "2026-06-15T03:00:00Z"
      }
    ];
    fs.writeFileSync(COLLECTIONS_FILE, JSON.stringify(initialCollections, null, 2), 'utf-8');
    return initialCollections;
  }
  try {
    const data = fs.readFileSync(COLLECTIONS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

function saveCollections(collections: any[]) {
  fs.writeFileSync(COLLECTIONS_FILE, JSON.stringify(collections, null, 2), 'utf-8');
}

// Multer Upload storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (req, file, cb) => {
    // Generate safe filename with timestamp
    const safeName = file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, '_');
    cb(null, `${Date.now()}_${safeName}`);
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB file size limit
  },
  fileFilter: (req, file, cb) => {
    // Block executable files
    const forbiddenExts = /\.(exe|bat|cmd|sh|msi|vbs|com)$/i;
    if (forbiddenExts.test(file.originalname)) {
      return cb(new Error('Định dạng tệp tin không được phép tải lên hệ thống để đảm bảo bảo mật!'));
    }
    cb(null, true);
  }
});

// Seed data init
getResources();
getLogs();
getCollections();

// ---------------- API ENDPOINTS ----------------

// 1. Get Curriculum metadata
app.get('/api/curriculum', (req, res) => {
  res.json({
    grades: GRADES,
    topics: TOPICS,
    lessons: LESSONS,
    resourceTypes: RESOURCE_TYPES
  });
});

// 2. Get resources with optionally filtered list
app.get('/api/resources', (req, res) => {
  const resources = getResources();
  res.json(resources);
});

// 3. Create or Update Resource metadata
app.post('/api/resources/meta', (req, res) => {
  const { id, title, description, gradeId, topicId, lessonId, resourceTypeKey, fileName, fileUrl, fileType, fileSize, schoolYear, visibility, uploadedBy, uploadedByEmail, tags } = req.body;
  const resources = getResources();

  if (id) {
    const idx = resources.findIndex(r => r.id === id);
    if (idx !== -1) {
      resources[idx] = {
        ...resources[idx],
        title,
        description,
        gradeId,
        topicId,
        lessonId,
        resourceTypeKey,
        schoolYear,
        visibility,
        tags: Array.isArray(tags) ? tags : [tags],
        updatedAt: new Date().toISOString()
      };
      saveResources(resources);
      return res.json({ success: true, resource: resources[idx] });
    }
  }

  // Create new resource without actual uploaded file (e.g. YouTube/external url)
  const newRes = {
    id: `res-${Date.now()}`,
    title,
    description,
    gradeId,
    topicId,
    lessonId,
    resourceTypeKey,
    fileName: fileName || "Liên kết trực tuyến",
    fileUrl: fileUrl || "https://youtube.com",
    fileType: fileType || "text/html",
    fileSize: fileSize || 0,
    thumbnailUrl: req.body.thumbnailUrl || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&q=80",
    tags: Array.isArray(tags) ? tags : [tags],
    schoolYear: schoolYear || "2025-2026",
    visibility: visibility || VisibilityType.PUBLIC,
    uploadedBy: uploadedBy || "GV. Phòng Tin Học",
    uploadedByEmail: uploadedByEmail || "cth01pct@gmail.com",
    viewCount: 0,
    downloadCount: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  resources.push(newRes);
  saveResources(resources);
  res.json({ success: true, resource: newRes });
});

// 4. File Upload endpoint
app.post('/api/resources/upload', upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "Không tìm thấy tệp tin tải lên!" });
    }

    const {
      title,
      description,
      gradeId,
      topicId,
      lessonId,
      resourceTypeKey,
      schoolYear,
      visibility,
      uploadedBy,
      uploadedByEmail,
      tags
    } = req.body;

    const parsedTags = typeof tags === 'string' ? JSON.parse(tags) : (Array.isArray(tags) ? tags : []);

    // Set thumbnail according to type
    let thumb = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&q=80";
    if (resourceTypeKey === ResourceTypeKey.POWERPOINT) thumb = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&q=80";
    else if (resourceTypeKey === ResourceTypeKey.WORKSHEET) thumb = "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80";
    else if (resourceTypeKey === ResourceTypeKey.TEST) thumb = "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80";
    else if (resourceTypeKey === ResourceTypeKey.VIDEO) thumb = "https://images.unsplash.com/photo-1548345680-f5475ea5df84?w=400&q=80";
    else if (resourceTypeKey === ResourceTypeKey.IMAGE) thumb = "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&q=80";
    else if (resourceTypeKey === ResourceTypeKey.PRACTICE) thumb = "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&q=80";
    else if (resourceTypeKey === ResourceTypeKey.MINDMAP) thumb = "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=400&q=80";

    const resources = getResources();
    const newResource = {
      id: `res-${Date.now()}`,
      title: title || req.file.originalname,
      description: description || "",
      gradeId: gradeId || "10",
      topicId: topicId || "t10-1",
      lessonId: lessonId || "l10-1",
      resourceTypeKey: (resourceTypeKey as ResourceTypeKey) || ResourceTypeKey.WORKSHEET,
      fileName: req.file.originalname,
      fileUrl: `/api/download/${req.file.filename}`,
      fileType: req.file.mimetype,
      fileSize: req.file.size,
      thumbnailUrl: thumb,
      tags: parsedTags,
      schoolYear: schoolYear || "2025-2026",
      visibility: (visibility as VisibilityType) || VisibilityType.PUBLIC,
      uploadedBy: uploadedBy || "GV. Hà Thị Minh Châu",
      uploadedByEmail: uploadedByEmail || "chau.ha@thpt.edu.vn",
      viewCount: 0,
      downloadCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    resources.push(newResource);
    saveResources(resources);

    // Save Log
    const logs = getLogs();
    logs.unshift({
      id: `log-${Date.now()}`,
      userId: uploadedByEmail,
      userEmail: uploadedByEmail,
      userFullName: uploadedBy,
      action: `Đã tải lên học liệu mới: ${newResource.title}`,
      resourceId: newResource.id,
      resourceTitle: newResource.title,
      createdAt: new Date().toISOString()
    });
    saveLogs(logs);

    res.json({ success: true, resource: newResource });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 5. File Download handler
app.get('/api/download/:filename', (req, res) => {
  const { filename } = req.params;
  const filePath = path.join(UPLOADS_DIR, filename);

  // If file exists, serve it
  if (fs.existsSync(filePath)) {
    return res.download(filePath);
  }

  // Fallback for seed resources: generate mock content so they download successfully
  let content = `Day la noi dung hoc lieu mau tin hoc. Ma file: ${filename}\nTài liệu này được tạo tự động để hỗ trợ học tập trực quan tại website Thư viện học liệu Tin học.`;
  res.setHeader('Content-disposition', `attachment; filename=${filename}`);
  res.setHeader('Content-type', 'application/octet-stream');
  res.send(Buffer.from(content, 'utf-8'));
});

// 6. Delete Resource
app.delete('/api/resources/:id', (req, res) => {
  const { id } = req.params;
  const email = req.headers['x-user-email'] as string || "anonymous";
  const name = req.headers['x-user-name'] as string || "anonymous";
  const resources = getResources();

  const idx = resources.findIndex(r => r.id === id);
  if (idx !== -1) {
    const resTitle = resources[idx].title;
    
    // Check file in local disk
    const fileUrl = resources[idx].fileUrl;
    if (fileUrl.startsWith('/api/download/')) {
      const filename = fileUrl.replace('/api/download/', '');
      const filePath = path.join(UPLOADS_DIR, filename);
      if (fs.existsSync(filePath)) {
        try {
          fs.unlinkSync(filePath);
        } catch (e) {
          console.error("Error removing file:", e);
        }
      }
    }

    resources.splice(idx, 1);
    saveResources(resources);

    // Save Log
    const logs = getLogs();
    logs.unshift({
      id: `log-${Date.now()}`,
      userId: email,
      userEmail: email,
      userFullName: name,
      action: `Đã xóa học liệu: ${resTitle}`,
      createdAt: new Date().toISOString()
    });
    saveLogs(logs);

    return res.json({ success: true });
  }
  res.status(404).json({ error: "Không tìm thấy học liệu!" });
});

// 7. Increment View Count
app.post('/api/resources/:id/view', (req, res) => {
  const { id } = req.params;
  const resources = getResources();
  const idx = resources.findIndex(r => r.id === id);
  if (idx !== -1) {
    resources[idx].viewCount += 1;
    saveResources(resources);
    return res.json({ success: true, viewCount: resources[idx].viewCount });
  }
  res.status(404).json({ error: "Resource not found" });
});

// 8. Increment Download Count
app.post('/api/resources/:id/download', (req, res) => {
  const { id } = req.params;
  const email = req.headers['x-user-email'] as string || "guest";
  const name = req.headers['x-user-name'] as string || "Guest";
  const resources = getResources();
  const idx = resources.findIndex(r => r.id === id);

  if (idx !== -1) {
    resources[idx].downloadCount += 1;
    saveResources(resources);

    // Save Log
    const logs = getLogs();
    logs.unshift({
      id: `log-${Date.now()}`,
      userId: email,
      userEmail: email,
      userFullName: name,
      action: `Đã tải xuống học liệu: ${resources[idx].title}`,
      resourceId: id,
      resourceTitle: resources[idx].title,
      createdAt: new Date().toISOString()
    });
    saveLogs(logs);

    return res.json({ success: true, downloadCount: resources[idx].downloadCount });
  }
  res.status(404).json({ error: "Resource not found" });
});

// 9. Logs endpoint
app.get('/api/logs', (req, res) => {
  res.json(getLogs());
});

// 10. Collections endpoints
app.get('/api/collections', (req, res) => {
  res.json(getCollections());
});

app.post('/api/collections', (req, res) => {
  const { name, description, createdBy, createdByEmail, resourceIds } = req.body;
  const collections = getCollections();

  const newCol = {
    id: `col-${Date.now()}`,
    name,
    description: description || "",
    createdBy: createdBy || "GV. Hà Thị Minh Châu",
    createdByEmail: createdByEmail || "th01pct@gmail.com",
    resourceIds: Array.isArray(resourceIds) ? resourceIds : [],
    createdAt: new Date().toISOString()
  };

  collections.unshift(newCol);
  saveCollections(collections);

  // Log action
  const logs = getLogs();
  logs.unshift({
    id: `log-${Date.now()}`,
    userId: createdByEmail,
    userEmail: createdByEmail,
    userFullName: createdBy,
    action: `Đã tạo bộ sưu tập mới: ${name}`,
    createdAt: new Date().toISOString()
  });
  saveLogs(logs);

  res.json({ success: true, collection: newCol });
});

app.delete('/api/collections/:id', (req, res) => {
  const { id } = req.params;
  const email = req.headers['x-user-email'] as string || "anonymous";
  const name = req.headers['x-user-name'] as string || "anonymous";
  const collections = getCollections();

  const idx = collections.findIndex(c => c.id === id);
  if (idx !== -1) {
    const colName = collections[idx].name;
    collections.splice(idx, 1);
    saveCollections(collections);

    const logs = getLogs();
    logs.unshift({
      id: `log-${Date.now()}`,
      userId: email,
      userEmail: email,
      userFullName: name,
      action: `Đã xóa bộ sưu tập: ${colName}`,
      createdAt: new Date().toISOString()
    });
    saveLogs(logs);

    return res.json({ success: true });
  }
  res.status(404).json({ error: "Không tìm thấy bộ sưu tập" });
});

// Auth Login endpoint
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (email === 'th01pct@gmail.com' && password === '123') {
    return res.json({
      fullName: 'GV. Hà Thị Minh Châu',
      email: 'th01pct@gmail.com',
      role: UserRole.ADMIN,
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&q=80',
      createdAt: '2026-06-01T00:00:00Z'
    });
  }

  if (email === 'dung.nt@thpt.edu.vn' && password === '123') {
    return res.json({
      fullName: 'GV. Nguyễn Tấn Dũng',
      email: 'dung.nt@thpt.edu.vn',
      role: UserRole.TEACHER,
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&q=80',
      createdAt: '2026-06-02T00:00:00Z'
    });
  }

  if (email === 'hocsinh@thpt.edu.vn' || email === 'student@thpt.edu.vn') {
    return res.json({
      fullName: 'Học sinh Tin học',
      email: 'hocsinh@thpt.edu.vn',
      role: UserRole.STUDENT,
      avatar: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=150&q=80',
      createdAt: '2026-06-01T00:00:00Z'
    });
  }

  // Simple registration wrapper
  if (password === '123' && email && email.includes('@')) {
    const rawName = email.split('@')[0];
    const cleanName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
    const role = email.match(/(admin|gv|gv\.|\.gv)/gi) ? UserRole.TEACHER : UserRole.STUDENT;
    
    return res.json({
      fullName: role === UserRole.TEACHER ? `GV. ${cleanName}` : `Học sinh ${cleanName}`,
      email: email,
      role: role,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&q=80',
      createdAt: new Date().toISOString()
    });
  }

  return res.status(401).json({ error: "Email hoặc mật khẩu không chính xác!" });
});


// ---------------- VITE MIDDLEWARE SETUP ----------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express custom server running on http://localhost:${PORT}`);
  });
}

startServer();
