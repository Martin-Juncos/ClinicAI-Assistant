import { AppError } from "../utils/appError.js";

export function notFoundHandler(request, _response, next) {
  next(
    new AppError(`Ruta no encontrada: ${request.method} ${request.originalUrl}`, 404, {
      code: "ROUTE_NOT_FOUND",
    }),
  );
}
