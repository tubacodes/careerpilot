import { request } from './http';

export async function signup({name, email, password}) {
    return request('/api/auth/signup', {
        method : 'POST',
        body : JSON.stringify({name, email, password}),
    });
}