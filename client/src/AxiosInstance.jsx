import axios from "axios";

const baseURL = `http://127.0.0.1:8000/api`

const AxiosInstance = axios.create({
    baseURL:baseURL,
    headers:{
        "Content-Type":"application/json",
    }
})

// Add a request interceptor
AxiosInstance.interceptors.request.use(function (config) {
    // Do something before request is sent
    const accessToken = localStorage.getItem('accessToken')
    if(accessToken){
        config.headers['Authorization'] = `Bearer ${accessToken}`
    }
    return config;
  }, function (error) {
    // Do something with request error
    return Promise.reject(error);
  }
);

// Add a response interceptor
AxiosInstance.interceptors.response.use(function onFulfilled(response) {
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data
    return response;
  },async function(error) {
        const orginalRequest = error.config
        if(error.response.status === 401 && !orginalRequest.retry){
            orginalRequest.retry=true
            const refreshToken = localStorage.getItem('refreshToken')
            try{
                const response = await AxiosInstance.post(`token/refresh/`,{refresh:refreshToken})
                localStorage.setItem('accessToken',response.data.access)
                orginalRequest.headers['Authorization'] = `Bearer ${response.data.access}`
                return AxiosInstance(orginalRequest)
            }catch(error){
                console.error(error.response.data)
                localStorage.removeItem('accessToken')
                localStorage.removeItem('refreshToken')
            }
        }
    return Promise.reject(error);
  });

export {AxiosInstance}