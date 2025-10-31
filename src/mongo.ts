import { MongoClient, Db } from "mongodb";

let client: MongoClient;
let dB: Db;
const dbName = "MiBase";

export const connectMongoDB = async (): Promise<void> => {
  try {
    const mongoUrl = "mongodb+srv://Lydia:123Lydia@cluster0.tnuppv7.mongodb.net/";

    client = new MongoClient(mongoUrl);
    await client.connect();
    dB = client.db(dbName);
    console.log("Connected to mongodb at db " + dbName);
  } catch (error) {
    console.log("Error mongo: ", error);
  }
};

export const getDb = ():Db => dB;
