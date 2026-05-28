import { fastify } from 'fastify';
import cors from '@fastify/cors';
import { profileRoute } from './infra/routes/profile-route.js';
import { signInRoute } from './infra/routes/sign-in-route.js';
import { signUpRoute } from './infra/routes/sign-up-route.js';

import * as ErrorHandler from './infra/middlewares/error-handler.js';


const app = fastify();

app.register(cors, {
  origin: '*',
})

app.register(profileRoute);
app.register(signInRoute);
app.register(signUpRoute);

ErrorHandler.configure(app);

app.listen({ port: 3333, host: '0.0.0.0'}, () => {
  console.log('Server is running on port 3333');
});


