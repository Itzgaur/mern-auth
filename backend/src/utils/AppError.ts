import appErrorCode from "../constants/appErrorCode";
import type httpErrorCodes from "../constants/httpErrorCodes";

class AppError extends Error {
  constructor(
    public statusCode: httpErrorCodes,
    public message: string,
    public errorCode?: appErrorCode
  ) {
    super(message);
  }
}

export default AppError;
