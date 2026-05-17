import { PaginationMeta } from '../types/lead.types';

interface ApiResponseData<T> {
  success: boolean;
  message?: string;
  data?: T;
  pagination?: PaginationMeta;
}

class ApiResponse {
  static success<T>(data: T, message?: string): ApiResponseData<T> {
    return {
      success: true,
      data,
      message,
    };
  }

  static paginated<T>(
    data: T,
    pagination: PaginationMeta,
    message?: string
  ): ApiResponseData<T> {
    return {
      success: true,
      data,
      pagination,
      message,
    };
  }

  static error(message: string, errors?: unknown): ApiResponseData<null> {
    return {
      success: false,
      message,
      data: errors as null,
    };
  }
}

export default ApiResponse;
