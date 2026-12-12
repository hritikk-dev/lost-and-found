import multer from "multer"; // form se data ko handle kne ke liye use hota h

// Store uploaded image temporarily in memory
const storage = multer.memoryStorage();

// Create multer upload middleware
const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {

        if (file.mimetype.startsWith("image/")) {
            cb(null, true);
        } else {
            cb(new Error("Only image files are allowed!"), false);
        }

    }
});

export default upload;