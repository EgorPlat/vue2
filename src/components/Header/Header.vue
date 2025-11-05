<script lang="ts">
import Vue from 'vue';

export default Vue.extend({
    methods: {
        handleGoToMainPage() {
            this.$router.push({ name: 'Main' })
        }
    }
});
</script>

<template>
    <div class="header">
        <img src="/vue_logo.svg" width="30px" class="header-logo" @click="handleGoToMainPage" />
        <nav>
            <router-link class="nav-link" to="/">Users</router-link>
        </nav>
    </div>
</template>

<style>
    .header {
        display: flex;
        align-items: center;
        gap: 10px;
        background-color: rgb(36, 36, 36);
        padding: 10px 15px;
    }
    .nav-link {
        cursor: pointer;
        color: white;
    }
    .header-logo {
        cursor: pointer;
    }
</style>