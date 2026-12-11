import bcrypt from 'bcryptjs';
import { signToken } from '@/lib/jwt';
import { AppError } from '@/lib/response';
import { userRepo } from '@/repositories/user.repo';

export const authService = {
  async loginUser(email: string, password: string) {
    const user = await userRepo.findByEmail(email);
    if (!user) {
      throw new AppError('Invalid email or password', 401);
    }

    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      throw new AppError('Invalid email or password', 401);
    }

    const token = signToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        mobile: user.mobile || null,
        role: user.role,
      },
    };
  },

  async getUserById(userId: number) {
    const user = await userRepo.findByIdPublic(userId);
    if (!user) {
      throw new AppError('User not found', 404);
    }
    return user;
  },

  async updateUserProfile(
    userId: number,
    data: {
      name: string;
      email: string;
      mobile?: string | null;
      currentPassword?: string | null;
      newPassword?: string | null;
    }
  ) {
    const user = await userRepo.findByIdWithHash(userId);
    if (!user) {
      throw new AppError('User not found', 404);
    }

    if (data.email.toLowerCase() !== user.email.toLowerCase()) {
      const exists = await userRepo.emailExistsForOtherUser(data.email, userId);
      if (exists) {
        throw new AppError('Email is already in use', 400);
      }
    }

    let newPasswordHash = user.password_hash;
    if (data.newPassword) {
      if (!data.currentPassword) {
        throw new AppError('Current password is required to change password', 400);
      }
      const isMatch = await bcrypt.compare(data.currentPassword, user.password_hash);
      if (!isMatch) {
        throw new AppError('Current password is incorrect', 400);
      }
      newPasswordHash = await bcrypt.hash(data.newPassword, 12);
    }

    return userRepo.updateProfile(userId, {
      name: data.name,
      email: data.email,
      mobile: data.mobile || null,
      passwordHash: newPasswordHash,
    });
  },
};
