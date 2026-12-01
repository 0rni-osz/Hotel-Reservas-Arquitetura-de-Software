# Sistema de Reservas de Hotel - Arquitetura em Camadas com Docker e PostgreSQL

Este projeto consiste em uma API backend para gestão de reservas de quartos de hotel desenvolvida em **Node.js** com **TypeScript**, estruturada como um **Monolito em Camadas** com Injeção de Dependência e Inversão de Dependência (DIP), executando em containers com **Docker** e **Docker Compose** com banco de dados **PostgreSQL** isolado, na disciplina de Arquitetura de Software ministrada por Maikon Bueno.

## Como rodar (Windows / PowerShell)

1. **Abra o terminal do VS Code na raiz do projeto e instale as dependências**:
   ```powershell
   npm install
2. **Abra o terminal do VS Code na raiz do projeto e suba o banco de dados PostgreSQL e a API com o Docker Compose**:
   ```powershell
   docker compose up --build
3. **Criar um quarto (POST /rooms)**:
   ```powershell
   Invoke-RestMethod -Uri "http://localhost:3000/rooms" `
     -Method Post `
     -ContentType "application/json" `
     -Body '{"number":"304","capacity":2,"dailyRate":250}'
4. **Criar um hóspede (POST /guests)**:
   ```powershell
   Invoke-RestMethod -Uri "http://localhost:3000/guests" `
     -Method Post `
     -ContentType "application/json" `
     -Body '{"name":"Ricardo","document":"12345678900"}'
5. **Criar uma reserva (POST /reservations)**:
   ```powershell
   Invoke-RestMethod -Uri "http://localhost:3000/reservations" `
     -Method Post `
     -ContentType "application/json" `
     -Body '{"roomId":"<ID_DO_QUARTO>","guestId":"<ID_DO_HOSPEDE>","guestsCount":2,"checkIn":"2026-12-10T14:00:00.000Z","checkOut":"2026-12-12T12:00:00.000Z","paymentMethod":"DEBIT"}'
6. **Listar reservas (GET /reservations)**:
   ```powershell
   Invoke-RestMethod -Uri "http://localhost:3000/reservations" -Method Get
7. **Para parar os containers mantendo os dados salvos no volume**:
   ```powershell
   docker compose down

## Estrutura

```text
src/
├── domain/          # Entidades (Room, Guest, Reservation) e interfaces de repositório (DIP)
├── application/     # Serviços com as regras de negócio do hotel
├── infrastructure/  # Conexão com PostgreSQL e implementação concreta dos repositórios
├── presentation/    # Controllers HTTP e definição das rotas
└── server.ts        # Composição das dependências e inicialização do servidor
```
