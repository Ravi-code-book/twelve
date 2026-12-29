const mongoose = require('mongoose');

const defaultschema = new mongoose.Schema({
    name : {
        type : String,
        required : [true, 'Name is required.'],
        minlength : [3, 'minimum 3 character are requir.'],
        maxlength : [20, 'max 20 character are allowed.'],
    },
    description : String,
    status :{
        type : Boolean,
        default : 1,
    },
    order : {
        type : Number,
        default : 0,
    },
    createdAt : {
        type: Date,
        default : Date(),
    },
    updatedAt : {
        type: Date,
        default: Date(),
    },
    deletedAt : {
        type : Date,
        default : null,
    },
})


const defaultmodel = mongoose.model('basics', defaultschema);  // basics categoyr ya table ka name ha DB ke liye. 

module.exports = defaultmodel; 