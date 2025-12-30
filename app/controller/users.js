const { Controller } = require('egg');

class UsersController extends Controller {
  async index() {
    const { ctx } = this;
    const userInfo = await ctx.service.users.find(ctx.request.query);
    ctx.body = { userInfo };
  }

  async create() {
    const { ctx } = this;
    // ctx.validate(this.createRule);
    const id = await ctx.service.users.create(ctx.request.body);
    ctx.body = {
      userid: id,
    };
    ctx.status = 201;
  }
  async update() {
    const { ctx } = this;
    const id = ctx.request.body;
    const ret = await ctx.service.users.update(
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
    await ctx.service.users.destroy(id);
    ctx.body = {
      id: id,
    };
    ctx.status = 204;
  }
}

module.exports = UsersController;
