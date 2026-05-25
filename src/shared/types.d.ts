export interface QueryParams {
    pageSize?: string | undefined;
    search?: string | undefined;
    cursor?: string | undefined;
}

export type PropertyWithCaretaker = Prisma.PropertyGetPayload<{
    include: {
        caretaker: true;
    };
}>;
