import { Controller, Get, Post, Body, Param, Put, UseGuards, Query } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { ProjectEntity } from './entities/project.entity';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Post()
  create(@Body() data: Partial<ProjectEntity>) {
    return this.projectsService.create(data);
  }

  @Get()
  async findAll(@Query('managerId') managerId?: string) {
    return this.projectsService.findAll(managerId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.projectsService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: Partial<ProjectEntity>) {
    return this.projectsService.update(id, data);
  }

  @Get(':id/scurve')
  getSCurve(@Param('id') id: string) {
    return this.projectsService.getSCurve(id);
  }

  @Get(':id/timeline')
  getTimeline(@Param('id') id: string) {
    return this.projectsService.getTimeline(id);
  }
}
