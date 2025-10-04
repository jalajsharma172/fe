import React, { useState, useContext, createContext, useEffect } from "react";
import { ethers } from "ethers";
// Temporarily comment out ABI imports to test
// import ExchangeABI from "../ABI/ExchangeABI.json";
// import ScoreABI from "../ABI/ScoreABI.json";
import { useAuth } from "./AuthContext-simple";

const ConverterContext = createContext();

export const ConverterProvider = ({ children }) => {
    const [adminUSDC, setAdminUSDC] = useState("0.000");
    const [adminEcho, setAdminEcho] = useState("0.000");
    const [userUSDC, setUserUSDC] = useState("0.000");
    const [userEcho, setUserEcho] = useState("0.000");
    
    const { walletAddress: USER_ADDRESS } = useAuth();

    const value = {
        adminUSDC,
        adminEcho,
        userUSDC,
        userEcho,
        // Remove complex functions for now
        fetchUSDCBalances: () => {},
        fetchEchoBalances: () => {},
        swapUSDCToEcho: () => {},
        swapEchoToUSDC: () => {},
    };

    return (
        <ConverterContext.Provider value={value}>
            {children}
        </ConverterContext.Provider>
    );
};

export const useConverter = () => {
    const context = useContext(ConverterContext);
    if (!context) {
        throw new Error("useConverter must be used within a ConverterProvider");
    }
    return context;
};

export default ConverterContext;