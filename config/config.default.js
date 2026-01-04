/* eslint valid-jsdoc: "off" */
const path = require('path');
/**
 * @param {Egg.EggAppInfo} appInfo app info
 */

module.exports = (appInfo) => {
  /**
   * built-in config
   * @type {Egg.EggAppConfig}
   **/
  const dotenv = require('dotenv');
  dotenv.config();
  console.log(process.env.MYSQL_PASSWORD);
  const config = (exports = {
    mysql: {
      // database configuration
      client: {
        // host
        host: 'rm-0jla0r794971s4b0vfo.mysql.rds.aliyuncs.com',
        // port
        port: '3306',
        // username
        user: 'root',
        // password
        password: process.env.MYSQL_PASSWORD,
        // database
        database: 'linlieDB',
      },
      // load into app, default is open
      app: true,
      // load into agent, default is close
      agent: false,
    },
    cors: {
      origin: '*',
    },
    security: {
      csrf: {
        enable: false,
      },
    },
    multipart: {
      mode: 'file',
    },
    static: {
      prefix: '/public/', // 访问路径前缀
      dir: path.join(appInfo.baseDir, 'app/public'),
      dynamic: true,
      preload: false,
      buffer: false,
    },
  });

  // use for cookie sign key, should change to your own and keep security
  config.keys = appInfo.name + '_1765845052576_1751';

  // add your middleware config here
  config.middleware = [];

  // add your user config here
  const userConfig = {
    // myAppName: 'egg',
  };

  return {
    ...config,
    ...userConfig,
  };
};
