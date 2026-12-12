import myAxios from "../plugins/myAxios";
import {setCurrentUserState, clearCurrentUserState} from "../states/user";

export const getCurrentUser = async () => {
    const res = await myAxios.get('/user/current');
    if (res.code === 0) {
        setCurrentUserState(res.data);
        return res.data;
    }
    return null;
}

export const userLogin = async (userAccount: string, userPassword: string) => {
    return myAxios.post('/user/login', {userAccount, userPassword});
}

export const userRegister = async (payload: {
    userAccount: string;
    userPassword: string;
    checkPassword: string;
    planetCode: string;
}) => {
    return myAxios.post('/user/register', payload);
}

export const userLogout = async () => {
    const res = await myAxios.post('/user/logout');
    if (res?.code === 0) {
        clearCurrentUserState();
    }
    return res;
}

export const updateUser = async (payload: Record<string, any>) => {
    return myAxios.post('/user/update', payload);
}
