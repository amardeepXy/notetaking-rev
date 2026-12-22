import type { IResponse } from "../lib/api/notes/noteQuery";

export async function getJson<T>(url: string): Promise<IResponse<T>> {
  const response = await fetch(url);

  if (!response.ok) {
    let message = `Request failed (${response.status})`;

    try {
      const body = (await response.json()) as { message?: string };
      message = body.message || message;
    } catch {
      // Keep the HTTP status message if the response is not JSON.
    }

    throw new Error(message);
  }

  return (await response.json()) as IResponse<T>;
}
