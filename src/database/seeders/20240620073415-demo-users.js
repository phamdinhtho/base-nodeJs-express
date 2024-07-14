"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.bulkInsert(
            "users",
            [
                {
                    userName: "john_doe",
                    fullName: "John Doe",
                    email: "john.doe@example.com",
                    password: "hashed_password",
                    isActive: true,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: 1,
                    updatedBy: 1,
                },
                {
                    userName: "jane_smith",
                    fullName: "Jane Smith",
                    email: "jane.smith@example.com",
                    password: "hashed_password",
                    isActive: true,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: 1,
                    updatedBy: 1,
                },
            ],
            {},
        );
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.bulkDelete("users", null, {});
    },
};
