import mongoose from "mongoose"

const UserModel = mongoose.Schema({
  nickname: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true
  },
  balance: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
})

export default mongoose.model("Users", UserModel)