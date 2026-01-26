import React, { useState } from 'react';
import { Button, Form, Input, Modal } from 'antd';
import axios from 'axios';
const ActorAddModal = () => {
    const [open, setOpen] = useState(false);
    const [confirmLoading, setConfirmLoading] = useState(false);
    const [modalText, setModalText] = useState('Content of the modal');
    const showModal = () => {
        setOpen(true);
    };
    const handleOk = () => {
        setModalText('The modal will be closed after two seconds');
        setConfirmLoading(true);
        setTimeout(() => {
            setOpen(false);
            setConfirmLoading(false);
        }, 2000);
    };
    const handleCancel = () => {
        console.log('Clicked cancel button');
        setOpen(false);
    };

    const onFinish = async (values) => {
      console.log(values);
      const payload = {
            "full_name": values.full_name,
                "photo_url": values.photo_url,
                    "birth_year": +values.birth_year,
                        "biography": values.biography,
                            "country": values.country,
       
      }
      console.log(payload);
      try{
          await axios.post(`https://x8ki-letl-twmt.n7.xano.io/api:j6hO02gL/actor` , payload)
          
      }catch(err){
console.log(err);

      }
      
    };
    const onFinishFailed = errorInfo => {
        console.log('Failed:', errorInfo);
    };



    return (
        <>
        <div style={{display:"flex" , justifyContent:"end"}}>
                <Button style={{ marginBottom: "20px" }} type="primary" onClick={showModal}>
                    Aktyor qo'shish
                </Button>
        </div>
         
            <Modal
                title="Aktyor qo'shish"
                open={open}
                onOk={handleOk}
                confirmLoading={confirmLoading}
                onCancel={handleCancel}
                footer={<></>}
            >
                <Form
                    name="basic" labelCol={{ span: 32 }}
                    wrapperCol={{ span: 32 }}
                    style={{ maxWidth: 400, width: "100%", padding: "20px", alignItems:"center" ,  borderRadius: "20px" }}
                    initialValues={{ remember: true }}
                    onFinish={onFinish}
                    onFinishFailed={onFinishFailed}
                    autoComplete="off" >
                    <div className="textdiv">
                        <h1 className="textdivh1">Welcome back</h1>
                        <p className="textdivp">Sign in your account</p>
                    </div>
                    <div style={{display:"grid" , gridTemplateColumns:"repeat(2 , 1fr)" , gap:"10px"} }>
                        <Form.Item
                            layout="vertical"
                            label="Ismiz"
                            name="full_name"
                            rules={[{ required: true, message: 'Please input your hone!' }]}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            layout="vertical"
                            label="Rasmiz"
                            name="photo_url"
                            rules={[{ required: true, message: 'Please input your password!' }]}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            layout="vertical"
                            label="Yiliz"
                            name="birth_year"
                            rules={[{ required: true, message: 'Please input your hone!' }]}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            layout="vertical"
                            label="Biografiyaez"
                            name="biography"
                            rules={[{ required: true, message: 'Please input your hone!' }]}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            layout="vertical"
                            label="Mamlakatiz"
                            name="coutry"
                            rules={[{ required: true, message: 'Please input your hone!' }]}
                        >
                            <Input />
                        </Form.Item>
                    </div>
                  
                    <Form.Item label={null}>
                        <Button block type="primary" htmlType="submit">
                            Submit
                        </Button>
                    </Form.Item>
                </Form>  
            </Modal>
            
        </>
    );
};
export default ActorAddModal;