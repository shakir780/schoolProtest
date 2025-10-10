import { relations } from 'drizzle-orm';
import { boolean, integer, pgTable, text, timestamp, varchar } from 'drizzle-orm/pg-core';

// -------------- STATES --------------
export const states = pgTable('states', {
  id: text('id').primaryKey(),
  name: text('name').notNull().unique(),
  code: text('code').notNull().unique(), // e.g., 'AB' for Abia
  capital: text('capital').notNull(),
  region: text('region').notNull(), // North Central, North East, North West, South East, South South, South West
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// -------------- LGA --------------
export const lga = pgTable('lga', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  stateId: text('state_id').notNull().references(() => states.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// -------------- USER (BETTER AUTH) --------------
export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull().default(''),
  email: text('email').notNull().unique(),
  emailVerified: boolean('email_verified').notNull().default(false),
  image: text('image'),
  firstName: text('first_name'),
  lastName: text('last_name'),
  otherNames: text('other_names'),
  gender: text('gender'),
  phone: text('phone'),
  stateId: text('state_id').references(() => states.id),
  lgaId: text('lga_id').references(() => lga.id),
  currentEducation: text('current_education'), // Primary | Secondary | None
  schoolName: text('school_name'),
  activeRoleId: text('active_role_id').references(() => roles.id), // Currently active role
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// -------------- SESSION (BETTER AUTH) --------------
export const session = pgTable('session', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  token: varchar('token', { length: 255 }).notNull().unique(),
  ipAddress: text('ip_address'),
  userAgent: text('user_agent'),
  expiresAt: timestamp('expires_at').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// -------------- ACCOUNT (BETTER AUTH) (FOR OAUTH PROVIDERS) --------------
export const account = pgTable('account', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  accountId: text('account_id').notNull(),
  providerId: text('provider_id').notNull(),
  accessToken: text('access_token'),
  refreshToken: text('refresh_token'),
  idToken: text('id_token'),
  accessTokenExpiresAt: timestamp('access_token_expires_at'),
  refreshTokenExpiresAt: timestamp('refresh_token_expires_at'),
  scope: text('scope'),
  password: text('password'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// -------------- VERIFICATION (BETTER AUTH) --------------
export const verification = pgTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// -------------- ROLES --------------
export const roles = pgTable('roles', {
  id: text('id').primaryKey(),
  name: text('name').notNull().unique(), // student, instructor, admin
  description: text('description'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// -------------- USER ROLES (MANY-TO-MANY) --------------
export const userRoles = pgTable('user_roles', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  roleId: text('role_id').notNull().references(() => roles.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// -------------- PERMISSIONS --------------
export const permissions = pgTable('permissions', {
  id: text('id').primaryKey(),
  name: text('name').notNull().unique(), // e.g., 'create_course', 'view_grades', 'manage_users'
  description: text('description'),
  resource: text('resource').notNull(), // e.g., 'courses', 'users', 'grades'
  action: text('action').notNull(), // e.g., 'create', 'read', 'update', 'delete'
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// -------------- ROLE PERMISSIONS (MANY-TO-MANY) --------------
export const rolePermissions = pgTable('role_permissions', {
  id: text('id').primaryKey(),
  roleId: text('role_id').notNull().references(() => roles.id, { onDelete: 'cascade' }),
  permissionId: text('permission_id').notNull().references(() => permissions.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// -------------- CLASSROOMS --------------
export const classrooms = pgTable('classrooms', {
  id: text('id').primaryKey(),
  name: text('name').notNull(), // e.g., "JSS1", "SS2", "SS3", "GRADE 1"
  description: text('description'),
  classRules: text('class_rules'),
  isActive: boolean('is_active').notNull().default(true),
  instructorId: text('instructor_id').references(() => user.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// -------------- SUBJECTS --------------
export const subjects = pgTable('subjects', {
  id: text('id').primaryKey(),
  name: text('name').notNull(), // e.g., "Mathematics", "English Language"
  code: text('code').notNull().unique(), // e.g., "MTH", "ENG"
  description: text('description'),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// -------------- LESSONS --------------
export const lessons = pgTable('lessons', {
  id: text('id').primaryKey(),
  subjectId: text('subject_id').notNull().references(() => subjects.id, { onDelete: 'cascade' }),
  title: text('title').notNull(), // e.g., "Lesson 1", "Lesson 2"
  description: text('description'),
  order: integer('order').notNull().default(0), // Order of lessons in the subject
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// -------------- CLASSROOM SUBJECTS --------------
export const classroomSubjects = pgTable('classroom_subjects', {
  id: text('id').primaryKey(),
  classroomId: text('classroom_id').notNull().references(() => classrooms.id, { onDelete: 'cascade' }),
  subjectId: text('subject_id').notNull().references(() => subjects.id, { onDelete: 'cascade' }),
  order: integer('order').notNull().default(0), // Order of subjects in the classroom
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// Define relations
export const statesRelations = relations(states, ({ many }) => ({
  lgas: many(lga),
  users: many(user),
}));

export const lgaRelations = relations(lga, ({ one, many }) => ({
  state: one(states, {
    fields: [lga.stateId],
    references: [states.id],
  }),
  users: many(user),
}));

export const userRelations = relations(user, ({ many, one }) => ({
  session: many(session),
  account: many(account),
  state: one(states, {
    fields: [user.stateId],
    references: [states.id],
  }),
  lga: one(lga, {
    fields: [user.lgaId],
    references: [lga.id],
  }),
  userRoles: many(userRoles),
  activeRole: one(roles, {
    fields: [user.activeRoleId],
    references: [roles.id],
  }),
}));

export const sessionRelations = relations(session, ({ one }) => ({
  user: one(user, {
    fields: [session.userId],
    references: [user.id],
  }),
}));

export const accountRelations = relations(account, ({ one }) => ({
  user: one(user, {
    fields: [account.userId],
    references: [user.id],
  }),
}));

// Role-based relations
export const rolesRelations = relations(roles, ({ many }) => ({
  userRoles: many(userRoles),
  rolePermissions: many(rolePermissions),
}));

export const userRolesRelations = relations(userRoles, ({ one }) => ({
  user: one(user, {
    fields: [userRoles.userId],
    references: [user.id],
  }),
  role: one(roles, {
    fields: [userRoles.roleId],
    references: [roles.id],
  }),
}));

export const permissionsRelations = relations(permissions, ({ many }) => ({
  rolePermissions: many(rolePermissions),
}));

export const rolePermissionsRelations = relations(rolePermissions, ({ one }) => ({
  role: one(roles, {
    fields: [rolePermissions.roleId],
    references: [roles.id],
  }),
  permission: one(permissions, {
    fields: [rolePermissions.permissionId],
    references: [permissions.id],
  }),
}));

// Classroom relations
export const classroomsRelations = relations(classrooms, ({ one, many }) => ({
  instructor: one(user, {
    fields: [classrooms.instructorId],
    references: [user.id],
  }),
  classroomSubjects: many(classroomSubjects),
}));

// Subject relations
export const subjectsRelations = relations(subjects, ({ many }) => ({
  lessons: many(lessons),
  classroomSubjects: many(classroomSubjects),
}));

// Lesson relations
export const lessonsRelations = relations(lessons, ({ one }) => ({
  subject: one(subjects, {
    fields: [lessons.subjectId],
    references: [subjects.id],
  }),
}));

// Classroom-Subject relations
export const classroomSubjectsRelations = relations(classroomSubjects, ({ one }) => ({
  classroom: one(classrooms, {
    fields: [classroomSubjects.classroomId],
    references: [classrooms.id],
  }),
  subject: one(subjects, {
    fields: [classroomSubjects.subjectId],
    references: [subjects.id],
  }),
}));