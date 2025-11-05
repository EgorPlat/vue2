<script lang="ts">
import Header from '@/components/Header/Header.vue';
import Vue from 'vue';

export default Vue.extend({
    components: { Header }
});
</script>

<template>
    <div class="main-layout">
        <Header />
        <div class="content">
            <slot />
        </div>
    </div>
</template>

<style>
    .main-layout {
        display: grid;
        grid-template-rows: 50px calc(100% - 50px);
    }
    .content {
        padding: 10px 15px;
    }
</style>