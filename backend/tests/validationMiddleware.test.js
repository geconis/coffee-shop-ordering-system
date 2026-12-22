import { describe, it, expect, vi } from "vitest";
import middleware from "../src/middleware/validationMiddleware";

const { validateOrder } = middleware;

describe("Order Validation Middleware", () => {
  const createMocks = (body) => {
    const req = { body };

    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    };

    const next = vi.fn();

    return { req, res, next };
  };

  it("повинен пропускати замовлення з коректними даними", () => {
    const { req, res, next } = createMocks({
      items: [
        { menuItemId: 1, quantity: 2 },
      ],
    });

    validateOrder(req, res, next);

    expect(next).toHaveBeenCalledOnce();
    expect(res.status).not.toHaveBeenCalled();
  });

  it("повинен відхиляти замовлення з порожнім списком товарів", () => {
    const { req, res, next } = createMocks({
      items: [],
    });

    validateOrder(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      error: "Order must contain at least one item",
    });
    expect(next).not.toHaveBeenCalled();
  });
});
