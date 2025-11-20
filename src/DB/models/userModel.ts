import { model, models, Schema } from "mongoose";
import { IUser } from "../../modules/userModule/user.types";
import { hash } from "../../utils/security/hash";



const userSchema = new Schema <IUser>({
    firstName:{
        type: String,
        required: true
    },
    lastName:{
        type: String,
        required : true
    },
    email:{
        type: String,
        required: true
    },
    password:{
        type: String,
        required: true
    },
    phone: {
        type : String,
        required : true
    },
    age:{
        type : Number,
        required : true
    },
    covarImage: [String],
    profileImage :String,
    folderId : String,
    isVerified:{
        type: Boolean,
        default: false
    },
     chengedCradentialAt : Date,
      emailotp:{
        otp: String,
        expiredAt : Date
    },
      passwordotp:{
        otp: String,
        expiredAt : Date
    },
    friends:{
        type: [Schema.Types.ObjectId],
        default: [],
        ref : 'users'
        },

}, {
    timestamps: true
})


// userSchema.pre ('save', async function (this, next){       //document middleware
//     console.log({ doc: this});
//     console.log(this.isModified('password'));
//     if (this.isModified('password')) {
//         this.password = await hash(this.password) 
//     }
//     console.log('pre save user hook');
// })

// userSchema.post ('save' , function(this){                 //document middleware
//     console.log('post save user hook');
    
// })

// userSchema.pre('updateOne',{document : true,query : false}, function (next){
//     console.log(this);
    
// })



// userSchema.pre( ['findOne','find'] , function(next){
//     this.setQuery({...this.getQuery() , firstName: 'tefa'})
//     console.log(this.getQuery());

//     next()
// })

export const UserModel = models.user || model <IUser> ('users', userSchema) 