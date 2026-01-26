
import { Button, Checkbox, Form, Input } from 'antd';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const LoginPages = () => {
const navigate = useNavigate();
    const onFinish = async(values) => {
       try{
           let res = await axios.post("https://dummyjson.com/auth/login" , values , )
           const token = res?.data?.data?.tokens?.accessToken?.token;
          localStorage.setItem("token" , token)
          toast.success("Tizimgz muvaffaqiyatli kiridiz") 
           navigate("/admin/actor")
       }catch(err){
        console.log(err);
        toast.error("Parol yoki telefon raqam noturi")
       }
    };
    const onFinishFailed = errorInfo => {
        console.log('Failed:', errorInfo);
    };
    return(
        <div className="kattadiv">
            <Form  name="basic" labelCol={{ span: 32 }}
                wrapperCol={{ span: 32 }}
                style={{ maxWidth: 400, width: "100%", padding: "20px", backgroundColor: "gray", borderRadius: "20px" }}
                initialValues={{ remember: true }}
                onFinish={onFinish}
                onFinishFailed={onFinishFailed}
                autoComplete="off" >
                <div className="textdiv">
                    <h1 className="textdivh1">Welcome back</h1>
                    <p className="textdivp">Sign in your account</p>
                </div>
                <Form.Item 
                    layout="vertical"
                    label="Username kiriting" 
                    name="username"
                    rules={[{ required: true, message: 'Please input your hone!' }]}
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    layout="vertical"
                    label="Password"
                    name="password"
                    rules={[{ required: true, message: 'Please input your password!' }]}
                >
                    <Input.Password />
                </Form.Item>
                <Form.Item label={null}>
                    <Button block type="primary" htmlType="submit">
                        Submit
                    </Button>
                </Form.Item>
            </Form>

        </div>
    )

   
    
};
export default LoginPages;