const mongoose = require("mongoose");
const resourceSchema = new mongoose.Schema(
{
    title:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    source:{
        type:String,
        required:true
    },
    url:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    tags:{
        type:String,
        required:true
    }
},
{
    timestamps:true
});
module.exports = mongoose.model("Resource", resourceSchema);