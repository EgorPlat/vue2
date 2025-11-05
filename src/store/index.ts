import Vue from 'vue';
import Vuex, { StoreOptions } from 'vuex';
import { INotificationsState, NotificationsModule } from './modules/notifications/notification.module';
import { IUsersState, UsersModule } from './modules/users/users.module';

Vue.use(Vuex);

export interface IRootState {
    notifications: INotificationsState;
    users: IUsersState;
}

const rootStore: StoreOptions<IRootState> = {
    modules: {
        notifications: NotificationsModule,
        users: UsersModule
    }
};

export default new Vuex.Store<IRootState>(rootStore);