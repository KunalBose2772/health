import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    HttpException,
    HttpStatus,
    Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
    private readonly logger = new Logger(HttpExceptionFilter.name);

    catch(exception: HttpException, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();
        const status = exception.getStatus ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
        const exceptionResponse = exception.getResponse();

        const errorResponse = {
            statusCode: status,
            timestamp: new Date().toISOString(),
            path: request.url,
            method: request.method,
            message:
                typeof exceptionResponse === 'object' && 'message' in (exceptionResponse as object)
                    ? (exceptionResponse as any).message
                    : exception.message,
            ...(process.env.NODE_ENV !== 'production' && {
                stack: exception.stack,
            }),
        };

        if (status >= 500) {
            this.logger.error(
                `${request.method} ${request.url} - ${status}`,
                exception.stack,
            );
        } else {
            this.logger.warn(`${request.method} ${request.url} - ${status}`);
        }

        response.status(status).json(errorResponse);
    }
}
