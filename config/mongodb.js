import mongoose from "mongoose";

const connectDB = async () => {

    const rawUri = process.env.MONGODB_URI;
    if (!rawUri || !String(rawUri).trim()) {
        throw new Error("MONGODB_URI is not set. Please set it in your environment.");
    }


    const dbName = process.env.MONGODB_DB || "e-commerce";
    let uri = String(rawUri).trim();

    if (/^\d+$/.test(uri)) {
        uri = `mongodb://127.0.0.1:${uri}`;
    } else if (!/^mongodb(\+srv)?:\/\//i.test(uri)) {
        uri = `mongodb://${uri}`;
    }

    const [baseWithPossibleTrailingSlash, query] = uri.split("?");
    const base = baseWithPossibleTrailingSlash.replace(/\/+$/, "");
    const schemeIndex = base.indexOf('://');
    const firstPathSlash = schemeIndex >= 0 ? base.indexOf('/', schemeIndex + 3) : -1;
    const hasDbName = firstPathSlash !== -1 && base.length > firstPathSlash + 1;
    uri = hasDbName ? base : `${base}/${dbName}`;
    if (query) uri = `${uri}?${query}`;

    mongoose.connection.on('connected',() => {
        console.log("DB Connected");
    })


    await mongoose.connect(uri)

}

export default connectDB;