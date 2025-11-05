import { IRootState } from "@/store";
import { Module } from "vuex";

export interface INotification {
    id: number,
    text: string,
    duration: number,
    type: "success" | "info" | "warning" | "error"
}

export interface INotificationsState {
    notifications: INotification[]
}

export const NotificationsModule: Module<INotificationsState, IRootState> = {
    namespaced: true,
    state: (): INotificationsState => ({
        notifications: []
    }),
    mutations: { 
        ADD_NOTIFICATION(state, payload: INotification) {
            state.notifications = [...state.notifications, payload]
        },
        REMOVE_NOTIFICATION(state, id: number) {
            state.notifications = state.notifications.filter(n => n.id !== id);
        },
    },
    actions: {
        showNotification(
            { commit },
            payload: Omit<INotification, 'id'>
        ) {
            const id = Date.now().toString();
            commit('ADD_NOTIFICATION', { ...payload, id });
            setTimeout(() => {
                commit('REMOVE_NOTIFICATION', id);
            }, payload.duration);
        },
    },
    getters: {
        notifications: (state) => state.notifications,
    },
};

