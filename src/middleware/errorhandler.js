const errorhandler=((err, req, res, next) => {
  console.error(err.message);
  res.status(err.status || 500).json({
    error: {
      code: err.code || 'InternalServerError',
      message: err.message || 'Something went wrong'
    }
  });
});
module.exports=errorhandler