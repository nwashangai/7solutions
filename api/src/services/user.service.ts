
import type {
  User,
  UsersResponse
} from "../types/user";

const USERS_API_URL = "https://dummyjson.com/users";

export async function fetchAllUsers(): Promise<User[]> {
  const limit = 100;
  let skip = 0;
  let total = Infinity;

  const users: User[] = [];

  while (skip < total) {
    const url = new URL(USERS_API_URL);

    url.searchParams.set("limit", String(limit));
    url.searchParams.set("skip", String(skip));

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(
        `DummyJSON request failed: ${response.status}`
      );
    }

    const data = (await response.json()) as UsersResponse;

    users.push(...data.users);

    total = data.total;
    skip += data.users.length;

    if (data.users.length === 0) {
      break;
    }
  }

  return users;
}
