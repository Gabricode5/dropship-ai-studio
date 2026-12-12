"use client";

import { useState } from "react";
import {
  Activity, ArrowUpRight, BarChart3, Bot, Boxes, ChevronDown, CircleHelp,
  Clapperboard, LayoutDashboard, Megaphone, Package, Search, Settings,
  ShoppingBag, Sparkles, Store, Video, Wallet
} from "lucide-react";

const nav = [
  { label: "Vue d'ensemble", icon: LayoutDashboard },
  { label: "Recherche produits", icon: Search },
  { label: "AI Content", icon: Sparkles },
  { label: "Video Factory", icon: Clapperboard },
  { label: "Boutique", icon: Store },
  { label: "Commandes", icon: Package },
  { label: "Marketing", icon: Megaphone },
  { label: "Analytics", icon: BarChart3 },
];

const products = [
  { name: "Organisateur de voyage", category: "Voyage", cost: "8,40 €", price: "29,90 €", score: 86, status: "À étudier" },
  { name: "Accessoire de rangement cuisine", category: "Maison", cost: "6,10 €", price: "24,90 €", score: 78, status: "À étudier" },
  { name: "Jouet d'occupation pour chien", category: "Animaux", cost: "9,80 €", price: "34,90 €", score: 72, status: "À vérifier" },
];

export default function Dashboard() {
  const [active, setActive] = useState("Vue d'ensemble");
  const [query, setQuery] = useState("");
  const filtered = products.filter(p => (p.name + p.category).toLowerCase().includes(query.toLowerCase()));

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><Bot size={21}/></div><div><b>Dropship AI</b><span>STUDIO</span></div></div>
        <div className="workspace"><div className="workspace-icon">D</div><div><b>Mon espace</b><small>Projet principal</small></div><ChevronDown size={15}/></div>
        <p className="nav-caption">ESPACE DE TRAVAIL</p>
        <nav>{nav.map(item => { const Icon = item.icon; return <button key={item.label} className={`nav-item ${active === item.label ? "selected" : ""}`} onClick={() => setActive(item.label)}><Icon size={17}/><span>{item.label}</span>{item.label === "AI Content" && <i>IA</i>}</button>; })}</nav>
        <div className="sidebar-bottom"><button className="nav-item"><Settings size={17}/>Paramètres</button><button className="nav-item"><CircleHelp size={17}/>Centre d'aide</button><div className="profile"><div className="avatar">U</div><div><b>Utilisateur</b><small>Plan de démarrage</small></div><ChevronDown size={15}/></div></div>
      </aside>

      <section className="main-area">
        <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> {active}</div><div className="top-actions"><span className="demo-pill"><span/> Mode démonstration</span><button className="icon-button"><Activity size={18}/></button><div className="avatar small">U</div></div></header>
        <div className="content">
          <div className="welcome-row"><div><div className="eyebrow">SAMEDI 12 DÉCEMBRE 2026</div><h1>{active === "Vue d'ensemble" ? "Bonjour, bienvenue 👋" : active}</h1><p className="subtitle">Pilotez votre activité e-commerce depuis un seul endroit.</p></div><button className="primary-button" onClick={() => setActive("Recherche produits")}><Search size={16}/> Explorer les produits</button></div>

          <div className="notice"><Sparkles size={18}/><div><b>Votre espace de pilotage est prêt.</b><span>Les chiffres et produits ci-dessous sont des exemples de démonstration, pas des données commerciales réelles.</span></div><button onClick={() => setActive("AI Content")}>Découvrir l'IA <ArrowUpRight size={14}/></button></div>

          <div className="section-heading"><div><h2>Vue d'ensemble</h2><p>Un aperçu de vos indicateurs clés.</p></div><button className="period-button">30 derniers jours <ChevronDown size={14}/></button></div>
          <div className="stats-grid">
            <Stat title="Chiffre d'affaires" value="0,00 €" detail="En attente de connexion" icon={<Wallet size={18}/>} />
            <Stat title="Commandes" value="0" detail="Aucune commande synchronisée" icon={<ShoppingBag size={18}/>} />
            <Stat title="Produits étudiés" value="3" detail="Exemples de démonstration" icon={<Boxes size={18}/>} />
            <Stat title="Contenus créés" value="0" detail="Prêt pour vos premières créations" icon={<Video size={18}/>} />
          </div>

          <div className="section-heading product-heading"><div><h2>Recherche de produits</h2><p>Commencez par identifier une opportunité intéressante.</p></div><button className="text-button" onClick={() => setActive("Recherche produits")}>Ouvrir le module <ArrowUpRight size={15}/></button></div>
          <div className="table-card">
            <div className="table-toolbar"><div className="searchbox"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Rechercher un produit..."/></div><button className="filter-button">Tous les produits <ChevronDown size={14}/></button></div>
            <div className="table-wrap"><table><thead><tr><th>PRODUIT</th><th>CATÉGORIE</th><th>COÛT FOURNISSEUR</th><th>PRIX ENVISAGÉ</th><th>SCORE IA</th><th>STATUT</th></tr></thead><tbody>{filtered.map(p => <tr key={p.name}><td><b>{p.name}</b></td><td>{p.category}</td><td>{p.cost}</td><td>{p.price}</td><td><span className="score">{p.score}/100</span></td><td><span className="status">{p.status}</span></td></tr>)}</tbody></table>{filtered.length === 0 && <div className="empty">Aucun produit ne correspond à cette recherche.</div>}</div>
            <div className="table-footer">Données fictives de démonstration <span>Connectez vos sources pour obtenir des données réelles.</span></div>
          </div>
          <div className="bottom-grid"><div className="info-card"><div className="info-icon purple"><Bot size={19}/></div><div><b>Assistant IA</b><p>Générez des idées de produits, des descriptions et des scripts publicitaires.</p><button onClick={() => setActive("AI Content")}>Accéder à AI Content <ArrowUpRight size={14}/></button></div></div><div className="info-card"><div className="info-icon orange"><Clapperboard size={19}/></div><div><b>Votre prochaine étape</b><p>Étudiez vos premiers produits avant de choisir celui à lancer.</p><button onClick={() => setActive("Recherche produits")}>Lancer la recherche <ArrowUpRight size={14}/></button></div></div></div>
          <footer>© 2026 Dropship AI Studio <span>Conçu pour démarrer simplement.</span></footer>
        </div>
      </section>
    </main>
  );
}

function Stat({ title, value, detail, icon }: { title: string; value: string; detail: string; icon: React.ReactNode }) {
  return <div className="stat-card"><div className="stat-top"><span>{title}</span><div className="stat-icon">{icon}</div></div><strong>{value}</strong><small>{detail}</small></div>;
}
