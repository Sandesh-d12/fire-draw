import {
	ExceptionFilter,
	Catch,
	ArgumentsHost,
	HttpException,
	HttpStatus,
} from '@nestjs/common';
import { GqlArgumentsHost } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { GraphQLError } from 'graphql';
import {
	ApplicationError,
	DatabaseError,
	PRISMA_ERROR_CODES,
} from '../errors/application-errors';
import { formatGraphQLError } from '../formatters/gql-error.formatter';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
	catch(exception: unknown, host: ArgumentsHost) {
		const gqlHost = GqlArgumentsHost.create(host);
		let error: ApplicationError;

		switch (true) {
			case exception instanceof Prisma.PrismaClientKnownRequestError: {
				const ErrorClass = PRISMA_ERROR_CODES[exception.code as keyof typeof PRISMA_ERROR_CODES];
				error = ErrorClass ? generateErrorClass(exception) : generateDatabaseError(exception, FLAGS);
				break;
			}
			case exception instanceof Prisma.PrismaClientValidationError:
				error = generateDatabaseError(exception);
				break;
			case exception instanceof HttpException:
				error = generateApplicationError(exception);
				break;
			case exception instanceof GraphQLError:
				error = generateApplicationError(exception, FLAGS);
				break;
			case exception instanceof ApplicationError:
				error = exception;
				break;
			default:
				error = generateApplicationError(exception, FLAGS)
		}

		//switch (exception.constructor) {
		//	case PrismaClientKnownRequestError: {
		//		const ErrorClass = PRISMA_ERROR_CODES[exception.code as keyof typeof PRISMA_ERROR_CODES];
		//		error = ErrorClass ? generateErrorClass(exception) : generateDatabaseError(exception, FLAGS);
		//		break;
		//	}
		//	case PrismaClientValidationError:
		//		error = generateDatabaseError(exception);
		//		break;
		//	case HttpException:
		//		error = generateApplicationError(exception);
		//		break;
		//	case GraphQLError:
		//		error = generateApplicationError(exception, FLAGS);
		//		break;
		//	case ApplicationError:
		//		error = exception;
		//		break;
		//	default:
		//		error = generateApplicationError(exception, FLAGS)
		//}
		throw error;
	}
}


