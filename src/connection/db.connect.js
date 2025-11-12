import mongoose from "mongoose";

class Database {
    static connect() {
        const uri = "mongodb://localhost:27017/test";
        const db = mongoose.connect(uri);
        return db;
    }
}

export default Database