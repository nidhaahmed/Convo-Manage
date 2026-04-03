import api from '../utils/api';

export const getSpeakers = async () => {
    const { data } = await api.get('/speakers');
    return data;
};

export const createSpeaker = async (speakerData) => {
    const { data } = await api.post('/speakers', speakerData);
    return data;
};

export const updateSpeaker = async (id, speakerData) => {
    const { data } = await api.put(`/speakers/${id}`, speakerData);
    return data;
};
