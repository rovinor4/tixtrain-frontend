import {ConfigProvider} from "antd";
import axios from "axios";

export default function Config({children}) {

    axios.defaults.baseURL = 'http://localhost:8080';
    axios.defaults.headers.post['Content-Type'] = 'application/json';

    return (
        <ConfigProvider theme={{token: {colorPrimary: "#2859c5"}}}>
            {children}
        </ConfigProvider>
    )
}