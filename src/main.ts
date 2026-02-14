import { createApp } from 'vue';
import App from './App.vue';

// SDK init will be added by contract/integration tests programmatically,
// or by the CLI init command. Not included here to keep the fixture pure.

const app = createApp(App);
app.mount('#app');
