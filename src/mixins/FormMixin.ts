import Vue from 'vue';

export interface FormMixinInterface {
    errors: {
        [key: string]: string;
    };
    validateField(field: string, value: any, rules: Array<(value: any) => string | null>): boolean;
    validateForm(): boolean;
    resetValidation(): void;
}

export default Vue.extend({
    data() {
        return {
            errors: {},
        } as {
            errors: {
                [key: string]: string
            }
        }
    },
    methods: {
        validateField(field: string, value: any, rules: Array<(value: any) => string | null>) {
            for (let rule of rules) {
                const error = rule(value);
                if (error) {
                    this.errors[field] = error;
                    return false;
                }
            }
            delete this.errors[field];
            return true;
        },
        
        validateForm() {
            return Object.keys(this.errors).length === 0;
        },
        
        resetValidation() {
            this.errors = {};
        }
    }
})