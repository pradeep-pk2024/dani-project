import axios from "axios"
const serverURL = "http://localhost:5000/"

async function postData(url, body) {
   try {
      var response = await axios.post(`${serverURL}${url}`, body)
      var res = await response.data
      return res
   }
   catch (e) {
      console.error("API Error: ", e)
      return null
   }

}
async function getData(url) {
   try {
      const token = localStorage.getItem('token')
      var response = await axios.get(`${serverURL}${url}`, { headers: { Authorization: `Bearer ${token}` } })
      console.log("API Response:", response.data);
      var res = response.data
      return res
   }
   catch (e) {

      if (e.response.status == 401)
         return { status: false, meg: 'UnAuthorize Access' }

      else
         return { status: false, meg: 'Backend Error' }

   }

}
export { serverURL, postData, getData }
