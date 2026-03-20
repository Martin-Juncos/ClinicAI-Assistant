export class AppError extends Error {
  constructor(message, statusCode = 500, options = {}) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.code = options.code ?? "INTERNAL_ERROR";
    this.details = options.details ?? null;
    this.expose = options.expose ?? statusCode < 500;
  }
}
