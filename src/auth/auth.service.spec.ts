import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { AuthService } from './auth.service';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from 'src/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';

type MockUser = {
  id: string;
  email: string;
  password: string;
  name: string | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
};

describe('AuthService', () => {
  let service: AuthService;


  const mockPrismaService = {
    user: {
      findUnique: jest.fn<() => Promise<MockUser | null>>(),
      create: jest.fn<() => Promise<MockUser>>(),
    },
  };

  const mockJwtService = {
    signAsync: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: PrismaService, useValue: mockPrismaService },
        { provide: JwtService, useValue: mockJwtService },
      ],
    }).compile(); 

    service = module.get<AuthService>(AuthService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

 describe('register', () => {
  it('should register a new user', async () => {
    mockPrismaService.user.findUnique.mockResolvedValue(null);

    mockPrismaService.user.create.mockResolvedValue({
      id: 'user-id',
      email: 'test@example.com',
      password: 'hasehed-password',
      name:  'Test User',
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
    });

    const result = await service.register({
      email: 'test@example.com',
      password: 'password123',
      name: 'Test User',
    })

    expect(result).not.toHaveProperty('password');
    expect(result.email).toBe('test@example.com');
 })
});

});
