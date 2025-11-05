<script lang="ts">
import Vue from 'vue';

export default Vue.extend({
    methods: {
        onSearch: function (event: Event) {
            const target = event.target as HTMLInputElement;
            const value: string = target.value;
            this.filterTodoList(value);
        }
    },
    props: {
        filterTodoList: {
            type: Function as Vue.PropType<(value: string) => void>,
            required: true
        },
        handleCreateTodo: {
            type: Function as Vue.PropType<() => void>,
            required: true
        }
    }
});
</script>

<template>
    <div class="search-panel">
        <input class="search-panel-inp" @input="onSearch" placeholder="Поиск задач..." />
        <v-icon 
            name="calendar-plus" 
            scale="1.5" 
            @click="handleCreateTodo" 
            class="search-panel-btn"
        ></v-icon>
    </div>
</template>

<style lang="scss">
    .search-panel {
        display: grid;
        grid-template-columns: calc(100% - 32px) 20px;
        align-items: center;
        gap: 10px;
    }
    .search-panel-btn {
        fill: gray;
        cursor: pointer;
        &:hover {
            fill: gray;
            transition: .5s;
        }
    }
    .search-panel-inp {
        width: 99%;
        height: 30px;
        border-radius: 5px;
        padding-left: 5px;
        outline: none;
        font-size: 16px;
    }
</style>