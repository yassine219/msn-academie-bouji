import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

interface ErrorResponse {
  success: false;
  statusCode: number;
  error: string;
  message: string | string[];
  details?: unknown;
  timestamp: string;
  path: string;
  requestId?: string;
}

interface InternalLogContext {
  requestId: string;
  method: string;
  url: string;
  ip: string;
  userAgent: string;
  statusCode: number;
  error: string;
  message: string;
  stack?: string;
  originalError?: unknown;
}

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);
  private readonly isProduction = process.env.NODE_ENV === 'production';

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    // Generate request ID for correlation
    const requestId = this.generateRequestId();

    let statusCode: number;
    let message: string | string[];
    let error: string;
    let details: unknown = undefined;
    let stack: string | undefined;
    let originalError: unknown = exception;

    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      stack = exception.stack;

      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
        error = HttpStatus[statusCode] || 'Error';
      } else if (typeof exceptionResponse === 'object') {
        const responseObj = exceptionResponse as Record<string, unknown>;
        message = (responseObj.message as string) || exception.message;
        error = (responseObj.error as string) || HttpStatus[statusCode] || 'Error';

        // Include validation errors if present (safe to expose)
        if (Array.isArray(responseObj.message)) {
          details = { errors: responseObj.message };
          message = responseObj.message as string[];
        }
      } else {
        message = exception.message;
        error = HttpStatus[statusCode] || 'Error';
      }
    } else if (exception instanceof Error) {
      statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
      error = 'Internal Server Error';
      stack = exception.stack;

      // PRODUCTION: Mask all internal error details
      // DEVELOPMENT: Show error message for debugging
      // DEVELOPMENT & DEBUG: Show error message
      message = exception.message;
    } else {
      statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
      error = 'Internal Server Error';
      // DEBUG: stringify the unknown exception so we can read it
      message = typeof exception === 'object' ? JSON.stringify(exception) : String(exception);
    }

    // Log full error internally (always, regardless of environment)
    const logContext: InternalLogContext = {
      requestId,
      method: request.method,
      url: request.url,
      ip: request.ip || request.connection?.remoteAddress || 'unknown',
      userAgent: request.get('user-agent') || 'unknown',
      statusCode,
      error,
      message: exception instanceof Error ? exception.message : String(exception),
      stack: this.isProduction ? stack : undefined, // Only log stack in prod (dev shows in console)
      originalError: this.isProduction ? undefined : originalError,
    };

    // Log based on severity
    if (statusCode >= 500) {
      this.logger.error(
        `[${requestId}] ${request.method} ${request.url} - ${statusCode} ${error}`,
        stack,
      );
      if (this.isProduction) {
        // In production, log the full context for debugging
        this.logger.error(`[${requestId}] Full error context:`, JSON.stringify(logContext, null, 2));
      }
    } else if (statusCode >= 400) {
      this.logger.warn(
        `[${requestId}] ${request.method} ${request.url} - ${statusCode} ${error}: ${message}\nBody: ${JSON.stringify(request.body)}`,
      );
    }

    // Build sanitized response
    const errorResponse: ErrorResponse = {
      success: false,
      statusCode,
      error,
      message,
      timestamp: new Date().toISOString(),
      path: request.url,
    };

    // Include request ID for support correlation (always safe)
    errorResponse.requestId = requestId;

    // Include validation details (safe to expose)
    if (details) {
      errorResponse.details = details;
    }

    response.status(statusCode).json(errorResponse);
  }

  private generateRequestId(): string {
    return `req_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  }
}
