// plugins/initAuth.js
import Cookies from 'js-cookie';

export default (context) => {
  if (process.client) {
    const token = Cookies.get('access_token');
    if (token && context.$axios) {
      context.$axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
  }
};
