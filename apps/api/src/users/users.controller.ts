import { Body, Controller, Get, Param, Patch } from '@nestjs/common';
import { IsEnum } from 'class-validator';
import { Role } from '@nexusflow/db';
import { UsersService } from './users.service';
import { Roles } from '../auth/decorators/roles.decorator';

class UpdateRoleDto {
  @IsEnum(Role)
  role!: Role;
}

@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Roles(Role.ADMIN)
  @Get()
  list() {
    return this.users.list();
  }

  @Roles(Role.ADMIN)
  @Patch(':id/role')
  updateRole(@Param('id') id: string, @Body() dto: UpdateRoleDto) {
    return this.users.updateRole(id, dto.role);
  }
}
