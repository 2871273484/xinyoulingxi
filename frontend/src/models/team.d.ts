import {UserType} from "./user";

/**
 * 队伍类别
 */
export type TeamType = {
    id: number;
    name: string;
    description: string;
    expireTime?: Date | string;
    maxNum: number;
    password?: string;
    status: number;
    createTime: Date | string;
    updateTime: Date | string;
    userId?: number;
    createUser?: UserType;
    hasJoinNum?: number;
    hasJoin?: boolean;
};
