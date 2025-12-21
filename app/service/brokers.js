'use strict';

const Service = require('egg').Service;

class BrokersService extends Service {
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
    const projects = await this.app.mysql.select('brokers', options);
    return projects;
  }
  async create(params) {
    const result = await this.app.mysql.insert('brokers', params);
    if (result.insertId) {
      return result.insertId;
    } else {
      return result;
    }
  }
  async update(params) {
    const id = params.id;
    const result = await this.app.mysql.update('brokers', params, {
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
    const result = await this.app.mysql.delete('brokers', {
      id: id,
    });
    const updateSuccess = result.affectedRows === 1;
    if (updateSuccess) {
      return id;
    }
  }
}

module.exports = BrokersService;
