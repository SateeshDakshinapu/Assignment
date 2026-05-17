import jwt from 'jsonwebtoken';
import User, { IUserDocument } from '../models/User.model';
import ApiError from '../utils/ApiError';
import { RegisterInput, LoginInput, AuthResponse, AuthPayload } from '../types/auth.types';

class AuthService {
  private generateToken(payload: AuthPayload): string {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw ApiError.internal('JWT secret is not configured');
    }

    const expiresIn = process.env.JWT_EXPIRE || '7d';
    return jwt.sign(payload, secret, { expiresIn } as jwt.SignOptions);
  }

  private formatUserResponse(user: IUserDocument, token: string): AuthResponse {
    return {
      token,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }

  async register(input: RegisterInput): Promise<AuthResponse> {
    const existingUser = await User.findOne({ email: input.email });
    if (existingUser) {
      throw ApiError.badRequest('User with this email already exists');
    }

    const user = await User.create(input);

    const token = this.generateToken({
      userId: user._id.toString(),
      role: user.role,
    });

    return this.formatUserResponse(user, token);
  }

  async login(input: LoginInput): Promise<AuthResponse> {
    const user = await User.findOne({ email: input.email }).select('+password');
    if (!user) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    const isPasswordValid = await user.comparePassword(input.password);
    if (!isPasswordValid) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    const token = this.generateToken({
      userId: user._id.toString(),
      role: user.role,
    });

    return this.formatUserResponse(user, token);
  }

  async getProfile(userId: string): Promise<Omit<AuthResponse['user'], never>> {
    const user = await User.findById(userId);
    if (!user) {
      throw ApiError.notFound('User not found');
    }

    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    };
  }
}

export default new AuthService();
