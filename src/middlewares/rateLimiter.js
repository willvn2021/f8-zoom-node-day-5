// lưu trữ thông tin request của từng IP
const requestStore = {};

const createRateLimiter = (config) => {
    const { windowMs, maxRequests, message } = config;

    return (req, res, next) => {
        //Lấy IP từ Req
        const ip = req.ip || req.connection.remoteAddress;
        const now = Date.now();

        //Khởi tạo ip
        if (!requestStore[ip]) {
            requestStore[ip] = {
                count: 0,
                startTime: now,
            };
        }

        const requestInfo = requestStore[ip];

        //Kiểm tra hết thời gian window chưa
        if (now - requestInfo.startTime > windowMs) {
            //reset lại counter
            requestInfo.count = 0;
            requestInfo.startTime = now;
        }

        requestInfo.count++;

        //Kiểm tra rate limit trả về 429
        if (requestInfo.count > maxRequests) {
            return res.status(429).json({
                error: message,
            });
        }

        //Nếu chưa vượt rate limit thì next
        next();
    };
};

const apiRateLimiter = createRateLimiter({
    windowMs: 60000, //60 giây
    maxRequests: 100,
    message: "Too many requests",
});

module.exports = {
    createRateLimiter,
    apiRateLimiter,
};
