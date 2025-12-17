export const errors_code = [400, 404, 500, 502, 503];

export function handleError(error: { status: number; message: string }) {
  const status = error.status;

  if (errors_code.includes(status)) {
    return `/error/${status}`;
  } else {
    return "/error/500";
  }
}
