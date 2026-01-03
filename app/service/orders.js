'use strict';

const Service = require('egg').Service;

class OrdersService extends Service {
  constructor(ctx) {
    super(ctx);
  }

  async list(params) {
    let options = {};
    if (params.id) {
      options.where = {
        id: params.id,
      };
    }
    options.orders = [['created', 'desc']];
    const projects = await this.app.mysql.select('orders', options);
    return projects;
  }
  async create(params) {
    const result = await this.app.mysql.insert('orders', params);
    if (result.insertId) {
      return result.insertId;
    } else {
      return result;
    }
  }
  async update(params) {
    const id = params.id;
    const result = await this.app.mysql.update('orders', params, {
      where: {
        id: id,
      },
    });
    const updateSuccess = result.affectedRows === 1;
    if (updateSuccess === true) {
      return { id: id };
    }
  }
  async destroy(id) {
    const result = await this.app.mysql.delete('orders', {
      id: id,
    });
    const updateSuccess = result.affectedRows === 1;
    if (updateSuccess) {
      return id;
    }
  }
}

module.exports = OrdersService;
