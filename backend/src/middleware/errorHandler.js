import { AppError } from "../utils/appError.js";

export function errorHandler(error, _request, response, _next) {
  let appError;

  if (error instanceof AppError) {
    appError = error;
  } else if (error?.name === "MulterError") {
    appError = new AppError("No se pudo procesar el archivo enviado.", 400, {
      code: "UPLOAD_ERROR",
      details: error.message,
    });
  } else {
    appError = new AppError("Ocurrió un error interno inesperado.", 500, {
      details: error.message,
    });
  }

  response.status(appError.statusCode).json({
    error: {
      code: appError.code,
      message: appError.expose
        ? appError.message
        : "Ocurrió un error interno inesperado.",
      details: appError.expose ? appError.details : null,
    },
  });
}
