import Getapiutils from "./utils/GetapiUtils";

async function Getallhooks(){
    const info=await Getapiutils();
    return info.data;