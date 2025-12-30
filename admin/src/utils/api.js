import axios from "axios";
import Cookies from "js-cookie";

const apiUrl = process.env.NEXT_PUBLIC_APP_API_URL;

export const postData = async (url, formData) => {
    try {

        const response = await fetch(apiUrl + url, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${Cookies.get('accessToken')}`,
                'Content-Type': 'application/json'
            },
            body:JSON.stringify(formData)
        })

        if (response.ok) {
            const data = await response.json();
            return data;
        } else {
            const errorData = await response.json();
            return errorData;
        }
        
    } catch (error) {
        console.log('Error', error)
    }
}

export const fetchDataFromApp = async (url) => {
    try {
        
        const params = {
            headers: {
                'Authentication': `Bearer ${Cookies.get('accessToken')}`, // Include your API key in the Authentication
                'Content-Type': 'application/json', // Adjust the content type as needed
            }
        }

        const {data} = await axios.get(apiUrl + url,params)
        return data

    } catch (error) {
        console.log('Error', error)
        return error;
    }
}