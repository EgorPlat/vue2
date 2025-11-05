<script lang="ts">
import { INotification } from '@/store/modules/notifications/notification.module';
import Vue from 'vue';


export default Vue.extend({
    computed: {
        notifications(): INotification[] {
            return this.$store.state.notifications.notifications;
        }
    }
})
</script>

<template>
    <div class="notifications">
        <div 
            v-for="(notification, index) in notifications"
            :key="notification.id" 
            :class="notification.type"
            :style="{ 
                animation: `showUp ${notification.duration / 1000}s forwards`,
                top: index * 40
            }"
        >
            <v-icon name="bell" scale="1"></v-icon>
            <span>{{ notification.text }}</span>
        </div>
    </div>
</template>

<style lang="scss">
    @keyframes showUp {
        0% {
            margin-right: -300px;
        }
        30% {
            margin-right: 0px;
        }
        70% {
            margin-right: 0px;
        }
        100% {
            margin-right: -300px;
        }
    }
    .notifications {
        width: 400px;
        position: fixed;
        right: 10px;
        top: 60px;
        display: grid;
        gap: 10px;
        direction: rtl;
    }
    @mixin notification {
        display: grid;
        grid-template-columns: 25px calc(100% - 35px);
        gap: 5px;
        align-items: center;
        padding: 5px;
        box-sizing: border-box;
        width: 250px;
        min-height: 35px;
        background-color: red;
        border-radius: 5px;
        justify-content: center;
        justify-items: center;
        text-align: center;
        font-size: 14px;
        color: black;
        margin-left: calc(100% + 10px);
    }
    .success {
        @include notification;
        background-color: rgb(162, 255, 162);
    }
    .error {
        @include notification;
        background-color: rgb(255, 165, 165);
    }
    .info {
        @include notification;
        background-color: rgb(87, 196, 255);
    }
    .warning {
        @include notification;
        background-color: rgb(255, 205, 112);
    }
</style>