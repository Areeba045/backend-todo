

const loggerMiddleware = (req , res , next) => {

    console.log(`${req.method} url: ${req.url}`);

    next();
}

export default  loggerMiddleware ;