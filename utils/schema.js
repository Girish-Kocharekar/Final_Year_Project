import { integer, text } from "drizzle-orm/gel-core";
import { pgTable, serial, varchar } from "drizzle-orm/pg-core";

export const MockInterview = pgTable('mockInterview',{
    id:serial('id').primaryKey(),
    mockId:text('mockId').notNull(),
    jsonMockResp:text('jsonMockResp').notNull(),
    jobPosition:text('jobPosition').notNull(),
    jobDesc:text('jobDesc').notNull(),
    jobExperience:text('jobExperience').notNull(),
    createdBy:text('createdBy').notNull(),
    createdAt:varchar('createdAt')  
})


export const UserAnswer=pgTable('userAnswer',{
    id:serial('id').primaryKey(),
    mockIdRef:text('mockId').notNull(),
    question:text('question').notNull(),
    correctAns:text('correctAns'),
    userAns:text('userAns'),
    feedback:text('feedback'),
    rating:integer('rating'),
    userEmail:varchar('userEmail'),
    createdAt:varchar('createdAt')
})