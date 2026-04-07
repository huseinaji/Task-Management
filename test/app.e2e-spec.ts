import { Test, TestingModule } from '@nestjs/testing';
import { ExecutionContext, HttpStatus, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';
import { AuthGuard } from '@nestjs/passport';

async function createAppWithRole(role: string, id: number) {
  const moduleFixture: TestingModule = await Test.createTestingModule({
    imports: [AppModule],
  })
    .overrideGuard(AuthGuard('jwt'))
    .useValue({
      canActivate: (context: ExecutionContext) => {
        const req = context.switchToHttp().getRequest();
        req.user = {
          sid: id,
          username: 'usertes',
          email: 'user@mail.com',
          role,
        };
        return true;
      },
    })
    .compile();

  const app = moduleFixture.createNestApplication();

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.setGlobalPrefix('api');
  await app.init();

  return app;
}
describe('AppController (e2e)', () => {
  let createdTaskId: number

  it('POST /task - should create task', async () => {
    const app = await createAppWithRole('ADMIN', 1);

    const res = await request(app.getHttpServer())
      .post('/api/task')
      .send({
        title: 'Test Task',
        description: 'Testing create task testes',
        dueDate: '2026-01-01'
      }).expect(HttpStatus.CREATED)
    
    expect(res.body).toHaveProperty('id');
    expect(res.body.title).toBe('Test Task');
    expect(res.body.createdBy).toBe(1);
    createdTaskId = res.body.id
  });

  it('POST /task - should fail validation', async () => {
    const app = await createAppWithRole('USER', 1);
    const res = await request(app.getHttpServer())
      .post('/api/task')
      .send({
        title: null, // invalid
        description: 'testing'
      }).expect(HttpStatus.BAD_REQUEST);
    expect(res.body.error).toBe('Bad Request')
    expect(res.body.message).toEqual(
      expect.arrayContaining([
        'title must be a string',
        'description must be longer than or equal to 20 characters',
        'dueDate must be a Date instance'
      ])
    )
  });

  it('POST /task/id/assign - should forbidden', async () => {
    const app = await createAppWithRole('USER', 1);
    const res = await request(app.getHttpServer())
      .post(`/api/task/${createdTaskId}/assign`)
      .send({
        userId: 1
      }).expect(HttpStatus.BAD_REQUEST);
    expect(res.body.message).toBe("can not assign to owner")
    expect(res.body.error).toBe("Bad Request")
  })

  it('DELETE /task/:id - sould failed', async () => {
    const app = await createAppWithRole('USER', 2);
    const res = await request(app.getHttpServer())
      .delete(`/api/task/${createdTaskId}`)
      .expect(HttpStatus.FORBIDDEN);
    expect(res.body.message).toBe("You cannot update this data")
    expect(res.body.error).toBe("Forbidden")
  })


  it('GET /tasks/:id - should return 404 if not found', async () => {
    const app = await createAppWithRole('ADMIN', 1);
    await request(app.getHttpServer())
      .get('/api/task/999999')
      .expect(404);
  });

  it('PATCH /tasks/:id - should update task', async () => {
    const app = await createAppWithRole('ADMIN', 1);
    const res = await request(app.getHttpServer())
      .patch(`/api/task/${createdTaskId}`)
      .send({
        title: 'Updated Task',
      })
      .expect(200);

    expect(res.body.title).toBe('Updated Task');
  });
});
