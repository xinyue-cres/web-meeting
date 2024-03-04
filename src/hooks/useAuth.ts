import { useState, useEffect } from 'react';

const useAuth = () => {
    const [auth, setAuth] = useState({
        token: localStorage.getItem("token") ?? ''
    });
    const [pageAuth, setPageAuth] = useState(false);

    // useEffect(() => {
    //     getUserStatus();
    //     getUserAuthCodeList();
    // }, []);

    /**
     * @description: 获取用户状态
     */
    const getUserStatus = async () => {

    };

    /**
     * @description: 获取用户的页面映射权限表，通过当前页面来判断是否有单页面权限
     */
    const getUserAuthCodeList = async () => {

    };

    return {
        auth,
        pageAuth,
    };
};

export default useAuth
