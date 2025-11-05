import { DirectiveBinding, VNode } from "vue";

const handleFocusElement = (event: FocusEvent, focusColor: string) => {
    const el = event.target as HTMLInputElement;
    if (el) el.style.borderColor = focusColor;
};

const handleUnFocusElement = (event: FocusEvent, unFocusColor: string) => {
    const el = event.target as HTMLInputElement;
    if (el) el.style.borderColor = unFocusColor;
};

export default {
    bind(el: HTMLElement, binding: DirectiveBinding<string>, vNode: VNode) {
        console.log(binding);
    },
    inserted(el: HTMLElement, binding: DirectiveBinding<string>) {

        const focusHandler = (event: FocusEvent) => handleFocusElement(event, binding.value);
        const unFocusHandler = (event: FocusEvent) => handleUnFocusElement(event, "var(--border-color)");

        (el as any).focusHandlerLink = focusHandler;
        (el as any).unFocusHandlerLink = focusHandler;


        el.addEventListener("focus", focusHandler);
        el.addEventListener("blur", unFocusHandler);
        el.focus();
    },
    unbind(el: HTMLElement) {
        el.removeEventListener("focus", (el as any).focusHandlerLink);
        el.removeEventListener("blur", (el as any).unFocusHandlerLink);
    }
    /**
     * 
     *  bind(el, binding, vnode) {} - вызывается 1 раз при первой привязке директивы к элементу
        inserted(el, binding, vnode) {} - вызывается когда элемент монтируется в DOM дерево
        update(el, binding, vnode, oldVnode) {} - вызывается при изменении значения директивы
        componentUpdated(el, binding, vnode, oldVnode) {} - вызывается после обновления компонента
        unbind(el, binding, vnode) {} - вызывается при удалении директивы

        el - DOM элемент 
        binding - информация о директиве (объект) 
        vnode - VueNode виртуальный дом узел Vue для доступа к контексту Vue
    */
}