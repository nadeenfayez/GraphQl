import 'dotenv/config';
import express from 'express';
import { connectDB } from './DB/connection.js';
import { graphqlHTTP } from 'express-graphql';
import { schema } from './src/schema/schema.js';
import userRoutes from './src/modules/User/User.routes.js';
import companyRoutes from './src/modules/Company/Company.routes.js';

const app = express();
const port = 4000;

app.use(express.json());

connectDB();

app.use('/user', userRoutes);
app.use('/company', companyRoutes);

app.use('/graphql', graphqlHTTP((req, res) => {
    return {
        schema,
        graphiql: true
    }
}));

app.listen(port, () => console.log(`Server endpoint: http://localhost:${port}`));