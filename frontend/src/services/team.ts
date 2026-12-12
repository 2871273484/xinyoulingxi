import myAxios from "../plugins/myAxios";

export const listTeams = (params: Record<string, any>) => {
    return myAxios.get('/team/list', {params});
}

export const listMyCreateTeams = (params: Record<string, any> = {}) => {
    return myAxios.get('/team/list/my/create', {params});
}

export const listMyJoinTeams = (params: Record<string, any> = {}) => {
    return myAxios.get('/team/list/my/join', {params});
}

export const getTeamById = (id: number | string) => {
    return myAxios.get('/team/get', {params: {id}});
}

export const addTeam = (data: Record<string, any>) => {
    return myAxios.post('/team/add', data);
}

export const updateTeam = (data: Record<string, any>) => {
    return myAxios.post('/team/update', data);
}

export const joinTeam = (teamId: number, password = '') => {
    return myAxios.post('/team/join', {teamId, password});
}

export const quitTeam = (teamId: number) => {
    return myAxios.post('/team/quit', {teamId});
}

export const deleteTeam = (id: number) => {
    return myAxios.post('/team/delete', {id});
}
