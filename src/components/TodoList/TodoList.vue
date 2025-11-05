<script lang="ts">
import Vue, { PropType } from 'vue';

interface TodoItem {
    id: number;
    text: string;
    status: 'success' | 'progress' | 'planing';
}

export default Vue.extend({
    name: 'TodoList',
    props: {
        data: {
            type: Array as () => TodoItem[],
            required: true,
        },
        deleteTodo: {
            type: Function as PropType<(id: number) => void>,
            required: true,
        }
    },
    methods: {
        handleChangeToDoStatus() {
            this.$emit("notification-event", {
                text: "Статус задания обновлён",
                type: "info"
            });
        },
        handleDeleteTodo(itemId: number) {
            this.$props.deleteTodo(itemId);
            this.$emit("notification-event", {
                text: "Задание успешно удалено",
                type: "success"
            });
        },
    }
});
</script>

<template>
    <div class="todo-list">
        <div
            class="todo-list-warning"
            v-if="$props.data.length === 0"
        >
            Задач не найдено.
        </div>
        <div
            v-for="item in $props.data" 
            :key="item.id"
            class="todo-item"
            :class="`status-${item.status}`"
        >
            <span class="todo-text">{{ item.text }}</span>
            <span class="todo-status">
                <select v-model="item.status" @change="handleChangeToDoStatus">
                    <option value="planing">Запланировано</option>
                    <option value="success">Выполнено</option>
                    <option value="progress">В процессе</option>
                </select>
            </span>
            <v-icon 
                class="delete-btn"
                name="trash" 
                scale="1"
                @click="handleDeleteTodo(item.id)"
            ></v-icon>
        </div>
    </div>
</template>


<style scoped lang="scss">
    .todo-list {
        font-family: 'Nunito', sans-serif;
        width: 600px;
    }
    .todo-list-warning {
        text-align: center;
    }
    .todo-item {
        display: flex;
        align-items: center;
        padding: 12px;
        margin-bottom: 8px;
        border-radius: 4px;
        background: var(--bg-block);
    }

    .todo-text {
        flex-grow: 1;
    }

    .todo-status {
        margin: 0 12px;
        padding: 2px 8px;
        border-radius: 12px;
        font-size: 0.8em;
        text-transform: capitalize;
    }
    .todo-status > select {
        font-family: Nunito;
        height: 25px;
        width: 120px;
        cursor: pointer;
        outline: none;
        border: none;
        border-bottom: 1px solid rgb(200, 200, 200);
        background-color: transparent;
        color: white;
    }
    .todo-status > select > option {
        border: 1px solid green !important;
        border-radius: 5px;
        cursor: pointer;
        background-color: var(--bg-block);
    }
    .delete-btn {
        fill: gray;
        cursor: pointer;
        &:hover {
            fill: rgba(128, 128, 128, 0.449);
            transition: .3s;
        }
    }

    .status-success {
        border-left: 4px solid #00C851;
    }

    .status-progress {
        border-left: 4px solid #ffbb33;
    }

    .status-planing {
        border-left: 4px solid #33b5e5;
    }
</style>