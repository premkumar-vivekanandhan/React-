import axios from "axios";
import Getapi from "../Services/Getapi";

async function Getapiutils(){
    try {
        const response=await axios.get(Getapi);
        return response;
    } catch (error) {
        return "backend is not connected";
    }
}