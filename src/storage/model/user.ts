export interface User {
    id: number;
    username: string;
    password: string;
    createdAt: string;
}

export interface AuthRequest {
    username: string;
    password: string;
}

