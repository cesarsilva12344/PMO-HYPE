import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async login(user: any) {
    const payload = { 
      username: user.email, 
      sub: user.id, 
      roles: user.roles || ['user'],
      name: user.name
    };
    
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        roles: user.roles || ['user']
      }
    };
  }

  async validateUser(email: string, pass: string): Promise<any> {
    // Para o Mock inicial, qualquer login com 'admin@empresa.com' e senha 'admin' funciona
    if (email === 'admin@empresa.com' && pass === 'admin123') {
      return {
        id: '1',
        email: 'admin@empresa.com',
        name: 'Administrador PMO',
        roles: ['admin']
      };
    }
    // Suporte para o GP João Silva
    if (email === 'gp@empresa.com' && pass === 'gp123') {
      return {
        id: '2',
        email: 'gp@empresa.com',
        name: 'João Silva',
        roles: ['gp']
      };
    }
    return null;
  }
}
