import api from '../utils/api';

export const getSessions = async () => {
    const { data } = await api.get('/sessions');
    return data;
};

export const createSession = async (sessionData) => {
    const { data } = await api.post('/sessions', sessionData);
    return data;
};

export const updateSession = async (id, sessionData) => {
    const { data } = await api.put(`/sessions/${id}`, sessionData);
    return data;
};

export const registerForSession = async (sessionId) => {
    const { data } = await api.post('/registration/register', { sessionId });
    return data;
};

export const getMySessions = async () => {
    const { data } = await api.get('/registration/my-sessions');
    return data;
};

export const getDashboardStats = async () => {
    const { data } = await api.get('/registration/stats');
    return data;
};
