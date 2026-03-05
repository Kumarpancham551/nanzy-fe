import { useRouter } from 'vue-router';
import Cookies from 'js-cookie';

export default defineNuxtPlugin((nuxtApp) => {
  const router = useRouter();

  router.beforeEach((to, from, next) => {
    const token = Cookies.get('access_token');
    // if (to.path === '/dashboard' && !token) {
    //   return next('/user-registration/login');
    // }
    next();
  });
});
