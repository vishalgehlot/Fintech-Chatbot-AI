import mongoose from "mongoose";

const ClientSchema = new mongoose.Schema({
name: { type: String, required: true },
email: String,
mobile: String,
advisorId: String,
aum: { type: Number, default: 0 }
}, { timestamps: true });


export default mongoose.model("Client", ClientSchema);