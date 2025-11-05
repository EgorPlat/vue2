<script lang="ts">
import { INotification } from '@/store/modules/notifications/notification.module';
import Vue from 'vue';
import TodoList from "../../components/TodoList/TodoList.vue";
import SearchPanel from '@/components/SearchPanel/SearchPanel.vue';
import Modal from '@/components/Modal/Modal.vue';
import FormMixin, { FormMixinInterface } from '@/mixins/FormMixin';

export interface TodoItem {
    id: number;
    text: string;
    status: 'success' | 'progress' | 'planing';
}

export default Vue.extend({
    components: { TodoList, SearchPanel, Modal },
    mixins: [FormMixin],
    data() {
        return {
            isCreateModalOpened: false,
            todos: [
                { id: 1, text: 'Изучить Vue', status: 'success' },
                { id: 2, text: 'Создать проект', status: 'progress' },
                { id: 3, text: 'Деплой', status: 'planing' }
            ] as TodoItem[],
            filteredTodos: [
                { id: 1, text: 'Изучить Vue', status: 'success' },
                { id: 2, text: 'Создать проект', status: 'progress' },
                { id: 3, text: 'Деплой', status: 'planing' }
            ] as TodoItem[],
            taskName: "" as string,
        };
    },
    watch: {
        taskName(newValue: string, prevValue: string) {
            const vthis = this as unknown as (Vue & FormMixinInterface);
            vthis.validateField(
                "taskName", 
                newValue, 
                [
                    () => newValue.length <= 3 ? "Длина не меньше 3 символов" : null
                ]
            )
        }
    },
    computed: {
        hasError() {
            return (field: string): boolean => {
                return Boolean(this.errors[field]);
            }
        },
        getError() {
            return (field: string): boolean => {
                return this.errors[field];
            }
        }
    },
    methods: {
        handleDeleteTodo(id: number) {
            this.todos = this.todos.filter((todo: TodoItem) => todo.id !== id);
            this.filteredTodos = this.filteredTodos.filter((todo: TodoItem) => todo.id !== id);
        },
        handleFilterToDoList(value: string) {
            if (value.length === 0) {
                this.filteredTodos = this.todos;
                return;
            }
            this.filteredTodos = this.todos.filter(
                (todo: TodoItem) => todo.text.toLowerCase().includes(value.toLowerCase())
            );
        },
        handleCreateToDo() {
            const vthis = this as unknown as (Vue & FormMixinInterface);
            if (vthis.validateForm()) {
                const newTodo: TodoItem = {
                    id: Math.random(),
                    text: this.taskName,
                    status: "planing"
                };
                this.filteredTodos = [...this.filteredTodos, newTodo];
                this.todos = [...this.todos, newTodo];
                this.taskName = "";

                /*
                this.todos[this.todos.length] = newTodo;
                this.filteredTodos[this.filteredTodos.length] = newTodo;
                */

                /*
                this.$set(this.todos, this.todos.length, newTodo);
                this.$set(this.filteredTodos, this.filteredTodos.length, newTodo);
                */
                
                this.handleCloseCreateTodoModal();
            } else {
                this.$store.dispatch('notifications/showNotification', {
                    text: "Форма заполнена невалидно",
                    duration: 3000,
                    type: "warning"
                });
            }
        },
        handleOnUpdateTodoStatus(data: { text: string, type: INotification["type"]}) {
            this.$store.dispatch('notifications/showNotification', {
                text: data.text,
                duration: 3000,
                type: data.type
            });
        },
        handleOpenCreateTodoModal() {
            this.isCreateModalOpened = true;
            const vthis = this as unknown as (Vue & FormMixinInterface);
            vthis.resetValidation();
        },
        handleCloseCreateTodoModal() {
            this.isCreateModalOpened = false;
        }
    }
});
</script>

<template>
    <div class="main-page">
        <SearchPanel
            :filterTodoList="handleFilterToDoList"
            :handleCreateTodo="handleOpenCreateTodoModal"
        />
        <TodoList 
            v-bind:data="$data.filteredTodos" 
            v-bind:deleteTodo="handleDeleteTodo"
            @notification-event="handleOnUpdateTodoStatus"
        />
        <Modal 
            title="Создать задачу"
            :open="$data.isCreateModalOpened"
            :onClose="handleCloseCreateTodoModal"
            :onConfirm="handleCreateToDo"
        >
            <form @submit.prevent>
                <label class="task-name-label">Название задачи</label>
                <input 
                    class="task-name-input" 
                    placeholder="Что нужно сделать?"
                    v-model="$data.taskName"
                    @keyup.enter="handleCreateToDo"
                    v-focus="'limegreen'"
                ></input>
                <div 
                    class="task-name-error" 
                    v-if="hasError('taskName')"
                >
                    {{ getError('taskName') }}
                </div>
            </form>
        </Modal>
    </div>
</template>

<style>
    .main-page {
        display: grid;
        justify-content: center;
        gap: 10px;
    }
    .task-name-input {
        font-family: Nunito;
        width: 97%;
        height: 20px;
        border-radius: 5px;
        outline: none;
        padding: 5px;
        font-size: 14px;
    }
    .task-name-label {
        font-family: Nunito;
        font-size: 14px;
    }
    .task-name-error {
        width: 100%;
        font-size: 12px;
        color: red;
    }
</style>