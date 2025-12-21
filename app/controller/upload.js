'use strict';

const Controller = require('egg').Controller;

class UploadController extends Controller {
  constructor(ctx) {
    super(ctx);
  }
  async upload() {
    const { ctx } = this;
    const list = await ctx.service.upload.upload(ctx.request);
    ctx.body = list;
  }
}

module.exports = UploadController;
