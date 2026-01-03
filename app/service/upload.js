'use strict';

const Service = require('egg').Service;
const OSS = require('ali-oss');
const dotenv = require('dotenv');
dotenv.config();
const client = new OSS({
  region: 'oss-cn-beijing',
  accessKeyId: 'LTAI5tSPCot4nrZhSKfkwANh',
  accessKeySecret: process.env.ACCESSKEYSECRET,
  bucket: 'icewordgroup',
  secure: true,
});

class UploadService extends Service {
  constructor(ctx) {
    super(ctx);
  }

  async upload(request) {
    const file = request.files[0];

    const result = await client.put(
      `${file.filename}-${Date.now()}`,
      file.filepath
    );
    return result;
  }
}
module.exports = UploadService;
