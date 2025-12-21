import mongoose from "mongoose";

const addressSchema = new mongoose.Schema({
    address_line1:{
        type:String,
        default:""
    },
    city:{
        type:String,
        default:""
    },
    state:{
        type:String,
        default:""
    },
    pincode:{
        type:String,
        default:""
    },
    country:{
        type:String,
        default:""
    },
    mobile:{
        type:Number,
        default:""
    },
    selected:{
        type:Boolean,
        default:true
    },
    landmark:{
        type:String,
        default:""
    },
    addressType:{
        type:String,
        enum:["Home", "Office"]
    },
    userId:{
        type:String,
        default:""
    }
}, { timestamps: true })


const AddressModel = mongoose.model("address", addressSchema);

export default AddressModel;
