import { useState } from "react";
import "./App.css";

const jourweekend = [
  {
    id: 1,
    jour: "samedi",
    horaire: "15h00 - 16h00",
    scene: "Atlas",
    artiste: "Lune Rouge",
    style: "Indie",
  },
  {
    id: 2,
    jour: "samedi",
    horaire: "15h30 - 16h30",
    scene: "Écho",
    artiste: " Nébula ",
    style: "Électro",
  },
  {
    id: 3,
    jour: "samedi",
    horaire: "17h00 - 18h00",
    scene: "Rivage",
    artiste: "Milo & June",
    style: "Folk",
  },
  {
    id: 4,
    jour: "samedi",
    horaire: "17h30 - 18h30",
    scene: "Atlas",
    artiste: "Les Orages",
    style: "Rock",
  },
  {
    id: 5,
    jour: "samedi",
    horaire: "19h00 - 20h00",
    scene: "Écho",
    artiste: "Kobalt",
    style: "Techno",
  },
  {
    id: 6,
    jour: "samedi",
    horaire: "20h00 - 21h00",
    scene: "Rivage",
    artiste: "Soleil Noir",
    style: "Soul",
  },
  {
    id: 7,
    jour: "dimanche",
    horaire: "15h00 - 16h00",
    scene: "Rivage",
    artiste: "Alba",
    style: "Jazz",
  },
  {
    id: 8,
    jour: "dimanche",
    horaire: "15h30 - 16h30",
    scene: "Atlas",
    artiste: " Velours ",
    style: "Pop",
  },
  {
    id: 9,
    jour: "dimanche",
    horaire: "17h00 - 18h00",
    scene: "Écho",
    artiste: "Phase 7",
    style: "House",
  },
  {
    id: 10,
    jour: "dimanche",
    horaire: "17h30 - 18h30",
    scene: "Rivage",
    artiste: "Les Dunes",
    style: "Folk",
  },
  {
    id: 11,
    jour: "dimanche",
    horaire: "19h00 - 20h00",
    scene: "Atlas",
    artiste: "Nuit Blanche",
    style: "Rock",
  },
  {
    id: 12,
    jour: "dimanche",
    horaire: "20h00 - 21h00",
    scene: "Écho",
    artiste: "Mirage",
    style: "Électro",
  },
];

function App() {
  const [recherche, setRecherche] = useState("");

  const resultats = jourweekend.filter((concert) =>
    (
      concert.jour +
      " " +
      concert.artiste +
      " " +
      concert.scene +
      " " +
      concert.style
    )
      .toLowerCase()
      .includes(recherche.trim().toLowerCase()),
  );

  return (
    <div>
      <header className="header">
        <h1 className="header-titre">Ynov Festival</h1>
        <p className="header-sous-titre">Programme du week-end</p>
      </header>
      <div className="fond">
        <input
          className="recherche"
          type="text"
          placeholder="Rechercher..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <main className="concerts">
          {resultats.map((concert) => (
            <div key={concert.id} className="concert">
              <p className="concert-jour">{concert.jour}</p>
              <p className="concert-horaire">{concert.horaire}</p>
              <p className="concert-artiste">{concert.artiste}</p>
              <p className="concert-scene">{concert.scene}</p>
              <p className="concert-style">{concert.style}</p>
            </div>
          ))}
        </main>
      </div>
    </div>
  );
}

export default App;
