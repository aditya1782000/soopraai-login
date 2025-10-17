import mongoose, { Model, Schema } from "mongoose";

interface IUser {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
}

const UserSchema: Schema<IUser> = new Schema<IUser>({
  email: String,
  firstName: String,
  lastName: String,
  password: String,
});

const User: Model<IUser> = mongoose.model<IUser>("users", UserSchema);

export default User;
