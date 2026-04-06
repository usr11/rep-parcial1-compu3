import UserModel, { UserInput, UserDocument, UserLogin } from "../models/user";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import User from "../models/user";
import dotenv from "dotenv";
/**
 *
 * Description: Service to handle operations related to users.
 * Provides methods to create, read, update, and delete users,
 * as well as to find users by ID or email, and to handle user login.
 *
 * Methods:
 * - getUsers: Retrieves all users. *
 * - addUser: Adds a new user. *
 * - findUserById: Finds a user by their ID. *
 * - findUsersByEmail: Finds a user by their email address. *
 * - removeUser: Removes a user by their ID. *
 * - updateUser: Updates a user's information by their ID. *
 * - login: Generates a JWT token for user login using their email.
 *
 * Error handling: Each method handles errors and throws exceptions with descriptive messages.
 */
class UserService {
  public getUsers(): Promise<UserDocument[]> {
    return UserModel.find();
  }

  public async addUser(user: UserInput): Promise<UserDocument | null> {
    const existsUser: UserDocument | null = await this.findUserByEmail(
      user.email,
    );

    if (existsUser) throw new ReferenceError("Email already exists");

    //user.password = await bcrypt.hash(user.password, 10);

    return UserModel.create(user);
  }

  public findUserByEmail(userEmail: string): Promise<UserDocument | null> {
    return UserModel.findOne({ email: userEmail });
  }

  public findUserById(userId: string): Promise<UserDocument | null> {
    return UserModel.findById(userId);
  }

  public removeUser(userId: string): Promise<UserDocument | null> {
    return UserModel.findOneAndDelete({ _id: userId });
  }

  public updateUser(
    userId: string,
    userUpdate: UserDocument,
  ): Promise<UserDocument | null> {
    return UserModel.findOneAndUpdate({ _id: userId }, userUpdate, {
      new: true,
    });
  }

  public async login(id: string): Promise<string> {
    // const userExists: UserDocument | null = await this.findUserByEmail(
    //   userLogin.email,
    // );

    // if (!userExists) throw new ReferenceError("Not authorized");

    // const isMatch: boolean = await bcrypt.compare(
    //   userLogin.password,
    //   userExists.password,
    // );

    // if (!isMatch) throw new ReferenceError("Not authorized");

    return await this.generateToken(id.toString());
  }

  public async generateToken(id: string): Promise<string> {
    const user: UserDocument | null = await this.findUserById(id);

    if (!user) throw new Error("User not found");

    dotenv.config();

    const secret: string = process.env.JWT_SECRET || "";

    return jwt.sign(
      {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
      },
      secret,
      { expiresIn: "5m" },
    );
  }
}

export default new UserService();
