import { useState, useEffect } from "react";
import "./App.css";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const equipementsDepart = [
  {
    id: 1,
    name: "API-01",
    type: "Serveur",
    online: true,
    temperature: 42,
    usage: 65,
  },
  {
    id: 2,
    name: "DB-01",
    type: "Base de données",
    online: false,
    temperature: 0,
    usage: 0,
  },
  {
    id: 3,
    name: "GPU-01",
    type: "Calcul",
    online: true,
    temperature: 78,
    usage: 92,
  },
  {
    id: 4,
    name: "API-02",
    type: "Serveur",
    online: true,
    temperature: 54,
    usage: 37,
  },
  {
    id: 5,
    name: "CACHE-01",
    type: "Cache",
    online: true,
    temperature: 38,
    usage: 24,
  },
  {
    id: 6,
    name: "WORKER-01",
    type: "Traitement",
    online: false,
    temperature: 0,
    usage: 0,
  },
  {
    id: 7,
    name: "GPU-02",
    type: "Calcul",
    online: true,
    temperature: 65,
    usage: 88,
  },
  {
    id: 8,
    name: "DB-02",
    type: "Base de données",
    online: true,
    temperature: 45,
    usage: 56,
  },
];

const SEUIL_TEMPERATURE = 75;
const SEUIL_USAGE = 85;

function temperatureTropHaute(eq) {
  return eq.online && eq.temperature >= SEUIL_TEMPERATURE;
}

function usageTropHaut(eq) {
  return eq.online && eq.usage >= SEUIL_USAGE;
}

function creerJauge(label, valeur, unite, enAlerte, actif) {
  let pourcentage = 0;
  let texte = "—";
  let texteLu = "Équipement hors ligne";

  if (actif) {
    pourcentage = valeur;
    texte = valeur + unite;
    texteLu = texte;
  }

  let classeRemplissage = "remplissage";
  if (enAlerte) {
    classeRemplissage = "remplissage remplissage-alerte";
  }

  let alerte = null;
  if (enAlerte) {
    alerte = (
      <span
        className="alerte"
        role="img"
        aria-label={"Alerte : " + label + " élevée"}
      >
        !
      </span>
    );
  }

  return (
    <div className="jauge">
      <div
        className="piste"
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pourcentage}
        aria-valuetext={texteLu}
      >
        <div
          className={classeRemplissage}
          style={{ width: pourcentage + "%" }}
        ></div>
        <span className="valeur">{texte}</span>
      </div>
      {alerte}
    </div>
  );
}

function App() {
  const [equipements, setEquipements] = useState(equipementsDepart);
  const [recherche, setRecherche] = useState("");
  const [chargement, setChargement] = useState(true);

  useEffect(function () {
    const timer = setTimeout(function () {
      setChargement(false);
    }, 2000);

    return function () {
      clearTimeout(timer);
    };
  }, []);

  function basculer(id) {
    const nouvelleListe = [];

    for (let i = 0; i < equipements.length; i++) {
      const eq = equipements[i];

      if (eq.id === id) {
        nouvelleListe.push({
          id: eq.id,
          name: eq.name,
          type: eq.type,
          online: !eq.online,
          temperature: eq.temperature,
          usage: eq.usage,
        });
      } else {
        nouvelleListe.push(eq);
      }
    }

    setEquipements(nouvelleListe);
  }

  let nbEnLigne = 0;
  for (let i = 0; i < equipements.length; i++) {
    if (equipements[i].online) {
      nbEnLigne = nbEnLigne + 1;
    }
  }
  const nbTotal = equipements.length;
  const nbHorsLigne = nbTotal - nbEnLigne;

  let valeurTotal = nbTotal;
  let valeurEnLigne = nbEnLigne;
  let valeurHorsLigne = nbHorsLigne;
  if (chargement) {
    valeurTotal = <Skeleton width={40} />;
    valeurEnLigne = <Skeleton width={40} />;
    valeurHorsLigne = <Skeleton width={40} />;
  }

  const texteRecherche = recherche.trim().toLowerCase();
  const resultats = [];

  for (let i = 0; i < equipements.length; i++) {
    const eq = equipements[i];
    const texteEquipement = (eq.name + " " + eq.type).toLowerCase();

    if (texteEquipement.includes(texteRecherche)) {
      resultats.push(eq);
    }
  }

  const lignes = [];

  if (chargement) {
    for (let i = 0; i < 8; i++) {
      lignes.push(
        <tr key={i}>
          <td>
            <Skeleton width={80} />
          </td>
          <td>
            <Skeleton width={80} />
          </td>
          <td>
            <Skeleton width={90} height={28} borderRadius={14} />
          </td>
          <td>
            <Skeleton width={220} height={34} borderRadius={17} />
          </td>
          <td>
            <Skeleton width={220} height={34} borderRadius={17} />
          </td>
          <td>
            <Skeleton width={95} height={38} borderRadius={6} />
          </td>
        </tr>,
      );
    }
  } else if (resultats.length === 0) {
    lignes.push(
      <tr key="vide">
        <td colSpan={6} className="vide">
          Aucun équipement ne correspond à votre recherche.
        </td>
      </tr>,
    );
  } else {
    for (let i = 0; i < resultats.length; i++) {
      const eq = resultats[i];

      let texteEtat = "Hors ligne";
      let classePoint = "point point-off";
      let texteBouton = "Démarrer";
      let classeBouton = "btn btn-on";

      if (eq.online) {
        texteEtat = "En ligne";
        classePoint = "point point-on";
        texteBouton = "Arrêter";
        classeBouton = "btn btn-off";
      }

      lignes.push(
        <tr key={eq.id}>
          <td>{eq.name}</td>
          <td>{eq.type}</td>
          <td>
            <span className={classePoint} aria-hidden="true">
              ●
            </span>
            {texteEtat}
          </td>
          <td>
            {creerJauge(
              "Température",
              eq.temperature,
              "°C",
              temperatureTropHaute(eq),
              eq.online,
            )}
          </td>
          <td>
            {creerJauge(
              "Utilisation",
              eq.usage,
              "%",
              usageTropHaut(eq),
              eq.online,
            )}
          </td>
          <td>
            <button
              type="button"
              className={classeBouton}
              aria-label={texteBouton + " " + eq.name}
              onClick={function () {
                basculer(eq.id);
              }}
            >
              {texteBouton}
            </button>
          </td>
        </tr>,
      );
    }
  }

  // --- Le texte du compteur ---
  let texteCompteur = "Chargement des équipements…";
  if (!chargement) {
    texteCompteur =
      resultats.length + " équipement(s) affiché(s) sur " + equipements.length;
  }

  return (
    <SkeletonTheme baseColor="#3a3d45" highlightColor="#4a4e58">
      <main className="app">
        <h1>Supervision du parc informatique</h1>

        {/* ----- Synthèse ----- */}
        <section aria-labelledby="titre-synthese">
          <h2 id="titre-synthese">Synthèse du parc</h2>
          <div className="resume">
            <div className="carte">
              <span className="carte-valeur">{valeurTotal}</span>
              <span className="carte-label">Équipements</span>
            </div>
            <div className="carte carte-ok">
              <span className="carte-valeur">{valeurEnLigne}</span>
              <span className="carte-label">En ligne</span>
            </div>
            <div className="carte carte-off">
              <span className="carte-valeur">{valeurHorsLigne}</span>
              <span className="carte-label">Hors ligne</span>
            </div>
          </div>
        </section>

        <section aria-labelledby="titre-liste">
          <h2 id="titre-liste">Équipements</h2>

          <div className="recherche" role="search">
            <label htmlFor="recherche">Recherche</label>
            <input
              id="recherche"
              type="search"
              placeholder="Nom ou type…"
              value={recherche}
              disabled={chargement}
              onChange={function (e) {
                setRecherche(e.target.value);
              }}
            />
          </div>

          <p className="compteur" aria-live="polite">
            {texteCompteur}
          </p>

          <table aria-busy={chargement}>
            <caption className="sr-only">Liste des équipements du parc</caption>
            <thead>
              <tr>
                <th scope="col">Nom</th>
                <th scope="col">Type</th>
                <th scope="col">État</th>
                <th scope="col">Température</th>
                <th scope="col">Utilisation</th>
              </tr>
            </thead>
            <tbody>{lignes}</tbody>
          </table>
        </section>
      </main>
    </SkeletonTheme>
  );
}

export default App;
