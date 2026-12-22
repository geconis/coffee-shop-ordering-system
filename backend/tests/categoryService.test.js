import { describe, it, expect, vi } from "vitest";

const { createCategoryService } = await import("../src/services/categoryService");

describe("Category Service", () => {
  const createService = () => {
    const database = {
      category: {
        findMany: vi.fn(),
        create: vi.fn(),
        delete: vi.fn(),
      },
    };

    return {
      database,
      service: createCategoryService(database),
    };
  };

  it("повинен повернути список категорій", async () => {
    const { database, service } = createService();

    const categories = [
      { id: 2, name: "Холодні напої" },
      { id: 4, name: "Гарячі напої" },
    ];

    database.category.findMany.mockResolvedValue(categories);

    const result = await service.getAllCategories();

    expect(result).toEqual(categories);
    expect(database.category.findMany).toHaveBeenCalled();
  });

  it("повинен створити нову категорію", async () => {
    const { database, service } = createService();

    const newCategory = {
      id: 5,
      name: "Десерти",
    };

    database.category.create.mockResolvedValue(newCategory);

    const result = await service.createCategory("Десерти");

    expect(result).toEqual(newCategory);
    expect(database.category.create).toHaveBeenCalledWith({
      data: { name: "Десерти" },
    });
  });

  it("повинен видалити категорію за її ID", async () => {
    const { database, service } = createService();

    const deletedCategory = {
      id: 5,
      name: "Десерти",
    };

    database.category.delete.mockResolvedValue(deletedCategory);

    const result = await service.deleteCategory("5");

    expect(result).toEqual(deletedCategory);
    expect(database.category.delete).toHaveBeenCalledWith({
      where: { id: 5 },
    });
  });
});