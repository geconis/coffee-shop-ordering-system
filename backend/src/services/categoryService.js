const prisma = require("./prisma");

const createCategoryService = (database = prisma) => {
  const getAllCategories = async () => {
    return database.category.findMany({
      orderBy: {
        id: "asc",
      },
    });
  };

  const createCategory = async (name) => {
    return database.category.create({
      data: {
        name,
      },
    });
  };

  const deleteCategory = async (id) => {
    return database.category.delete({
      where: {
        id: Number(id),
      },
    });
  };

  const updateCategory = async (id, name) => {
    return database.category.update({
      where: {
        id: Number(id),
      },
      data: {
        name,
      },
    });
  };

  const patchCategory = async (id, data) => {
    return database.category.update({
      where: {
        id: Number(id),
      },
      data,
    });
  };

  return {
    getAllCategories,
    createCategory,
    deleteCategory,
    updateCategory,
    patchCategory,
  };
};

module.exports = {
  ...createCategoryService(),
  createCategoryService,
};