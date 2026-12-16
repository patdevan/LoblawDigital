import type { Product } from "../types/plp";

const BASE_URL = "https://fakestoreapi.com";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isProduct(value: unknown): value is Product {
  if (!isRecord(value) || !isRecord(value.rating)) {
    return false;
  }

  return (
    typeof value.id === "number" &&
    Number.isFinite(value.id) &&
    typeof value.title === "string" &&
    typeof value.price === "number" &&
    Number.isFinite(value.price) &&
    typeof value.description === "string" &&
    typeof value.category === "string" &&
    typeof value.image === "string" &&
    typeof value.rating.rate === "number" &&
    Number.isFinite(value.rating.rate) &&
    typeof value.rating.count === "number" &&
    Number.isFinite(value.rating.count)
  );
}

async function fetchData(path: string): Promise<unknown> {
  let response: Response;
  try {
    response = await fetch(`${BASE_URL}${path}`);
  } catch (cause) {
    throw new Error(`Failed to fetch Fake Store API ${path}`, { cause });
  }

  if (!response.ok) {
    throw new Error(
      `Fake Store API ${path} returned HTTP ${response.status}`,
    );
  }

  try {
    return await response.json();
  } catch (cause) {
    throw new Error(`Fake Store API ${path} returned invalid JSON`, { cause });
  }
}

export async function getProducts(): Promise<Product[]> {
  const data = await fetchData("/products");

  if (!Array.isArray(data) || !data.every(isProduct)) {
    throw new Error("Fake Store API /products returned invalid product data");
  }

  return data;
}

export async function getCategories(): Promise<string[]> {
  const data = await fetchData("/products/categories");

  if (!Array.isArray(data) || !data.every((item) => typeof item === "string")) {
    throw new Error("Fake Store API /products/categories returned invalid category data");
  }

  return data;
}
