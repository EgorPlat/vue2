<script lang="ts">
import Vue, { PropType } from 'vue';

export default Vue.extend({
    props: {
        title: {
            type: String,
            required: true
        },
        open: {
            type: Boolean,
            required: true
        },
        onClose: {
            type: Function as PropType<(event: MouseEvent) => void>,
            required: true
        },
        onConfirm: {
            type: Function as PropType<(event: MouseEvent) => void>,
            required: true
        }
    },
});
</script>

<template>
    <div class="modal" v-if="$props.open">
        <div class="modal-content">
            <div class="modal-content-header">
                <div class="modal-content-header-title">
                    {{ $props.title }}
                </div>
                <div class="modal-content-header-close"></div>
            </div>
            <div class="modal-content-main">
                <slot></slot>
            </div>
            <div class="modal-content-actions">
                <button class="modal-content-actions-submit" @click="$props.onConfirm">Сохранить</button>
                <button class="modal-content-actions-cancel" @click="$props.onClose">Отменить</button>
            </div>
        </div>
    </div>
</template>

<style lang="scss">
    .basic-btn {
        min-width: 80px;
        height: 28px;
        font-size: 14px;
        border-radius: 5px;
        border: none;
        outline: none;
        cursor: pointer;
        font-family: Nunito;
        color: white;
        &:hover {
            opacity: .8;
        }
    }
    .modal {
        width: 100%;
        height: 100%;
        position: absolute;
        left: 0px;
        top: 0px;
        background-color: rgba(22, 22, 22, 0.586);
        display: flex;
        align-items: center;
        justify-content: center;
        &-content {
            display: grid;
            gap: 10px;
            padding: 15px;
            min-width: 400px;
            min-height: 100px;
            max-height: 80vh;
            background-color: var(--bg-block);
            border-radius: 5px;
            &-header {
                font-weight: 600;
            }
            &-main {
                padding-bottom: 10px;
            }
            &-actions {
                display: flex;
                align-items: center;
                gap: 5px;
                &-submit {
                    @extend .basic-btn;
                    background-color: rgb(73, 82, 255);
                }
                &-cancel {
                    @extend .basic-btn;
                    background-color: transparent;
                    border: 1px solid rgba(128, 128, 128, 0.43);
                }
            }
        }
    }
</style>