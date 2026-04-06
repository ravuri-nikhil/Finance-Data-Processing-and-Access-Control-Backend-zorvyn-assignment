import { prisma } from "../configs/prisma";
import ApiError from "../utils/ApiError";

export const createRecordLogic = async (data: any, userId: string) => {
  const existing = await prisma.financialRecord.findFirst({
    where: {
      amount: data.amount,
      date: data.date,
      type: data.type,
      category: data.category,
      createdById: userId,
      deletedAt: null,
    },
  });

  if (existing) {
    throw new ApiError(409, "Duplicate record detected");
  }
  return prisma.financialRecord.create({
    data: {
      ...data,
      createdById: userId,
    },
  });
};

export const getRecordsLogic = async (query: any) => {
  const {
    page = "1",
    limit = "10",
    type,
    category,
    fromDate,
    toDate,
    minAmount,
    maxAmount,
    search,
    sortBy = "date",
    sortOrder = "desc",
  } = query;

  const pageNum = Number(page);
  const limitNum = Number(limit);
  const skip = (pageNum - 1) * limitNum;

  const where: any = {
    deletedAt: null,
  };

  if (type) where.type = type;
  if (category) {
    where.category = {
      equals: category,
      mode: "insensitive",
    };
  }

  if (fromDate || toDate) {
    where.date = {};
    if (fromDate) where.date.gte = new Date(fromDate);
    if (toDate) where.date.lte = new Date(toDate);
  }

  if (minAmount || maxAmount) {
    where.amount = {};
    if (minAmount) where.amount.gte = Number(minAmount);
    if (maxAmount) where.amount.lte = Number(maxAmount);
  }

  if (search) {
    where.notes = {
      contains: search,
      mode: "insensitive",
    };
  }

  const [records, total] = await Promise.all([
    prisma.financialRecord.findMany({
      where,
      skip,
      take: limitNum,
      orderBy: { [sortBy]: sortOrder },
      include: {
        createdBy: {
          select: { id: true, name: true, email: true },
        },
        updatedBy: {
          select: { id: true, name: true, email: true },
        },
      },
    }),
    prisma.financialRecord.count({ where }),
  ]);

  return {
    records,
    total,
    page: pageNum,
    limit: limitNum,
    totalPages: Math.ceil(total / limitNum),
  };
};

export const getRecordByIdLogic = async (id: string) => {
  const record = await prisma.financialRecord.findFirst({
    where: {
      id,
      deletedAt: null,
    },
  });

  if (!record) {
    throw new ApiError(404, "Record not found");
  }

  return record;
};

export const updateRecordLogic = async (
  id: string,
  data: any,
  userId: string
) => {
  const record = await prisma.financialRecord.findFirst({
    where: { id, deletedAt: null },
  });

  if (!record) {
    throw new ApiError(404, "Record not found");
  }

  return prisma.financialRecord.update({
    where: { id },
    data: {
      ...data,
      updatedById: userId,
    },
  });
};

export const deleteRecordLogic = async (id: string) => {
  const record = await prisma.financialRecord.findFirst({
    where: { id, deletedAt: null },
  });

  if (!record) {
    throw new ApiError(404, "Record not found");
  }

  return prisma.financialRecord.update({
    where: { id },
    data: {
      deletedAt: new Date(),
    },
  });
};
