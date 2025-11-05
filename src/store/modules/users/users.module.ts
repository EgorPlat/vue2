import api from "@/api";
import { IRootState } from "@/store";
import { Module } from "vuex";

export interface IUser {
    "id": number,
    "firstName": string,
    "lastName": string,
    "maidenName": string,
    "age": number,
    "gender": string,
    "email": string,
    "phone": string,
    "username": string,
    "password": string,
    "birthDate":string,
    "image": string,
    "bloodGroup": string,
    "height": number,
    "weight": number,
    "eyeColor": string,
    "hair": {
        "color": string,
        "type": string
    },
    "ip": string,
    "address": {
        "address": string,
        "city": string,
        "state": string,
        "stateCode": string,
        "postalCode": string,
        "coordinates": {
            "lat": number,
            "lng": number
        },
        "country": string
    },
    "macAddress": string,
    "university": string,
    "bank": {
        "cardExpire": string,
        "cardNumber": string,
        "cardType": string,
        "currency": string,
        "iban": string
    },
    "company": {
        "department": string,
        "name": string,
        "title": string,
        "address": {
            "address": string,
            "city": string,
            "state": string,
            "stateCode": string,
            "postalCode": string,
            "coordinates": {
                "lat": number,
                "lng": number
            },
            "country": string
        }
    },
    "ein": string,
    "ssn": string,
    "userAgent": string,
    "crypto": {
        "coin": string,
        "wallet": string,
        "network": string
    },
    "role": string
}

export interface IUserPost {
    "id": number,
    "title": string,
    "body": string,
    "tags": string[],
    "reactions": {
        "likes": number,
        "dislikes": number
    },
    "views": number,
    "userId": number
}

export interface ICurrentProfileUser {
    user: IUser,
    posts: IUserPost[]
}

export interface IUsersState {
    users: IUser[],
    isLoading: boolean,
    currentUserProfile: ICurrentProfileUser | null,
    isProfileLoading: boolean,
}

export const UsersModule: Module<IUsersState, IRootState> = {
    namespaced: true,
    state: (): IUsersState => ({
        users: [],
        currentUserProfile: null,
        isLoading: true,
        isProfileLoading: true
    }),
    mutations: {
        UPDATE_IS_LOADING(state, payload: boolean) {
            state.isLoading = payload;
        },

        UPDATE_USERS_LIST(state, payload: IUser[]) {
            state.users = payload;
        },

        UPDATE_CURRENT_USER_PROFILE(state, payload: ICurrentProfileUser | null) {
            state.currentUserProfile = payload;
        },

        UPDATE_IS_PROFILE_LOADING(state, payload: boolean) {
            state.isProfileLoading = payload;
        },
    },
    actions: {
        async getUsersList(
            { commit }
        ) {
            try {
                commit("UPDATE_IS_LOADING", true);
                const response = await api.get("/users");
                commit("UPDATE_USERS_LIST", response.data.users);
                return response.data.users;
            } catch(error) {
                commit("UPDATE_IS_LOADING", false);
            }
            finally {
                setTimeout(() => {
                    commit("UPDATE_IS_LOADING", false);
                }, 1000)
            }
        },

        async getUserProfileData(
            { commit },
            payload
        ) {
            try {
                commit("UPDATE_IS_PROFILE_LOADING", true);
                const userResponse = await api.get(`/users/${payload}`);
                const postsResponse = await api.get(`/posts/user/${payload}`);

                const currentUser: ICurrentProfileUser = {
                    user: userResponse.data,
                    posts: postsResponse.data.posts
                };

                commit("UPDATE_CURRENT_USER_PROFILE", currentUser);
                return currentUser;
            } catch(error) {
                commit("UPDATE_IS_PROFILE_LOADING", false);
            }
            finally {
                setTimeout(() => {
                    commit("UPDATE_IS_PROFILE_LOADING", false);
                }, 1000)
            }
        },
    },
    getters: {
        users: (state) => state.users,
    },
};

