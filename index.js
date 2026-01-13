import { ApolloServer } from 'apollo-server';
import { readFileSync } from 'fs';
import resolvers from './resolvers.js';

// Configurando as definições de tipo.
const typeDefs = readFileSync('./schema.graphql', 'utf-8');

// Definindo o servidor.
const server = new ApolloServer({ typeDefs, resolvers });

server.listen().then(({ url }) => {
  console.log(`Server ready at ${url}`);
})