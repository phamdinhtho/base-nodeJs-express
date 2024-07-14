<!-- start project -->
npm run dev

<!-- build -->
npm run build

<!-- start prod -->
npm start

<!-- Database -->
<!-- Migrate -->
npm install -g sequelize-cli

<!-- step 1 create --> sequelize migration:generate --name create-users-table
<!-- step 2 run --> sequelize db:migrate
<!-- rollback migration--> sequelize db:migrate:undo

<!-- Seeder -->

<!-- step 1 --> sequelize seed:generate --name demo-users
<!-- step 2 run --> sequelize db:seed:all