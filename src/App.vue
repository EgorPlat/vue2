<script lang="ts">
import Vue from 'vue';
import MainLayout from './layouts/MainLayout/MainLayout.vue';
import Notifications from './components/Notifications/Notifications.vue';

export default Vue.extend({
    components: { MainLayout, Notifications }
});
</script>

<template>
    <MainLayout>
        <router-view></router-view>
        <Notifications />
    </MainLayout>
</template>

<style>
    @import url('https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,200..1000;1,200..1000&family=Roboto:ital,wght@0,100;0,300;0,400;0,500;0,700;0,900;1,100;1,300;1,400;1,500;1,700;1,900&display=swap');
    body {
        font-family: Nunito;
        padding: 0;
        margin: 0;
        background-color: rgb(24, 24, 24);
        color: white;
        --bg-block: rgb(36, 36, 36);
        --border-color: rgba(128, 128, 128, 0.374);
    }
    body::-webkit-scrollbar {
        width: 2px;
    }
    body::-webkit-scrollbar-track {
        background: transparent;
    }
    body::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.3);
        border-radius: 1px;
    }
    input {
        background-color: transparent;
        font-family: Nunito;
        color: white;
        border: 1px solid var(--border-color);
    }
</style>