/**
 * @param {Egg.Application} app - egg application
 */
module.exports = (app) => {
  const { router, controller } = app;
  // vendors
  router.get('/api/vendors', controller.vendors.index);
  router.post('/api/vendors', controller.vendors.create);
  router.put('/api/vendors', controller.vendors.update);
  router.delete('/api/vendors', controller.vendors.destroy);

  // brokers
  router.get('/api/brokers', controller.brokers.index);
  router.post('/api/brokers', controller.brokers.create);
  router.put('/api/brokers', controller.brokers.update);
  router.delete('/api/brokers', controller.brokers.destroy);

  // products

  router.get('/api/products', controller.products.index);
  router.post('/api/products', controller.products.create);
  router.put('/api/products', controller.products.update);
  router.delete('/api/products', controller.products.destroy);

  router.post('/api/upload', controller.upload.upload);
};
