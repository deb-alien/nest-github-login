import { Injectable, RequestTimeoutException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entity/user.entiy';
import { GithubProfileInfo } from './interfaces/github-profile.interface';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  public async validateGitHubUser(githubProfileInfo: GithubProfileInfo) {
    try {
      const user = await this.userRepo.findOneBy({
        email: githubProfileInfo.email,
      });
      if (user) return user;
      const newUser = this.userRepo.create(githubProfileInfo);
      await this.userRepo.save(newUser);

      return newUser;
    } catch (error) {
      throw new RequestTimeoutException(error);
    }
  }
}
