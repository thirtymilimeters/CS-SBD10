const Redis = require("ioredis"); 

const redis = new Redis({
    host: "127.0.0.1",
    port: 6379 
});


redis.on("connect", () => {
    console.log("Koneksi ke Redis telah berhasil");
});

redis.on("error", (err) => {
    console.error("Gagal connect ke Redis: ", err);
});

module.exports = redis;