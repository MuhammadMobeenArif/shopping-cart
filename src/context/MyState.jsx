import React, { useState, useEffect } from 'react';
import MyContext from './MyContext';
import { collection, query, orderBy, onSnapshot, deleteDoc, doc } from "firebase/firestore";
import { fireDB } from '@/firebase/FirebaseConfig';
import toast from 'react-hot-toast';

const MyProvider = ({ children }) => {
    const [loading, setLoading] = useState(false);
    const [getAllProduct, setGetAllProduct] = useState([]);
    const [getAllOrder, setGetAllOrder] = useState([]);
    const [getAllUser, setGetAllUser] = useState([]);

    const getAllProductFunction = async () => {
        setLoading(true);
        try {
            const q = query(collection(fireDB, "products"), orderBy('time'));
            const unsubscribe = onSnapshot(q, (snapshot) => {
                setGetAllProduct(snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })));
                setLoading(false);
            });
            return () => unsubscribe();
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    }

    const getAllOrderFunction = async () => {
        setLoading(true);
        try {
            const q = query(collection(fireDB, "order"), orderBy('time'));
            const unsubscribe = onSnapshot(q, (snapshot) => {
                setGetAllOrder(snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })));
                setLoading(false);
            });
            return () => unsubscribe();
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    }

    const orderDelete = async (id) => {
        setLoading(true);
        try {
            await deleteDoc(doc(fireDB, 'order', id));
            toast.success('Order Deleted successfully');
            getAllOrderFunction();
            setLoading(false);
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    }

    const getAllUserFunction = async () => {
        setLoading(true);
        try {
            const q = query(collection(fireDB, "user"), orderBy('time'));
            const unsubscribe = onSnapshot(q, (snapshot) => {
                setGetAllUser(snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })));
                setLoading(false);
            });
            return () => unsubscribe();
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    }

    useEffect(() => {
        getAllProductFunction();
        getAllOrderFunction();
        getAllUserFunction();
    }, []);

    return (
        <MyContext.Provider value={{
            loading,
            setLoading,
            getAllProduct,
            getAllProductFunction,
            getAllOrder,
            orderDelete,
            getAllUser
        }}>
            {children}
        </MyContext.Provider>
    );
}

export default MyProvider;
