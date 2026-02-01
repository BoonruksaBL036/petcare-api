const { createClient } = require('@supabase/supabase-js');


const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

function supabaseMiddleware(req, res, next) {
  req.supabase = supabase;
  next();
}

module.exports = supabaseMiddleware;

async function uploadToServiceCoverBucket(file, supabase) {
  if (!file) {
    throw new Error('No file uploaded');
  }
  const fileExt = file.originalname.split('.').pop();
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${fileExt}`;
  const { data, error } = await supabase.storage
    .from('service-cover')
    .upload(fileName, file.buffer, {
      contentType: file.mimetype,
      upsert: false
    });
  if (error) {
    throw new Error(error.message);
  }
  const publicUrl = supabase.storage.from('service-cover').getPublicUrl(fileName).data.publicUrl;
  return { fileName, publicUrl };
}

module.exports.uploadToServiceCoverBucket = uploadToServiceCoverBucket;