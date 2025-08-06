import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { GithubGuard } from './guard/github.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('github')
  @UseGuards(GithubGuard)
  public handleGithubLogin() {
    return;
  }

  @Get('github/redirect')
  @UseGuards(GithubGuard)
  public handleGithubRedirect() {}
}
