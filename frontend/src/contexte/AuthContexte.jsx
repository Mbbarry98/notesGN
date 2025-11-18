import { createContext, useContext, useState, useEffect } from "react";
import { getProfil, connexion, deconnexion } from "../services/utilisateurService";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true); // ✅ ajouter un état loading

    // 🔄 Vérifier si l'utilisateur est déjà connecté via le cookie
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const profil = await getProfil(); // GET /me
                setUser(profil);
            } catch {
                setUser(null);
            } finally {
                setLoading(false); // Fin de la vérification
            }
        };
        fetchUser();
    }, []);

    const login = async (data) => {
        await connexion(data); // POST /connexion
        const profil = await getProfil(); // GET /me
        setUser(profil);
        return profil;
    };


    const logout = async () => {
        await deconnexion(); // POST /deconnexion
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
}
