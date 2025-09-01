import mongoose from "mongoose";

const TxSchema = new mongoose.Schema({
clientId: { type: mongoose.Schema.Types.ObjectId, ref: "Client" },
date: { type: Date, default: Date.now },
type: { type: String, enum: ["BUY", "SELL", "SIP", "REDEEM"] },
scheme: String,
amount: Number,
units: Number
}, { timestamps: true });


export default mongoose.model("Transaction", TxSchema);