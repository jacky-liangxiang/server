const { Controller } = require('egg');

class LogstypeController extends Controller {
  async index() {
    const { ctx } = this;
    const list = await ctx.service.logstype.list(ctx.request.query);
    ctx.body = list;
  }
  async create() {
    const { ctx } = this;
    // ctx.validate(this.createRule);
    const id = await ctx.service.logstype.create(ctx.request.body);
    ctx.body = {
      vendorid: id,
    };
    ctx.status = 201;
  }
  async update() {
    const { ctx } = this;
    const id = ctx.request.body;
    const ret = await ctx.service.logstype.update(
      Object.assign({ id }, ctx.request.body)
    );
    ctx.body = {
      id: ret.id,
    };
    ctx.status = 204;
  }
  async destroy(params) {
    const { ctx } = this;
    // ctx.validate(this.createRule);
    const { id } = ctx.request.body;
    console.log(ctx.request.body);
    await ctx.service.logstype.destroy(id);
    ctx.body = {
      id: id,
    };
    ctx.status = 204;
  }
}

module.exports = LogstypeController;
