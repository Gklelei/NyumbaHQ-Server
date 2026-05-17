import { AppError } from './AppError.js';

export class BadRequestError extends AppError {
    constructor(message = 'The request payload is invalid.', details?: unknown) {
        super(400, {
            message,
            code: 'BAD_REQUEST',
            details,
        });
    }
}

export class UnauthorizedError extends AppError {
    constructor(
        message = 'Authentication is required to access this resource.',
        details?: unknown
    ) {
        super(401, {
            message,
            code: 'UNAUTHORIZED',
            details,
        });
    }
}

export class ForbiddenError extends AppError {
    constructor(message = 'You do not have permission to perform this action.', details?: unknown) {
        super(403, {
            message,
            code: 'FORBIDDEN',
            details,
        });
    }
}

export class NotFoundError extends AppError {
    constructor(resource = 'Resource', details?: unknown) {
        super(404, {
            message: `${resource} was not found.`,
            code: 'NOT_FOUND',
            details,
        });
    }
}

export class ConflictError extends AppError {
    constructor(
        message = 'The resource already exists or conflicts with existing data.',
        details?: unknown
    ) {
        super(409, {
            message,
            code: 'CONFLICT',
            details,
        });
    }
}

export class ValidationError extends AppError {
    constructor(message = 'Validation failed.', details?: unknown) {
        super(422, {
            message,
            code: 'VALIDATION_ERROR',
            details,
        });
    }
}

export class TooManyRequestsError extends AppError {
    constructor(message = 'Too many requests. Please try again later.', details?: unknown) {
        super(429, {
            message,
            code: 'RATE_LIMIT_EXCEEDED',
            details,
        });
    }
}
