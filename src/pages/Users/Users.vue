<script lang="ts">
import { IUser } from '@/store/modules/users/users.module';
import Loader from '@/components/Loader/Loader.vue';
import Vue from 'vue';

const COUNTRIES: {
    [key: number]: string
} = {
    0: "/br.svg",
    1: "/us.svg",
    2: "/ca.svg",
    3: "/fr.svg",
};

export default Vue.extend({
    components: { Loader },
    methods: {
        async getUsers() {
            await this.$store.dispatch("users/getUsersList");
        },
        gotoUserProfile(userId: number) {
            this.$router.push(`/user/${userId}`);
        },
        getUserCountry(index: number): string {
            return COUNTRIES[index];
        }
    },
    computed: {
        users(): IUser[] {
            return this.$store.state.users.users;
        },
        isUsersLoading(): boolean {
            return this.$store.state.users.isLoading;
        },
    },
    watch: {
        isUsersLoading(curr, prev) {
            console.log(curr);
        }
    },
    created() {
        this.getUsers();
    },
    destroyed() {
        console.log("destroyes")
    },
});
</script>

<template>
    <div class="users-page">
        <Loader v-if="isUsersLoading" />
        <div 
            class="users-list" 
            v-if="!isUsersLoading"
        >
            <div 
                class="user-wrapper"
                v-for="(user, index) in users"
                :key="user.id"
                @click="() => gotoUserProfile(user.id)"
            >
                <div class="user-wrapper-name">
                    <v-icon name="user" scale="1.2" fill="gray"></v-icon>
                    {{ user.firstName }}
                    <span class="user-wrapper-phone">{{ user.phone }}</span>
                    <img :src="getUserCountry(index % 4)" width="25px" class="user-wrapper-country" />
                </div>
                <div class="user-wrapper-description">
                    <span>Company name: {{ user.company.name }}</span>
                    <span class="user-wrapper-description-city">
                        City: {{ user.address.city }}
                    </span>
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="scss">
    .users-page {
        display: grid;
        justify-content: center;
    }
    .users-list {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 10px;
    }
    .user-wrapper {
        cursor: pointer;
        min-width: 300px;
        min-height: 50px;
        background-color: var(--bg-block);
        padding: 10px;
        border-radius: 5px;
        border: 1px solid transparent;
        &-name {
            display: grid;
            grid-template-columns: 20px calc(50% - 30px) calc(50% - 30px) 25px;
            align-items: center;
            gap: 5px;
            font-weight: 600;
        }
        &-country {
            border-radius: 5px;
        }
        &-phone {
            font-size: 12px;
            color: gray;
        }
        &-description {
            margin-top: 20px;
            display: grid;
            gap: 10px;
            font-size: 14px;
            &-city {
                display: flex;
                align-items: center;
                gap: 5px;
            }
        }
        &:hover {
            border: 1px solid gray;
        }
    }
</style>