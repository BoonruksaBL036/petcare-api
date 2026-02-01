const express = require('express');
const router = express.Router();

const serviceController = require('../controllers/ServiceController');
const { verifyToken, isAdmin } = require('../middleware/authJwt.middleware');
const supabaseMiddleware = require('../middleware/supabase.middleware');
const multer = require('multer');
const storage = multer.memoryStorage();
const upload = multer({ storage });


router.get('/', serviceController.getAllServices);
router.get('/:id', serviceController.getServiceById);

// create service พร้อมอัปโหลดรูป (file field: file)
router.post('/', verifyToken, isAdmin, supabaseMiddleware, upload.single('file'), async (req, res, next) => {
	const { uploadToServiceCoverBucket } = require('../middleware/supabase.middleware');
	try {
		let imageUrl = undefined;
		if (req.file) {
			const { publicUrl } = await uploadToServiceCoverBucket(req.file, req.supabase);
			imageUrl = publicUrl;
		}
		req.body.imageUrl = imageUrl;
		return serviceController.createService(req, res, next);
	} catch (error) {
		return res.status(500).json({ message: error.message });
	}
});

// update service พร้อมอัปโหลดรูป (file field: file)
router.put('/:id', verifyToken, isAdmin, supabaseMiddleware, upload.single('file'), async (req, res, next) => {
	const { uploadToServiceCoverBucket } = require('../middleware/supabase.middleware');
	try {
		let imageUrl = undefined;
		if (req.file) {
			const { publicUrl } = await uploadToServiceCoverBucket(req.file, req.supabase);
			imageUrl = publicUrl;
		}
		if (imageUrl) req.body.imageUrl = imageUrl;
		return serviceController.updateService(req, res, next);
	} catch (error) {
		return res.status(500).json({ message: error.message });
	}
});

router.delete('/:id', verifyToken, isAdmin, serviceController.deleteService);

module.exports = router;