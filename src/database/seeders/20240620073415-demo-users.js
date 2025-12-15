"use strict";
const { v4: uuidv4 } = require("uuid");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    up: async (queryInterface, Sequelize) => {
        const id1 = uuidv4();
        const id2 = uuidv4();
        await queryInterface.bulkInsert(
            "users",
            [
                {
                    id: id1,
                    userName: "nguyen_van_a",
                    fullName: "Nguyen Van A",
                    email: "nguyen.van.a@example.com",
                    password: "hashed_password",
                    isActive: true,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: id1,
                },
                {
                    id: id2,
                    userName: "nguyen_van_b",
                    fullName: "Nguyen Van B",
                    email: "nguyen.van.b@example.com",
                    password: "hashed_password",
                    isActive: true,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: id2,
                },
            ],
            {},
        );
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.bulkDelete("users", null, {});
    },
};
