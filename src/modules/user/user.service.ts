import UserRepository from "./user.repository";

export default class UserService {
    private userRepository = new UserRepository();
    async getUserById(id: number) {
        const user = await this.userRepository.findById(id);
        if(!user) {
            throw new Error("User not found");
        }
        return user;
    }

    async getUsers(queryParams: any) {
        const users = await this.userRepository.findAll(queryParams);
        return users;
    }

    async create(userProfile: any, hashedPassword: string) {
        const user = await this.userRepository.create({
            ...userProfile,
            password: hashedPassword
        });
        return user;
    }

    async updateUser(userId: number, data: any) {
        const userData = await this.userRepository.update(data, {id: userId});
        return userData;
    };

}
