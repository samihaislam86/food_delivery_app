import dns from 'dns';
import mongoose from 'mongoose';

dns.setDefaultResultOrder('ipv4first');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const { MONGO_USERNAME, MONGO_PASSWORD } = process.env;
export const connectionStr = `mongodb+srv://${MONGO_USERNAME}:${MONGO_PASSWORD}@cluster0.jwa0exx.mongodb.net/Food_deliverydb?retryWrites=true&w=majority&appName=Cluster0`;

let connectionPromise = null;

const connectDB = async () => {
    if (mongoose.connection.readyState >= 1) return;
    if (connectionPromise) return connectionPromise;
    connectionPromise = mongoose.connect(connectionStr);
    await connectionPromise;
    connectionPromise = null;
    console.log('DB Connected!');
};


connectDB();

export default connectDB;