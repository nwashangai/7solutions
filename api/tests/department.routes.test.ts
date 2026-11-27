import type { Server } from "node:http";
import { afterEach, describe, expect, it, vi } from "vitest";

import app from "../src/app";
import type { User } from "../src/types/user";

const fetchFromServer = globalThis.fetch;

const users: User[] = [
  {
    id: 1,
    firstName: "Alex",
    lastName: "Morgan",
    age: 28,
    gender: "male",
    hair: { color: "Brown", type: "Curly" },
    address: { postalCode: "10001" },
    company: { department: "Engineering" }
  },
  {
    id: 2,
    firstName: "Jamie",
    lastName: "Lee",
    age: 35,
    gender: "female",
    hair: { color: "Black", type: "Straight" },
    address: { postalCode: "10002" },
    company: { department: "Engineering" }
  },
  {
    id: 3,
    firstName: "Taylor",
    lastName: "Kim",
    age: 42,
    gender: "female",
    hair: { color: "Blonde", type: "Wavy" },
    address: { postalCode: "10003" },
    company: { department: "Marketing" }
  }
];

let server: Server | undefined;

const startServer = async () => {
  server = app.listen(0);

  await new Promise<void>((resolve, reject) => {
    server?.once("listening", resolve);
    server?.once("error", reject);
  });

  const address = server.address();
  if (!address || typeof address === "string") {
    throw new Error("Expected the API server to listen on a TCP port");
  }

  return `http://127.0.0.1:${address.port}`;
};

const stubUsersResponse = (usersResponse: User[]) => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          users: usersResponse,
          total: usersResponse.length,
          skip: 0,
          limit: 100
        }),
        { status: 200 }
      )
    )
  );
};

const stubFetchFailure = () => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockRejectedValue(new Error("Upstream unavailable"))
  );
};

afterEach(async () => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();

  if (!server) return;

  await new Promise<void>((resolve, reject) => {
    server?.close((error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });
  server = undefined;
});

describe("department routes", () => {
  it("keeps the all-departments summary endpoint", async () => {
    stubUsersResponse(users);
    const baseUrl = await startServer();

    const response = await fetchFromServer(
      `${baseUrl}/api/departments`
    );

    expect(response.status).toBe(200);
    expect(Object.keys(await response.json())).toEqual([
      "Engineering",
      "Marketing"
    ]);
  });

  it("returns 502 when fetching all department data fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    stubFetchFailure();
    const baseUrl = await startServer();

    const response = await fetchFromServer(
      `${baseUrl}/api/departments`
    );

    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({
      message: "Unable to retrieve department data"
    });
  });

  it("returns only the requested department summary", async () => {
    stubUsersResponse(users);
    const baseUrl = await startServer();

    const response = await fetchFromServer(
      `${baseUrl}/api/departments/Engineering`
    );

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      male: 1,
      female: 1,
      ageRange: "28-35",
      hair: { Brown: 1, Black: 1 },
      addressUser: {
        AlexMorgan: "10001",
        JamieLee: "10002"
      }
    });
  });

  it("returns 502 when fetching a department summary fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    stubFetchFailure();
    const baseUrl = await startServer();

    const response = await fetchFromServer(
      `${baseUrl}/api/departments/Engineering`
    );

    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({
      message: "Unable to retrieve department data"
    });
  });

  it("returns 404 when the department does not exist", async () => {
    stubUsersResponse(users);
    const baseUrl = await startServer();

    const response = await fetchFromServer(
      `${baseUrl}/api/departments/Finance`
    );

    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({
      message: 'Department "Finance" not found'
    });
  });
});
