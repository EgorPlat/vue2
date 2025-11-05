import Vue from 'vue';
import App from './App.vue';
import router from './router';
import Vuex from 'vuex';
import store from './store';
import Icon from 'vue-awesome/components/Icon';
import focus from './directives/focus';
import 'vue-awesome/icons';

Vue.component('v-icon', Icon);
Vue.directive('focus', focus);
Vue.use(Vuex);

new Vue({
  el: '#app',
  store: store,
  router: router,
  render: h => h(App)
})