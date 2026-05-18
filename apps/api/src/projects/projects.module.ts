import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectsController } from './projects.controller';
import { ProjectsService } from './projects.service';
import { ProjectsSeedService } from './projects.seed';
import { ProjectEntity } from './entities/project.entity';
import { ProjectSnapshotEntity } from './entities/project-snapshot.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ProjectEntity, ProjectSnapshotEntity])],
  controllers: [ProjectsController],
  providers: [ProjectsService, ProjectsSeedService],
  exports: [ProjectsService],
})
export class ProjectsModule {}
