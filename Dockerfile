# Stage 1: Build
FROM node:22-alpine AS builder

WORKDIR /app

# Copia arquivos de dependências
COPY package.json package-lock.json* ./

# Instala dependências (incluindo devDependencies para build)
RUN npm ci

# Copia código fonte
COPY . .

# Compila TypeScript
RUN npm run build

# Stage 2: Production
FROM node:22-alpine AS production

WORKDIR /app

# Copia apenas package.json para instalar apenas production dependencies
COPY package.json package-lock.json* ./

# Instala apenas dependências de produção
RUN npm ci --only=production && npm cache clean --force

# Copia código compilado do stage de build
COPY --from=builder /app/dist ./dist

# Cria usuário não-root para segurança
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

USER nodejs

# Expõe a porta da aplicação
EXPOSE 3000

# Variáveis de ambiente padrão
ENV NODE_ENV=production

# Comando para iniciar a aplicação
CMD ["node", "dist/index.js"]

