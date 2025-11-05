<script lang="ts">
import Vue from 'vue';

export default Vue.extend();
</script>

<template>
    <div class="loader-wrapper">
        <div class="loader-wrapper-content"></div>
    </div>
</template>

<style lang="scss">
    @keyframes rotate {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
    .loader-wrapper {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        position: absolute;
        top: 0;
        left: 0;
        &-content {
            margin-top: 100px;
            width: 30px;
            height: 30px;
            border-top: 2px dashed rgb(0, 136, 255);
            border-left: 2px dashed rgb(0, 136, 255);
            border-radius: 50%;
            animation: rotate 1s linear infinite;
        }
    }
</style>