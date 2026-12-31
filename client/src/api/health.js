import { request } from './http'

export function getHealth(signal){
    return request('/api/health', {signal});
    
}