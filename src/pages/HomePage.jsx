import { useAuth0 } from "@auth0/auth0-react";
import Alert from "../components/ui/Alert";

export default function HomePage() {
  const { isAuthenticated, user } = useAuth0();

  console.log(user);
  //il sub corrisponde all'OWNER_ID

  return (
    <div>
      {isAuthenticated && <Alert text="Your are currently logged in" />}
      <h2>TODO</h2>
      <p>Cambiare visibilità nella navbar header delle preferenze e IA</p>
      <p>Per me che sto programmando vanno cambiate le cards con:</p>
      <p>
        Img ,badge stato (attivo , backup, morto)Forse in verticale sulla sintra
        immagine???, NOME , Razza, Classi (LV 1 Wizard - LV 2 Bard), CAMPAGNA,
      </p>
      <p>
        sotto dentro la card (nella zona scritte NON IMG) VEDi sulla sinistra e
        MODIFICA sulla destra
      </p>
      <p>
        migliorati colori, messo un arrotondamento card, migliorto scritte e
        tutto il css
      </p>
      <p>Back enb - Status campagin: ongoing - completed - dropped</p>
    </div>
  );
}
