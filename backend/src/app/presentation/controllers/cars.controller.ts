import { Controller, Get, Query, Logger } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { GetAvailableCarsUseCase } from '../../application/use-cases/get-available-cars.use-case';
import { GetAvailableCarsQuery } from '../../application/dtos/get-available-cars.dto';
import { QueryCarsRequestDto } from '../dtos/query-cars.request.dto';

@ApiTags('cars')
@Controller('cars')
export class CarsController {
  private readonly logger = new Logger(CarsController.name);

  constructor(private readonly getAvailableCarsUseCase: GetAvailableCarsUseCase) {}

  @Get('availability')
  @ApiOperation({ summary: 'Get available cars for a date range' })
  @ApiResponse({ status: 200, description: 'Returns available cars with pricing' })
  @ApiResponse({ status: 400, description: 'Invalid date format' })
  async getAvailableCars(@Query() query: QueryCarsRequestDto) {
    this.logger.log(`GET /cars/availability: ${query.startDate} to ${query.endDate}`);

    const useCaseQuery = new GetAvailableCarsQuery(
      new Date(query.startDate),
      new Date(query.endDate),
    );

    return await this.getAvailableCarsUseCase.execute(useCaseQuery);
  }
}

