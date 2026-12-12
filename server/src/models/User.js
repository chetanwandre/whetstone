import mongoose from "mongoose"
const userSchema = mongoose.Schema(
    {
        githubId: {type: Number , required: true , unique : true},
        username: {type: String , required: true},
        name : {type: String},
        avatarUrl : {type: String},
        encryptedAccessToken: {type: String , required: true , select: false}
    },
    {timestamps : true}
)

const User = mongoose.model("User" , userSchema)
export default User
