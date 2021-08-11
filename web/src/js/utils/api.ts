
// Creation d'une instance d'AXIOS
import axios from "axios"
import { API_BASE_URL } from './constant';

let instance = axios.create({
    baseURL: API_BASE_URL
})

export default instance