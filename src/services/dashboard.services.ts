import { Prisma } from "../../generated/prisma/client";
import { prisma } from "../configs/prisma";
import ApiError from "../utils/ApiError";

type DateFilter = {
  gte?: Date;
  lte?: Date;
};

const buildDateFilter = (
  fromDate?: string,
  toDate?: string
): DateFilter | undefined => {
  const filter: DateFilter = {};

  if (fromDate) {
    const from = new Date(fromDate);
    if (Number.isNaN(from.getTime())) {
      throw new ApiError(422, "Invalid fromDate");
    }
    filter.gte = from;
  }

  if (toDate) {
    const to = new Date(toDate);
    if (Number.isNaN(to.getTime())) {
      throw new ApiError(422, "Invalid toDate");
    }
    filter.lte = to;
  }

  return Object.keys(filter).length ? filter : undefined;
};

const decimalToString = (value: Prisma.Decimal | null | undefined): string => {
  if (value == null) return "0";
  return value.toString();
};

const buildWhere = (dateFilter?: DateFilter) => ({
  deletedAt: null as null,
  ...(dateFilter ? { date: dateFilter } : {}),
});

const aggregateMonthlyTrends = (
  records: { date: Date; amount: Prisma.Decimal; type: string }[]
) => {
  const monthlyMap = new Map<
    string,
    {
      month: string;
      income: Prisma.Decimal;
      expense: Prisma.Decimal;
    }
  >();

  for (const record of records) {
    const month = record.date.toISOString().slice(0, 7);

    const current = monthlyMap.get(month) ?? {
      month,
      income: new Prisma.Decimal(0),
      expense: new Prisma.Decimal(0),
    };

    if (record.type === "INCOME") {
      current.income = current.income.add(record.amount);
    } else {
      current.expense = current.expense.add(record.amount);
    }

    monthlyMap.set(month, current);
  }

  return [...monthlyMap.values()].sort((a, b) =>
    a.month.localeCompare(b.month)
  );
};

export const getSummaryLogic = async (query: {
  fromDate?: string;
  toDate?: string;
  trendMonths?: string;
}) => {
  const dateFilter = buildDateFilter(query.fromDate, query.toDate);
  const where = buildWhere(dateFilter);

  const trendMonths = query.trendMonths ? Number(query.trendMonths) : 6;

  const trendStartDate = new Date();
  trendStartDate.setMonth(trendStartDate.getMonth() - trendMonths);
  const trendWhere = buildWhere({ gte: trendStartDate });

  const [incomeAgg, expenseAgg, categoryTotals, recentActivity, trendRecords] =
    await Promise.all([
      prisma.financialRecord.aggregate({
        where: { ...where, type: "INCOME" },
        _sum: { amount: true },
      }),
      prisma.financialRecord.aggregate({
        where: { ...where, type: "EXPENSE" },
        _sum: { amount: true },
      }),
      prisma.financialRecord.groupBy({
        by: ["category"],
        where,
        _sum: { amount: true },
        orderBy: {
          _sum: {
            amount: "desc",
          },
        },
      }),
      prisma.financialRecord.findMany({
        where,
        orderBy: { date: "desc" },
        take: 5,
        include: {
          createdBy: {
            select: { id: true, name: true, email: true },
          },
          updatedBy: {
            select: { id: true, name: true, email: true },
          },
        },
      }),
      prisma.financialRecord.findMany({
        where: trendWhere,
        select: {
          date: true,
          amount: true,
          type: true,
        },
      }),
    ]);

  const totalIncome = incomeAgg._sum.amount ?? new Prisma.Decimal(0);
  const totalExpenses = expenseAgg._sum.amount ?? new Prisma.Decimal(0);
  const netBalance = totalIncome.minus(totalExpenses);

  const formattedCategoryTotals = categoryTotals.map((item) => ({
    category: item.category,
    totalAmount: decimalToString(item._sum.amount),
  }));

  const monthlyTrends = aggregateMonthlyTrends(trendRecords).map((item) => ({
    month: item.month,
    income: item.income.toString(),
    expense: item.expense.toString(),
    net: item.income.minus(item.expense).toString(),
  }));

  return {
    totalIncome: totalIncome.toString(),
    totalExpenses: totalExpenses.toString(),
    netBalance: netBalance.toString(),
    categoryTotals: formattedCategoryTotals,
    recentActivity,
    monthlyTrends,
  };
};

export const getRecentActivityLogic = async (query: {
  fromDate?: string;
  toDate?: string;
}) => {
  const dateFilter = buildDateFilter(query.fromDate, query.toDate);
  const where = buildWhere(dateFilter);

  const records = await prisma.financialRecord.findMany({
    where,
    orderBy: { date: "desc" },
    take: 10,
    include: {
      createdBy: {
        select: { id: true, name: true, email: true },
      },
    },
  });

  return records;
};

export const getTrendsLogic = async (query: {
  fromDate?: string;
  toDate?: string;
  trendMonths?: string;
}) => {
  const dateFilter = buildDateFilter(query.fromDate, query.toDate);

  let where;
  if (dateFilter) {
    where = buildWhere(dateFilter);
  } else {
    const trendMonths = query.trendMonths ? Number(query.trendMonths) : 6;
    const trendStartDate = new Date();
    trendStartDate.setMonth(trendStartDate.getMonth() - trendMonths);
    where = buildWhere({ gte: trendStartDate });
  }

  const records = await prisma.financialRecord.findMany({
    where,
    select: {
      date: true,
      amount: true,
      type: true,
    },
  });

  return aggregateMonthlyTrends(records).map((item) => ({
    month: item.month,
    income: item.income.toString(),
    expense: item.expense.toString(),
    net: item.income.minus(item.expense).toString(),
  }));
};
