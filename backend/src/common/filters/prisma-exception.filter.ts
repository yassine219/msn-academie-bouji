import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { Request, Response } from 'express';

interface PrismaErrorResponse {
  success: false;
  statusCode: number;
  error: string;
  message: string;
  timestamp: string;
  path: string;
}

/**
 * Exception filter for handling Prisma-specific errors
 * Maps Prisma error codes to appropriate HTTP responses
 */
@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(PrismaExceptionFilter.name);

  catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let statusCode: number;
    let message: string;
    let error: string;

    switch (exception.code) {
      case 'P2002':
        // Unique constraint violation
        statusCode = HttpStatus.CONFLICT;
        error = 'Conflict';
        const target = exception.meta?.target as string[] | undefined;
        message = target
          ? `A record with this ${target.join(', ')} already exists`
          : 'A record with these values already exists';
        break;

      case 'P2003':
        // Foreign key constraint violation
        statusCode = HttpStatus.BAD_REQUEST;
        error = 'Bad Request';
        message = 'The referenced record does not exist';
        break;

      case 'P2025':
        // Record not found
        statusCode = HttpStatus.NOT_FOUND;
        error = 'Not Found';
        message = 'The requested record was not found';
        break;

      case 'P2014':
        // Required relation violation
        statusCode = HttpStatus.BAD_REQUEST;
        error = 'Bad Request';
        message = 'The required relation constraint was violated';
        break;

      case 'P2016':
        // Query interpretation error
        statusCode = HttpStatus.BAD_REQUEST;
        error = 'Bad Request';
        message = 'Invalid query parameters';
        break;

      default:
        statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
        error = 'Internal Server Error';
        message = process.env.NODE_ENV === 'production'
          ? 'A database error occurred'
          : `Database error: ${exception.code}`;
        
        // Log unknown Prisma errors
        this.logger.error('Unhandled Prisma error', {
          code: exception.code,
          message: exception.message,
          meta: exception.meta,
        });
    }

    const errorResponse: PrismaErrorResponse = {
      success: false,
      statusCode,
      error,
      message,
      timestamp: new Date().toISOString(),
      path: request.url,
    };

    response.status(statusCode).json(errorResponse);
  }
}
