<script lang="ts">
import { IUserPost } from '@/store/modules/users/users.module';
import Vue from 'vue';

export default Vue.extend({
    props: {
        posts: {
            type: Array as () => IUserPost[],
            required: true
        }
    },
});
</script>

<template>
    <div>
        <div 
            class="user-profile-page-posts-elem"
            v-for="post in $props.posts"
        >
            <div class="user-profile-page-posts-elem-header">
                {{ `${post.id}.  ${post.title}` }}
            </div>
            <div class="user-profile-page-posts-elem-content">
                {{ post.body }}
            </div>
            <div class="user-profile-page-posts-elem-info">
                <div class="users-profile-page-posts-elem-info-likes">
                    <v-icon 
                        name="thumbs-up" 
                        scale="1"
                        fill="white"
                    ></v-icon>
                    {{ post.reactions.likes }}
                </div>
                <div class="users-profile-page-posts-elem-info-likes">
                    <v-icon 
                        name="thumbs-down" 
                        scale="1"
                        fill="white"
                    ></v-icon>
                    {{ post.reactions.dislikes }}
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="scss">
    .user-profile-page {
        &-posts {
            &-elem {
                display: grid;
                gap: 10px;
                background-color: var(--bg-block);
                border-radius: 5px;
                padding: 10px;
                box-sizing: border-box;
                margin-bottom: 10px;
                &-header {
                    font-weight: 600;
                    color: white;
                }
                &-content {
                    color: gray;
                    font-size: 12px;
                    text-align: justify;
                }
                &-info {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    &-likes {
                        display: flex;
                        align-items: center;
                        gap: 5px;
                    }
                }
            }
        }
    }
</style>