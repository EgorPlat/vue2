<script lang="ts">
import Vue from 'vue';
import { ICurrentProfileUser } from '@/store/modules/users/users.module';

export default Vue.extend({
    props: {
        data: {
            type: Object as () => ICurrentProfileUser["user"],
            required: true
        }
    },
})
</script>

<template>
    <div class="user-page-main">
        <div>
            Age: 
            <span class="user-page-main-text">{{  $props.data.age }}</span>
        </div>
        <div>
            Name: 
            <span class="user-page-main-text">{{  $props.data.firstName }} {{  $props.data.lastName }}</span></div>
        <div>
            Country: 
            <span class="user-page-main-text">{{  $props.data.address.country }}</span>
        </div>
        <div>
            State: 
            <span class="user-page-main-text">{{  $props.data.address.state }}</span>
        </div>
        <div>
            City: 
            <span class="user-page-main-text">{{  $props.data.address.city }}</span>
        </div>
        <div>
            Hair color: 
            <span class="user-page-main-text">{{  $props.data.hair.color }}</span>
        </div>
        <div>
            Hair type: 
            <span class="user-page-main-text">{{  $props.data.hair.type }}</span>
        </div>
        <div>
            Eye color: 
            <span class="user-page-main-text">{{  $props.data.eyeColor }}</span>
        </div>
        <div>
            Height: 
            <span class="user-page-main-text">{{  $props.data.height }}</span>
        </div>
    </div>
</template>

<style lang="scss">
    .user-page-main {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 10px;
        background-color: var(--bg-block);
        padding: 10px;
        border-radius: 5px;
        box-sizing: border-box;
        &-text {
            color: gray;
        }
    }
</style>