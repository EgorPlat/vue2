import Vue from 'vue'
import VueRouter from 'vue-router'
import Main from '@/pages/Main/Main.vue'
import Users from '@/pages/Users/Users.vue'
import UserProfile from '@/pages/UserProfile/UserProfile.vue'

Vue.use(VueRouter)

const routes = [
    {
        path: '/',
        name: 'Users',
        component: Users
    },
    {
        path: '/main',
        name: 'Main',
        component: Main
    },
    {
        path: '/user/:id',
        name: 'User',
        component: UserProfile,
        props: true
    },
    {
        path: '*',
        redirect: '/'
    }
]

const router = new VueRouter({
    mode: 'history',
    base: "/",
    routes
})

export default router