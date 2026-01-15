const exceptionHandler = (err, req, res, next) => {
    console.error("Exception caught:", err);

    res.error(500, err.message, err);
};

module.exports = exceptionHandler;
