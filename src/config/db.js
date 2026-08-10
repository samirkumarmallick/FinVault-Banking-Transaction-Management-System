const mongoose = require("mongoose");
const dns = require("dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);


async function connectToDB() {

    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Server is connected to DB");

    } catch (err) {
        console.log("Error connecting to DB");
        console.log("Error is:", err);
        process.exit(1);
    }

}


module.exports = connectToDB;