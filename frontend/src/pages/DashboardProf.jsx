import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  LogOut,
  Settings,
  BarChart,
  Edit3,
  Trash2,
  Search,
  FileDown,
  FileSpreadsheet,
  User,
  Plus,
  Download,
  Upload,
  Bell,
  ChevronDown,
  X
} from "lucide-react";
import jsPDF from "jspdf";
import "jspdf-autotable";
// Import correct pour autoTable
import autoTable from 'jspdf-autotable';
import * as noteServices from "../services/noteService"
import { useContext } from "react";
import { useAuth } from "../contexte/AuthContexte";
import { getProfil } from "../services/utilisateurService";
import { useNavigate } from "react-router-dom";

export default function DashboardProf() {
  const [eleves, setEleves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    nom: "", prenmom: "", matiere: "", pv: "", classe: "", ecole: "", note: ""
  });
  const [editingPV, setEditingPV] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: "", type: "" });
  const { user, logout } = useAuth()

  // État pour les informations du professeur

  // État pour les informations du professeur
  const [profInfo, setProfInfo] = useState({
    nom: user?.nom || "",
    prenom: user?.prenom || "",
    email: user?.email || ""
  });


  const [editingProf, setEditingProf] = useState(false);
  const [profFormData, setProfFormData] = useState(profInfo);
  const [activeTab, setActiveTab] = useState("eleves");
  const navigate = useNavigate()

  // Charger les notes et le profil au montage du composant
  useEffect(() => {
    fetchNotes();
    fetchProfil();
  }, []);

  const fetchProfil = async () => {
    try {
      const result = await getProfil();
      if (result) {
        setProfInfo(result);
        setProfFormData(result);
      }
    } catch (error) {
      console.error("Erreur lors du chargement du profil:", error);
    }
  };

  // Charger les notes au montage du composant
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const result = await noteServices.listerMesNotes();
      if (result.success) {
        setEleves(result.data);
      } else {
        setError(result.message);
        showNotification(result.message, "error");
      }
    } catch (err) {
      setError("Erreur de chargement des données");
      showNotification("Erreur de chargement des données", "error");
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (message, type = "success") => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: "", type: "" });
    }, 3000);
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleProfChange = (e) => {
    const { name, value } = e.target;
    setProfFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleAddOrEdit = async (e) => {
    e.preventDefault();
    try {
      let result;

      if (editingPV) {
        result = await noteServices.mettreAJourNote(formData.pv, formData.matiere, formData);
        if (result.success) {
          setEleves(eleves.map(el => el.pv === editingPV && el.matiere === formData.matiere ? formData : el));
          setEditingPV(null);
          showNotification("Note mise à jour avec succès");
        } else {
          showNotification(result.message, "error");
        }
      } else {
        result = await noteServices.ajouterNote(formData);
        if (result.success) {
          setEleves([...eleves, result.data]);
          showNotification("Note ajoutée avec succès");
        } else {
          showNotification(result.message, "error");
        }
      }

      setFormData({ nom: "", prenom: "", matiere: "", pv: "", classe: "", ecole: "", note: "" });
      setShowModal(false);
    } catch (error) {
      showNotification("Erreur lors de l'opération", "error");
    }
  };

  const handleDelete = async (pv, matiere) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cette note ?")) {
      try {
        const result = await noteServices.supprimerNote(pv, matiere);
        if (result.success) {
          setEleves(eleves.filter(el => !(el.pv === pv && el.matiere === matiere)));
          showNotification("Note supprimée avec succès");
        } else {
          showNotification(result.message, "error");
        }
      } catch (error) {
        showNotification("Erreur lors de la suppression", "error");
      }
    }
  };

  const handleEdit = (pv, matiere) => {
    const eleve = eleves.find(el => el.pv === pv && el.matiere === matiere);
    setFormData(eleve);
    setEditingPV(pv);
    setShowModal(true);
  };

  const handleEditProf = () => {
    setEditingProf(true);
  };

  const handleSaveProf = async (e) => {
    e.preventDefault();
    try {
      const result = await utilisateurServices.modifierUtilisateur(user.id, profFormData);
      if (result.success) {
        setProfInfo(profFormData);
        setEditingProf(false);
        showNotification("Profil mis à jour avec succès");
      } else {
        showNotification(result.message, "error");
      }
    } catch (error) {
      showNotification("Erreur lors de la mise à jour du profil", "error");
    }
  };

  const moyenneNotes = eleves.length > 0
    ? (eleves.reduce((acc, el) => acc + Number(el.note || 0), 0) / eleves.length).toFixed(1)
    : 0;

  // 🔎 Filtrer
  const elevesFiltres = eleves.filter(el =>
    el.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    el.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    el.pv.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 📊 Calcul classement
  const calculerClassement = () => {
    const regroupement = {};
    eleves.forEach(el => {
      if (!regroupement[el.pv]) {
        regroupement[el.pv] = {
          nom: el.nom,
          prenom: el.prenom,
          pv: el.pv,
          classe: el.classe,
          ecole: el.ecole,
          total: 0,
          matieres: 0,
        };
      }
      regroupement[el.pv].total += Number(el.note);
      regroupement[el.pv].matieres += 1;
    });

    return Object.values(regroupement)
      .map(el => ({
        ...el,
        moyenne: (el.total / el.matieres).toFixed(2),
      }))
      .sort((a, b) => b.moyenne - a.moyenne);
  };

  const classement = calculerClassement();

  // 📥 Export PDF
  const handleExportPDF = () => {
    const doc = new jsPDF();

    // 🔹 Titre
    doc.setFontSize(16);
    doc.text("Classement des élèves", 14, 15);

    // 🔹 Générer tableau avec autoTable correctement appelé
    autoTable(doc, {
      startY: 25, // espace sous le titre
      head: [["Rang", "Nom", "Prénom", "PV", "Classe", "École", "Moyenne"]],
      body: classement.map((el, index) => [
        index + 1,
        el.nom,
        el.prenom,
        el.pv,
        el.classe,
        el.ecole,
        el.moyenne,
      ]),
      theme: "grid", // style tableau
      headStyles: {
        fillColor: [79, 70, 229],
        textColor: 255,
        fontStyle: 'bold'
      },
      styles: {
        fontSize: 10,
        cellPadding: 3,
      },
      margin: { top: 25 },
    });

    doc.save("classement-eleves.pdf");
    showNotification("PDF exporté avec succès");
  };

  // 📥 Export CSV
  const handleExportCSV = () => {
    const header = ["Rang", "Nom", "Prénom", "PV", "Classe", "École", "Moyenne"];
    const rows = classement.map((el, index) => [
      index + 1,
      el.nom,
      el.prenom,
      el.pv,
      el.classe,
      el.ecole,
      el.moyenne
    ]);

    // Utiliser le point-virgule comme séparateur (standard français)
    const separator = ';';

    // Formater les nombres avec une virgule décimale
    const formatNumber = (num) => {
      return parseFloat(num).toString().replace('.', ',');
    };

    // Préparation du contenu CSV
    let csvContent = "\uFEFF"; // BOM pour Excel

    // Entête
    csvContent += header.join(separator) + "\r\n";

    // Données
    rows.forEach(row => {
      const formattedRow = row.map((cell, index) => {
        // Formater la moyenne (dernier élément) avec une virgule
        if (index === 6) {
          return formatNumber(cell);
        }
        return cell;
      });
      csvContent += formattedRow.join(separator) + "\r\n";
    });

    const link = document.createElement("a");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8' });
    link.href = URL.createObjectURL(blob);
    link.download = "classement-eleves.csv";
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showNotification("CSV exporté avec succès");
  };

  // Nouvelle fonction pour ouvrir le modal d'ajout
  const openAddModal = () => {
    setFormData({ nom: "", prenom: "", matiere: "", pv: "", classe: "", ecole: "", note: "" });
    setEditingPV(null);
    setShowModal(true);
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-indigo-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  const handleLogout = async () => {
    try {
      await logout(); // Appel à la fonction de déconnexion du contexte
      navigate("/connexion"); // Redirection vers la page de connexion
    } catch (error) {
      console.error("Erreur lors de la déconnexion:", error);
      showNotification("Erreur lors de la déconnexion", "error");
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Notification */}
      {notification.show && (
        <div className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-md shadow-md text-white ${notification.type === "error" ? "bg-red-500" : "bg-green-500"
          }`}>
          {notification.message}
        </div>
      )}

      {/* Sidebar */}
      <aside className="w-64 bg-indigo-800 text-white flex flex-col">
        <div className="p-4 flex items-center space-x-2">
          <BookOpen size={28} className="text-indigo-300" />
          <span className="text-xl font-semibold">Gestion Notes</span>
        </div>
        <nav className="flex-1 mt-6">
          <a
            href="#"
            className={`flex items-center px-4 py-3 text-indigo-100 hover:bg-indigo-700 ${activeTab === "eleves" ? "bg-indigo-900" : ""}`}
            onClick={() => setActiveTab("eleves")}
          >
            <BarChart size={18} className="mr-3" /> Tableau de bord
          </a>
          <a
            href="#"
            className={`flex items-center px-4 py-3 text-indigo-100 hover:bg-indigo-700 ${activeTab === "profil" ? "bg-indigo-900" : ""}`}
            onClick={() => setActiveTab("profil")}
          >
            <User size={18} className="mr-3" /> Mon profil
          </a>
        </nav>
        <div className="p-4 border-t border-indigo-700">
          <div className="p-4 border-t border-indigo-700">
            <button
              onClick={handleLogout} // Appel de la fonction handleLogout
              className="flex items-center w-full px-4 py-2 text-indigo-100 hover:bg-indigo-700 rounded-md"
            >
              <LogOut size={18} className="mr-3" /> Déconnexion
            </button>
          </div>
        </div>
      </aside>

      {/* Contenu principal */}
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="flex justify-between items-center px-6 py-4">
            <h2 className="text-xl font-semibold text-gray-800">Tableau de bord - Professeur</h2>
            <div className="flex items-center space-x-4">
              <button className="p-2 rounded-full hover:bg-gray-100">
                <Bell size={20} className="text-gray-600" />
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                  <User size={20} className="text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">{profInfo.prenom} {profInfo.nom}</p>
                  <p className="text-xs text-gray-500">Professeur</p>
                </div>
                <ChevronDown size={16} className="text-gray-500" />
              </div>
            </div>
          </div>
        </header>

        {/* Cartes statistiques */}
        <section className="px-6 py-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.div
            className="bg-white rounded-lg shadow p-4 border-l-4 border-indigo-500"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="text-2xl font-bold text-indigo-600">{eleves.length}</h3>
            <p className="text-gray-600">Notes enregistrées</p>
          </motion.div>
          <motion.div
            className="bg-white rounded-lg shadow p-4 border-l-4 border-green-500"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="text-2xl font-bold text-green-600">{classement.length}</h3>
            <p className="text-gray-600">Élèves évalués</p>
          </motion.div>
          <motion.div
            className="bg-white rounded-lg shadow p-4 border-l-4 border-purple-500"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="text-2xl font-bold text-purple-600">{moyenneNotes}</h3>
            <p className="text-gray-600">Moyenne générale</p>
          </motion.div>
        </section>

        {/* Gestion des élèves */}
        <section className="px-6 py-4">
          <div className="bg-white rounded-lg shadow mb-6">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-lg font-medium text-gray-800">Gestion des notes</h3>
              <button
                onClick={openAddModal}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md flex items-center"
              >
                <Plus size={18} className="mr-2" /> Ajouter une note
              </button>
            </div>

            {/* 🔎 Recherche */}
            <div className="px-6 py-4 border-b border-gray-100">
              <div className="relative max-w-md">
                <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher par nom, prénom ou PV..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Tableau des élèves */}
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nom</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Prénom</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Matière</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">PV</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Classe</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Note</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {elevesFiltres.map((el, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{el.nom}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{el.prenom}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{el.matiere}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{el.pv}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{el.classe}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${el.note >= 10 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                          }`}>
                          {el.note}/20
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEdit(el.pv, el.matiere)}
                            className="text-indigo-600 hover:text-indigo-900 flex items-center"
                          >
                            <Edit3 size={16} className="mr-1" /> Modifier
                          </button>
                          <button
                            onClick={() => handleDelete(el.pv, el.matiere)}
                            className="text-red-600 hover:text-red-900 flex items-center"
                          >
                            <Trash2 size={16} className="mr-1" /> Supprimer
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {elevesFiltres.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  Aucune note trouvée
                </div>
              )}
            </div>
          </div>

          {/* Tableau du classement */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-lg font-medium text-gray-800">Classement des élèves</h3>
              <div className="flex space-x-2">
                <button
                  onClick={handleExportPDF}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md flex items-center"
                >
                  <FileDown size={18} className="mr-2" /> PDF
                </button>
                <button
                  onClick={handleExportCSV}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md flex items-center"
                >
                  <FileSpreadsheet size={18} className="mr-2" /> CSV
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rang</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nom</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Prénom</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">PV</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Classe</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Moyenne</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {classement.map((el, index) => (
                    <tr key={el.pv} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">
                        <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full ${index === 0 ? "bg-yellow-100 text-yellow-800" :
                          index === 1 ? "bg-gray-100 text-gray-800" :
                            index === 2 ? "bg-orange-100 text-orange-800" : "bg-blue-100 text-blue-800"
                          }`}>
                          {index + 1}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{el.nom}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{el.prenom}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{el.pv}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{el.classe}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${el.moyenne >= 10 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                          }`}>
                          {el.moyenne}/20
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      {/* Section Mon Profil */}
      {activeTab === "profil" && (
        <section className="px-6 py-4">
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-100">
              <h3 className="text-lg font-medium text-gray-800">Mon Profil</h3>
            </div>

            <div className="px-6 py-6">
              {editingProf ? (
                <form onSubmit={handleSaveProf} className="max-w-2xl">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nom</label>
                      <input
                        type="text"
                        name="nom"
                        value={profFormData.nom}
                        onChange={handleProfChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Prénom</label>
                      <input
                        type="text"
                        name="prenom"
                        value={profFormData.prenom}
                        onChange={handleProfChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={profFormData.email}
                        onChange={handleProfChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nouveau mot de passe (optionnel)</label>
                      <input
                        type="password"
                        name="motdepasse"
                        placeholder="Laissez vide pour ne pas changer"
                        onChange={handleProfChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="mt-6 flex space-x-3">
                    <button
                      type="button"
                      onClick={() => setEditingProf(false)}
                      className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                    >
                      Annuler
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                    >
                      Enregistrer
                    </button>
                  </div>
                </form>
              ) : (
                <div className="max-w-2xl">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nom</label>
                      <p className="text-gray-900">{profInfo.nom}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Prénom</label>
                      <p className="text-gray-900">{profInfo.prenom}</p>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <p className="text-gray-900">{profInfo.email}</p>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Statut</label>
                      <p className="text-gray-900">Professeur</p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      onClick={handleEditProf}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                    >
                      Modifier le profil
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Modal pour ajouter/modifier une note */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-medium text-gray-800">
                {editingPV ? "Modifier une note" : "Ajouter une note"}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-500">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleAddOrEdit} className="px-6 py-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
                  <input
                    name="nom"
                    placeholder="Nom"
                    value={formData.nom}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Prénom</label>
                  <input
                    name="prenom"
                    placeholder="Prénom"
                    value={formData.prenom}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Matière</label>
                  <input
                    name="matiere"
                    placeholder="Matière"
                    value={formData.matiere}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">PV</label>
                  <input
                    name="pv"
                    placeholder="PV"
                    value={formData.pv}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Classe</label>
                  <input
                    name="classe"
                    placeholder="Classe"
                    value={formData.classe}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">École</label>
                  <input
                    name="ecole"
                    placeholder="École"
                    value={formData.ecole}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Note (0-20)</label>
                  <input
                    name="note"
                    type="number"
                    min="0"
                    max="20"
                    step="0.1"
                    placeholder="Note"
                    value={formData.note}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                >
                  {editingPV ? "Mettre à jour" : "Ajouter"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}