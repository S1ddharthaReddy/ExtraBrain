import { useCallback, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";
import { BACKEND_URL } from "../config";
import axios from "axios";

export function useContent() {
    const [contents, setContents] = useState([]);
    const navigate = useNavigate();

    const fetchContent = useCallback(async () => {
        try {
            const response = await axios.get(`${BACKEND_URL}/api/v1/content`, {
                headers: {
                    "Authorization": localStorage.getItem("token")
                }
            });
            setContents(response.data.content);
        } catch (err: any) {
            if (err?.response?.status === 403) {
                navigate("/signin");
                return;
            }
            console.error("Failed to fetch content:", err);
        }
    }, [navigate]);

    useEffect(() => {
        fetchContent();
    }, [fetchContent]);

    return { contents, refetch: fetchContent };
}