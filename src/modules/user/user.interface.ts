interface IUser {
    id?: number;
    userName?: string;
    fullName?: string;
    email?: string;
    avatar?: string;
    gender?: string;
    dateOfBirth?: Date;
    phoneNumber?: string;
    password?: string;
    isActive?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
    createdBy?: number;
    updatedBy?: number;
}

export default IUser;
