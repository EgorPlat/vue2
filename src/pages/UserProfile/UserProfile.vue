<script lang="ts">
import { ICurrentProfileUser } from '@/store/modules/users/users.module';
import Loader from '@/components/Loader/Loader.vue';
import Vue from 'vue';
import UserPostsList from './UserPostsList.vue';
import UserMainInfo from './UserMainInfo.vue';

export default Vue.extend({
    data() {
        return {
            currentData: "UserPostsList"
        }
    },
    components: { Loader, UserPostsList, UserMainInfo },
    methods: {
        async getUserData(userId: number) {
            await this.$store.dispatch("users/getUserProfileData", userId);
        },
        setIsPostsVisible() {
            if (this.currentData === "UserPostsList") {
                this.currentData = "UserMainInfo";
            } else {
                this.currentData = "UserPostsList";
            }
        }
    },
    computed: {
        userProfileData(): ICurrentProfileUser {
            return this.$store.state.users.currentUserProfile;
        },
        isProfileLoading(): boolean {
            return this.$store.state.users.isProfileLoading;
        }
    },

    created() {
        const userId = this.$route.params.id;
        this.getUserData(+userId);
    },
    destroyed() {
        console.log("destroyes")
    },
});
</script>

<template>
    <div class="user-profile-page">
        <Loader v-if="isProfileLoading" />
        <div class="user-profile-page-content" v-if="!isProfileLoading">
            <div class="user-profile-page-content-avatar">
                <v-icon name="user-astronaut" scale="6" fill="white"></v-icon>
            </div>
            <div class="user-profile-page-content-main">
                <div class="user-profile-page-content-main-name">
                    Имя пользователя: {{ `${userProfileData.user.firstName} ${userProfileData.user.lastName}` }}
                </div>
                <div class="user-profile-page-content-main-email">
                    Email: {{ userProfileData.user.email }}
                </div>
                <div class="user-profile-page-content-main-phone">
                    Номер телефона: {{ userProfileData.user.phone }}
                </div>
                <a 
                    class="user-profile-page-content-main-website" 
                    :href="userProfileData.user.university"
                    target="_blank"
                >
                    {{ userProfileData.user.university }}
                </a>
            </div>
        </div>
        <div class="user-profile-page-data" v-if="!isProfileLoading">
            <button 
                class="user-profile-page-switch-data"
                @click="setIsPostsVisible"
            >
                {{ currentData === "UserPostsList" ? "Посмотреть основную информацию" : "Посмотреть посты" }}
            </button>
            <component 
                :is="currentData" 
                v-bind:posts="userProfileData.posts"
                v-bind:data="userProfileData.user"
            >
            </component>
        </div>
    </div>
</template>

<style lang="scss">
    @keyframes rotate {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
    .user-profile-page {
        width: 100%;
        &-content {
            margin: 0 auto;
            width: 600px;
            display: grid;
            grid-template-columns: 100px 500px;
            border-radius: 5px;
            gap: 10px;
            background-color: var(--bg-block);
            padding: 10px;
            box-sizing: border-box;
            &-main {
                display: grid;
                gap: 5px;
                &-website {
                    color: rgb(0, 140, 255);
                    text-decoration: none;
                    &:hover {
                        color: rgb(0, 47, 255);
                    }
                }
            }
        }
        &-switch-data {
            width: max-content;
            padding: 5px;
            border-radius: 5px;
            border: none;
            margin-top: 10px;
            background-color: rgba(70, 163, 255, 0.151);
            font-family: Nunito;
            color: white;
            cursor: pointer;
            &:hover {
                background-color: rgba(70, 163, 255, 0.3);
            }
        }
        &-data {
            margin: 0 auto;
            width: 600px;
            display: grid;
            grid-template-columns: 1fr;
            gap: 10px;
        }
    }
</style>