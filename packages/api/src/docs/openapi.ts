export const openApiSpec = {
  openapi: '3.0.0',
  info: {
    title: 'CNX School Pro API',
    version: '1.0.0',
    description: 'A comprehensive e-learning platform API with authentication, user management, and course functionality.',
    contact: {
      name: 'CNX School Pro Team',
      email: 'support@cnxschoolpro.com',
    },
    license: {
      name: 'MIT',
      url: 'https://opensource.org/licenses/MIT',
    },
  },
  servers: [
    {
      url: 'http://localhost:3003/api',
      description: 'Development server',
    },
    {
      url: 'https://api.cnxschoolpro.com/api',
      description: 'Production server',
    },
  ],
  tags: [
    {
      name: 'Health',
      description: 'Health check endpoints',
    },
    {
      name: 'Authentication',
      description: 'User authentication and authorization',
    },
    {
      name: 'Users',
      description: 'User management operations',
    },
    {
      name: 'Subjects',
      description: 'Subject management operations',
    },
    {
      name: 'Lessons',
      description: 'Lesson management operations',
    },
    {
      name: 'Roles',
      description: 'Role management operations',
    },
    {
      name: 'User Roles',
      description: 'User role assignment and management operations',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
    schemas: {
      User: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'Unique user identifier',
            example: 'user_123456789',
          },
          name: {
            type: 'string',
            description: 'User full name',
            example: 'John Doe',
          },
          email: {
            type: 'string',
            format: 'email',
            description: 'User email address',
            example: 'john.doe@example.com',
          },
          emailVerified: {
            type: 'boolean',
            description: 'Email verification status',
            example: true,
          },
          image: {
            type: 'string',
            format: 'uri',
            description: 'User profile image URL',
            example: 'https://example.com/avatar.jpg',
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'User creation timestamp',
            example: '2024-01-15T10:30:00Z',
          },
          updatedAt: {
            type: 'string',
            format: 'date-time',
            description: 'User last update timestamp',
            example: '2024-01-15T10:30:00Z',
          },
        },
        required: ['id', 'name', 'email', 'emailVerified', 'createdAt', 'updatedAt'],
      },
      SignUpRequest: {
        type: 'object',
        properties: {
          email: {
            type: 'string',
            format: 'email',
            description: 'User email address',
            example: 'john.doe@example.com',
          },
          name: {
            type: 'string',
            description: 'User full name',
            example: 'John Doe',
          },
          password: {
            type: 'string',
            format: 'password',
            description: 'User password',
            minLength: 8,
            example: 'SecurePassword123!',
          },
        },
        required: ['email', 'name', 'password'],
      },
      SignInRequest: {
        type: 'object',
        properties: {
          email: {
            type: 'string',
            format: 'email',
            description: 'User email address',
            example: 'john.doe@example.com',
          },
          password: {
            type: 'string',
            format: 'password',
            description: 'User password',
            example: 'SecurePassword123!',
          },
        },
        required: ['email', 'password'],
      },
      AuthResponse: {
        type: 'object',
        properties: {
          user: {
            $ref: '#/components/schemas/User',
          },
          session: {
            type: 'object',
            properties: {
              id: {
                type: 'string',
                description: 'Session identifier',
                example: 'session_123456789',
              },
              token: {
                type: 'string',
                description: 'Session token',
                example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
              },
              expiresAt: {
                type: 'string',
                format: 'date-time',
                description: 'Session expiration timestamp',
                example: '2024-01-22T10:30:00Z',
              },
            },
            required: ['id', 'token', 'expiresAt'],
          },
        },
        required: ['user', 'session'],
      },
      Error: {
        type: 'object',
        properties: {
          error: {
            type: 'string',
            description: 'Error message',
            example: 'Invalid credentials',
          },
          code: {
            type: 'string',
            description: 'Error code',
            example: 'INVALID_CREDENTIALS',
          },
          message: {
            type: 'string',
            description: 'Detailed error message',
            example: 'The provided credentials are invalid',
          },
        },
        required: ['error'],
      },
      HealthResponse: {
        type: 'object',
        properties: {
          status: {
            type: 'string',
            description: 'Service status',
            example: 'ok',
          },
          timestamp: {
            type: 'string',
            format: 'date-time',
            description: 'Current timestamp',
            example: '2024-01-15T10:30:00Z',
          },
          uptime: {
            type: 'number',
            description: 'Server uptime in seconds',
            example: 3600,
          },
        },
        required: ['status', 'timestamp', 'uptime'],
      },
      ApiInfo: {
        type: 'object',
        properties: {
          message: {
            type: 'string',
            description: 'Welcome message',
            example: 'Welcome to the cnx-school-pro API',
          },
          version: {
            type: 'string',
            description: 'API version',
            example: '1.0.0',
          },
          endpoints: {
            type: 'object',
            properties: {
              health: {
                type: 'string',
                example: '/health',
              },
              auth: {
                type: 'string',
                example: '/auth',
              },
              users: {
                type: 'string',
                example: '/users',
              },
              subjects: {
                type: 'string',
                example: '/subjects',
              },
              lessons: {
                type: 'string',
                example: '/lessons',
              },
              roles: {
                type: 'string',
                example: '/roles',
              },
              userRoles: {
                type: 'string',
                example: '/user-roles',
              },
            },
          },
        },
        required: ['message', 'version', 'endpoints'],
      },
      Subject: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'Unique subject identifier',
            example: 'subj_123456789',
          },
          name: {
            type: 'string',
            description: 'Subject name',
            example: 'Mathematics',
          },
          code: {
            type: 'string',
            description: 'Subject code',
            example: 'MTH',
          },
          description: {
            type: 'string',
            description: 'Subject description',
            example: 'Core mathematics curriculum',
          },
          isActive: {
            type: 'boolean',
            description: 'Whether the subject is active',
            example: true,
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'Subject creation timestamp',
            example: '2024-01-15T10:30:00Z',
          },
          updatedAt: {
            type: 'string',
            format: 'date-time',
            description: 'Subject last update timestamp',
            example: '2024-01-15T10:30:00Z',
          },
        },
        required: ['id', 'name', 'code', 'isActive', 'createdAt', 'updatedAt'],
      },
      Lesson: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'Unique lesson identifier',
            example: 'lesson_123456789',
          },
          subjectId: {
            type: 'string',
            description: 'Subject ID this lesson belongs to',
            example: 'subj_123456789',
          },
          title: {
            type: 'string',
            description: 'Lesson title',
            example: 'Introduction to Algebra',
          },
          description: {
            type: 'string',
            description: 'Lesson description',
            example: 'Basic concepts of algebraic expressions',
          },
          order: {
            type: 'integer',
            description: 'Order of lesson in the subject',
            example: 1,
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'Lesson creation timestamp',
            example: '2024-01-15T10:30:00Z',
          },
          updatedAt: {
            type: 'string',
            format: 'date-time',
            description: 'Lesson last update timestamp',
            example: '2024-01-15T10:30:00Z',
          },
          subject: {
            type: 'object',
            properties: {
              id: {
                type: 'string',
                example: 'subj_123456789',
              },
              name: {
                type: 'string',
                example: 'Mathematics',
              },
              code: {
                type: 'string',
                example: 'MTH',
              },
            },
          },
        },
        required: ['id', 'subjectId', 'title', 'order', 'createdAt', 'updatedAt'],
      },
      Role: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'Unique role identifier',
            example: 'role_123456789',
          },
          name: {
            type: 'string',
            description: 'Role name',
            example: 'student',
          },
          description: {
            type: 'string',
            description: 'Role description',
            example: 'Student role with basic permissions',
          },
          isActive: {
            type: 'boolean',
            description: 'Whether this is the user\'s active role',
            example: true,
          },
        },
        required: ['id', 'name'],
      },
      SubjectCreateRequest: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Subject name',
            example: 'Mathematics',
          },
          code: {
            type: 'string',
            description: 'Subject code',
            example: 'MTH',
          },
          description: {
            type: 'string',
            description: 'Subject description',
            example: 'Core mathematics curriculum',
          },
        },
        required: ['name', 'code'],
      },
      LessonCreateRequest: {
        type: 'object',
        properties: {
          subjectId: {
            type: 'string',
            description: 'Subject ID',
            example: 'subj_123456789',
          },
          title: {
            type: 'string',
            description: 'Lesson title',
            example: 'Introduction to Algebra',
          },
          description: {
            type: 'string',
            description: 'Lesson description',
            example: 'Basic concepts of algebraic expressions',
          },
          order: {
            type: 'integer',
            description: 'Order of lesson in the subject',
            example: 1,
          },
        },
        required: ['subjectId', 'title'],
      },
      LessonReorderRequest: {
        type: 'object',
        properties: {
          lessonOrders: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                lessonId: {
                  type: 'string',
                  example: 'lesson_123456789',
                },
                order: {
                  type: 'integer',
                  example: 1,
                },
              },
              required: ['lessonId', 'order'],
            },
          },
        },
        required: ['lessonOrders'],
      },
      RoleSetActiveRequest: {
        type: 'object',
        properties: {
          roleId: {
            type: 'string',
            description: 'Role ID to set as active',
            example: 'role_123456789',
          },
        },
        required: ['roleId'],
      },
      UserRole: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'Unique user role assignment identifier',
            example: 'user_role_123456789',
          },
          userId: {
            type: 'string',
            description: 'User ID',
            example: 'user_123456789',
          },
          roleId: {
            type: 'string',
            description: 'Role ID',
            example: 'role_123456789',
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'User role assignment creation timestamp',
            example: '2024-01-15T10:30:00Z',
          },
          updatedAt: {
            type: 'string',
            format: 'date-time',
            description: 'User role assignment last update timestamp',
            example: '2024-01-15T10:30:00Z',
          },
          user: {
            type: 'object',
            properties: {
              id: {
                type: 'string',
                example: 'user_123456789',
              },
              name: {
                type: 'string',
                example: 'John Doe',
              },
              email: {
                type: 'string',
                example: 'john.doe@example.com',
              },
            },
          },
          role: {
            type: 'object',
            properties: {
              id: {
                type: 'string',
                example: 'role_123456789',
              },
              name: {
                type: 'string',
                example: 'student',
              },
              description: {
                type: 'string',
                example: 'Student role with basic permissions',
              },
            },
          },
        },
        required: ['id', 'userId', 'roleId', 'createdAt', 'updatedAt'],
      },
      UserRoleAssignRequest: {
        type: 'object',
        properties: {
          userId: {
            type: 'string',
            description: 'User ID to assign role to',
            example: 'user_123456789',
          },
          roleId: {
            type: 'string',
            description: 'Role ID to assign',
            example: 'role_123456789',
          },
        },
        required: ['userId', 'roleId'],
      },
      UserRoleRemoveRequest: {
        type: 'object',
        properties: {
          userId: {
            type: 'string',
            description: 'User ID to remove role from',
            example: 'user_123456789',
          },
          roleId: {
            type: 'string',
            description: 'Role ID to remove',
            example: 'role_123456789',
          },
        },
        required: ['userId', 'roleId'],
      },
      UserRoleBulkAssignRequest: {
        type: 'object',
        properties: {
          userId: {
            type: 'string',
            description: 'User ID to assign roles to',
            example: 'user_123456789',
          },
          roleIds: {
            type: 'array',
            items: {
              type: 'string',
            },
            description: 'Array of role IDs to assign',
            example: ['role_123456789', 'role_987654321'],
          },
        },
        required: ['userId', 'roleIds'],
      },
    },
  },
  paths: {
    '/': {
      get: {
        tags: ['Health'],
        summary: 'Get API information',
        description: 'Returns basic information about the API and available endpoints',
        responses: {
          '200': {
            description: 'API information',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ApiInfo',
                },
              },
            },
          },
        },
      },
    },
    '/health': {
      get: {
        tags: ['Health'],
        summary: 'Health check',
        description: 'Returns the health status of the API service',
        responses: {
          '200': {
            description: 'Service is healthy',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/HealthResponse',
                },
              },
            },
          },
        },
      },
    },
    '/auth/sign-up/email': {
      post: {
        tags: ['Authentication'],
        summary: 'Sign up with email',
        description: 'Create a new user account with email and password',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/SignUpRequest',
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'User created successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/AuthResponse',
                },
              },
            },
          },
          '400': {
            description: 'Bad request - validation error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
          '409': {
            description: 'Conflict - user already exists',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
        },
      },
    },
    '/auth/sign-in/email': {
      post: {
        tags: ['Authentication'],
        summary: 'Sign in with email',
        description: 'Authenticate user with email and password',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/SignInRequest',
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Authentication successful',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/AuthResponse',
                },
              },
            },
          },
          '400': {
            description: 'Bad request - validation error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized - invalid credentials',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
        },
      },
    },
    '/auth/sign-out': {
      post: {
        tags: ['Authentication'],
        summary: 'Sign out',
        description: 'Sign out the current user and invalidate session',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Sign out successful',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    message: {
                      type: 'string',
                      example: 'Signed out successfully',
                    },
                  },
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized - no valid session',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
        },
      },
    },
    '/users/me': {
      get: {
        tags: ['Users'],
        summary: 'Get current user',
        description: 'Get the profile information of the currently authenticated user',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'User profile retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    user: {
                      $ref: '#/components/schemas/User',
                    },
                  },
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
        },
      },
    },
    '/users/{id}': {
      get: {
        tags: ['Users'],
        summary: 'Get user by ID',
        description: 'Get user profile information by user ID',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            description: 'User ID',
            schema: {
              type: 'string',
            },
            example: 'user_123456789',
          },
        ],
        responses: {
          '200': {
            description: 'User profile retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    user: {
                      $ref: '#/components/schemas/User',
                    },
                  },
                },
              },
            },
          },
          '400': {
            description: 'Bad request - invalid user ID',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
          '404': {
            description: 'User not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
        },
      },
      put: {
        tags: ['Users'],
        summary: 'Update user',
        description: 'Update user profile information (name and email)',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            description: 'User ID',
            schema: {
              type: 'string',
            },
            example: 'user_123456789',
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: {
                    type: 'string',
                    description: 'Updated user name',
                    example: 'John Smith',
                  },
                  email: {
                    type: 'string',
                    format: 'email',
                    description: 'Updated user email',
                    example: 'john.smith@example.com',
                  },
                },
                required: ['name', 'email'],
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'User updated successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    user: {
                      $ref: '#/components/schemas/User',
                    },
                  },
                },
              },
            },
          },
          '400': {
            description: 'Bad request - invalid input',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
          '403': {
            description: 'Forbidden - can only update own profile',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
          '404': {
            description: 'User not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
        },
      },
    },
    // SUBJECTS ENDPOINTS
    '/subjects': {
      get: {
        tags: ['Subjects'],
        summary: 'Get all subjects',
        description: 'Retrieve all active subjects',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Subjects retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    data: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/Subject' },
                    },
                    message: { type: 'string', example: 'Subjects retrieved successfully' },
                  },
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
      post: {
        tags: ['Subjects'],
        summary: 'Create new subject',
        description: 'Create a new subject (Admin only)',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/SubjectCreateRequest' },
            },
          },
        },
        responses: {
          '201': {
            description: 'Subject created successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    data: { $ref: '#/components/schemas/Subject' },
                    message: { type: 'string', example: 'Subject created successfully' },
                  },
                },
              },
            },
          },
          '400': {
            description: 'Bad request - validation error',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '403': {
            description: 'Forbidden - admin access required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '409': {
            description: 'Conflict - subject code already exists',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
    },
    '/subjects/{id}': {
      get: {
        tags: ['Subjects'],
        summary: 'Get subject by ID',
        description: 'Retrieve a specific subject by ID',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Subject ID',
            schema: { type: 'string' },
            example: 'subj_123456789',
          },
        ],
        responses: {
          '200': {
            description: 'Subject retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    data: { $ref: '#/components/schemas/Subject' },
                    message: { type: 'string', example: 'Subject retrieved successfully' },
                  },
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '404': {
            description: 'Subject not found',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
      put: {
        tags: ['Subjects'],
        summary: 'Update subject',
        description: 'Update a subject (Admin only)',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Subject ID',
            schema: { type: 'string' },
            example: 'subj_123456789',
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/SubjectCreateRequest' },
            },
          },
        },
        responses: {
          '200': {
            description: 'Subject updated successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    data: { $ref: '#/components/schemas/Subject' },
                    message: { type: 'string', example: 'Subject updated successfully' },
                  },
                },
              },
            },
          },
          '400': {
            description: 'Bad request - validation error',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '403': {
            description: 'Forbidden - admin access required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '404': {
            description: 'Subject not found',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '409': {
            description: 'Conflict - subject code already exists',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
      delete: {
        tags: ['Subjects'],
        summary: 'Delete subject',
        description: 'Soft delete a subject (Admin only)',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Subject ID',
            schema: { type: 'string' },
            example: 'subj_123456789',
          },
        ],
        responses: {
          '200': {
            description: 'Subject deleted successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    message: { type: 'string', example: 'Subject deleted successfully' },
                  },
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '403': {
            description: 'Forbidden - admin access required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '404': {
            description: 'Subject not found',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
    },
    '/subjects/{id}/lessons': {
      get: {
        tags: ['Subjects'],
        summary: 'Get subject with lessons',
        description: 'Retrieve a subject and all its lessons',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Subject ID',
            schema: { type: 'string' },
            example: 'subj_123456789',
          },
        ],
        responses: {
          '200': {
            description: 'Subject with lessons retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    data: {
                      type: 'object',
                      properties: {
                        subject: { $ref: '#/components/schemas/Subject' },
                        lessons: {
                          type: 'array',
                          items: { $ref: '#/components/schemas/Lesson' },
                        },
                      },
                    },
                    message: { type: 'string', example: 'Subject with lessons retrieved successfully' },
                  },
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '404': {
            description: 'Subject not found',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
    },
    // LESSONS ENDPOINTS
    '/lessons': {
      get: {
        tags: ['Lessons'],
        summary: 'Get all lessons',
        description: 'Retrieve all lessons with subject information',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Lessons retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    data: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/Lesson' },
                    },
                    message: { type: 'string', example: 'Lessons retrieved successfully' },
                  },
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
      post: {
        tags: ['Lessons'],
        summary: 'Create new lesson',
        description: 'Create a new lesson (Instructor or Admin only)',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/LessonCreateRequest' },
            },
          },
        },
        responses: {
          '201': {
            description: 'Lesson created successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    data: { $ref: '#/components/schemas/Lesson' },
                    message: { type: 'string', example: 'Lesson created successfully' },
                  },
                },
              },
            },
          },
          '400': {
            description: 'Bad request - validation error',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '403': {
            description: 'Forbidden - instructor or admin access required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '404': {
            description: 'Subject not found',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
    },
    '/lessons/subject/{subjectId}': {
      get: {
        tags: ['Lessons'],
        summary: 'Get lessons by subject',
        description: 'Retrieve all lessons for a specific subject',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'subjectId',
            in: 'path',
            required: true,
            description: 'Subject ID',
            schema: { type: 'string' },
            example: 'subj_123456789',
          },
        ],
        responses: {
          '200': {
            description: 'Subject lessons retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    data: {
                      type: 'object',
                      properties: {
                        subject: { $ref: '#/components/schemas/Subject' },
                        lessons: {
                          type: 'array',
                          items: { $ref: '#/components/schemas/Lesson' },
                        },
                      },
                    },
                    message: { type: 'string', example: 'Subject lessons retrieved successfully' },
                  },
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '404': {
            description: 'Subject not found',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
    },
    '/lessons/{id}': {
      get: {
        tags: ['Lessons'],
        summary: 'Get lesson by ID',
        description: 'Retrieve a specific lesson by ID',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Lesson ID',
            schema: { type: 'string' },
            example: 'lesson_123456789',
          },
        ],
        responses: {
          '200': {
            description: 'Lesson retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    data: { $ref: '#/components/schemas/Lesson' },
                    message: { type: 'string', example: 'Lesson retrieved successfully' },
                  },
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '404': {
            description: 'Lesson not found',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
      put: {
        tags: ['Lessons'],
        summary: 'Update lesson',
        description: 'Update a lesson (Instructor or Admin only)',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Lesson ID',
            schema: { type: 'string' },
            example: 'lesson_123456789',
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/LessonCreateRequest' },
            },
          },
        },
        responses: {
          '200': {
            description: 'Lesson updated successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    data: { $ref: '#/components/schemas/Lesson' },
                    message: { type: 'string', example: 'Lesson updated successfully' },
                  },
                },
              },
            },
          },
          '400': {
            description: 'Bad request - validation error',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '403': {
            description: 'Forbidden - instructor or admin access required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '404': {
            description: 'Lesson not found',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
      delete: {
        tags: ['Lessons'],
        summary: 'Delete lesson',
        description: 'Delete a lesson (Admin only)',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Lesson ID',
            schema: { type: 'string' },
            example: 'lesson_123456789',
          },
        ],
        responses: {
          '200': {
            description: 'Lesson deleted successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    message: { type: 'string', example: 'Lesson deleted successfully' },
                  },
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '403': {
            description: 'Forbidden - admin access required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '404': {
            description: 'Lesson not found',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
    },
    '/lessons/reorder/{subjectId}': {
      put: {
        tags: ['Lessons'],
        summary: 'Reorder lessons',
        description: 'Reorder lessons within a subject (Instructor or Admin only)',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'subjectId',
            in: 'path',
            required: true,
            description: 'Subject ID',
            schema: { type: 'string' },
            example: 'subj_123456789',
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/LessonReorderRequest' },
            },
          },
        },
        responses: {
          '200': {
            description: 'Lessons reordered successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    message: { type: 'string', example: 'Lessons reordered successfully' },
                  },
                },
              },
            },
          },
          '400': {
            description: 'Bad request - validation error',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '403': {
            description: 'Forbidden - instructor or admin access required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '404': {
            description: 'Subject not found',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
    },
    // ROLES ENDPOINTS
    '/roles/my-roles': {
      get: {
        tags: ['Roles'],
        summary: 'Get user roles',
        description: 'Get user\'s available roles and current active role',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'User roles retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    data: {
                      type: 'object',
                      properties: {
                        availableRoles: {
                          type: 'array',
                          items: { $ref: '#/components/schemas/Role' },
                        },
                        activeRole: { $ref: '#/components/schemas/Role' },
                      },
                    },
                    message: { type: 'string', example: 'User roles retrieved successfully' },
                  },
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
    },
    '/roles/active': {
      get: {
        tags: ['Roles'],
        summary: 'Get active role',
        description: 'Get user\'s current active role',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Active role retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    data: { $ref: '#/components/schemas/Role' },
                    message: { type: 'string', example: 'Active role retrieved successfully' },
                  },
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '404': {
            description: 'No active role set',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
    },
    '/roles/set-active': {
      post: {
        tags: ['Roles'],
        summary: 'Set active role',
        description: 'Set user\'s active role',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/RoleSetActiveRequest' },
            },
          },
        },
        responses: {
          '200': {
            description: 'Active role set successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    data: { $ref: '#/components/schemas/Role' },
                    message: { type: 'string', example: 'Active role set successfully' },
                  },
                },
              },
            },
          },
          '400': {
            description: 'Bad request - validation error or user does not have this role',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
    },
    '/roles/set-default': {
      post: {
        tags: ['Roles'],
        summary: 'Set default role',
        description: 'Set default role for user (useful for first-time login)',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Default role set successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    data: { $ref: '#/components/schemas/Role' },
                    message: { type: 'string', example: 'Default role set successfully' },
                  },
                },
              },
            },
          },
          '400': {
            description: 'Bad request - user may not have any roles assigned',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
    },
    // USER ROLES ENDPOINTS
    '/user-roles': {
      get: {
        tags: ['User Roles'],
        summary: 'Get all user roles',
        description: 'Retrieve all user role assignments (Admin only)',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'User roles retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    data: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/UserRole' },
                    },
                    message: { type: 'string', example: 'User roles retrieved successfully' },
                  },
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '403': {
            description: 'Forbidden - admin access required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
    },
    '/user-roles/user/{userId}': {
      get: {
        tags: ['User Roles'],
        summary: 'Get user roles by user ID',
        description: 'Retrieve all roles assigned to a specific user (Admin only)',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'userId',
            in: 'path',
            required: true,
            description: 'User ID',
            schema: { type: 'string' },
            example: 'user_123456789',
          },
        ],
        responses: {
          '200': {
            description: 'User roles retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    data: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/UserRole' },
                    },
                    message: { type: 'string', example: 'User roles retrieved successfully' },
                  },
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '403': {
            description: 'Forbidden - admin access required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
    },
    '/user-roles/my-roles': {
      get: {
        tags: ['User Roles'],
        summary: 'Get my user roles',
        description: 'Retrieve current user\'s assigned roles',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'My roles retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    data: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/UserRole' },
                    },
                    message: { type: 'string', example: 'My roles retrieved successfully' },
                  },
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
    },
    '/user-roles/assign': {
      post: {
        tags: ['User Roles'],
        summary: 'Assign role to user',
        description: 'Assign a role to a user (Admin only)',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/UserRoleAssignRequest' },
            },
          },
        },
        responses: {
          '201': {
            description: 'Role assigned to user successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    data: { $ref: '#/components/schemas/UserRole' },
                    message: { type: 'string', example: 'Role assigned to user successfully' },
                  },
                },
              },
            },
          },
          '400': {
            description: 'Bad request - validation error',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '403': {
            description: 'Forbidden - admin access required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '404': {
            description: 'User or role not found',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '409': {
            description: 'Conflict - user already has this role',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
    },
    '/user-roles/remove': {
      delete: {
        tags: ['User Roles'],
        summary: 'Remove role from user',
        description: 'Remove a role from a user (Admin only)',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/UserRoleRemoveRequest' },
            },
          },
        },
        responses: {
          '200': {
            description: 'Role removed from user successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    message: { type: 'string', example: 'Role removed from user successfully' },
                  },
                },
              },
            },
          },
          '400': {
            description: 'Bad request - validation error',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '403': {
            description: 'Forbidden - admin access required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '404': {
            description: 'User role assignment not found',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
    },
    '/user-roles/my-roles/{roleId}': {
      delete: {
        tags: ['User Roles'],
        summary: 'Remove my role',
        description: 'Remove a role from current user',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'roleId',
            in: 'path',
            required: true,
            description: 'Role ID to remove',
            schema: { type: 'string' },
            example: 'role_123456789',
          },
        ],
        responses: {
          '200': {
            description: 'Role removed successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    message: { type: 'string', example: 'Role removed successfully' },
                  },
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '404': {
            description: 'You do not have this role',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
    },
    '/user-roles/bulk-assign': {
      post: {
        tags: ['User Roles'],
        summary: 'Bulk assign roles to user',
        description: 'Assign multiple roles to a user at once (Admin only)',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/UserRoleBulkAssignRequest' },
            },
          },
        },
        responses: {
          '201': {
            description: 'Roles assigned to user successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    data: {
                      type: 'object',
                      properties: {
                        assignedRoles: {
                          type: 'array',
                          items: { type: 'string' },
                        },
                        totalAssigned: { type: 'integer' },
                      },
                    },
                    message: { type: 'string', example: 'Roles assigned to user successfully' },
                  },
                },
              },
            },
          },
          '400': {
            description: 'Bad request - validation error',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '401': {
            description: 'Unauthorized - authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '403': {
            description: 'Forbidden - admin access required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '404': {
            description: 'User not found or one or more roles not found',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
          '409': {
            description: 'Conflict - user already has all specified roles',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
    },
  },
};
