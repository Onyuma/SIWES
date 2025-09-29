import { redirect } from "react-router";

export async function requireAuth(request) {
  const storage = localStorage;
  const isLoggedIn = storage.getItem("isLoggedIn");
  const url = new URL(request.url).pathname;

  if (isLoggedIn !== "true") {
    const response = redirect(`/login?redirectTo=${url}`);
    response.body = true;
    throw response;
  }
}
