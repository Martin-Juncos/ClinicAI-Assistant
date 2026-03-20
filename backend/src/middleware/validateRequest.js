import { AppError } from "../utils/appError.js";

export function validateRequest(schemas) {
  return function validationMiddleware(request, _response, next) {
    const issues = [];

    for (const [requestPart, schema] of Object.entries(schemas)) {
      const result = schema.safeParse(request[requestPart]);

      if (!result.success) {
        issues.push(
          ...result.error.issues.map((issue) => ({
            ...issue,
            requestPart,
          })),
        );
      } else {
        request[requestPart] = result.data;
      }
    }

    if (issues.length) {
      next(
        new AppError("La solicitud no cumple con el formato esperado.", 400, {
          code: "VALIDATION_ERROR",
          details: issues,
        }),
      );
      return;
    }

    next();
  };
}
