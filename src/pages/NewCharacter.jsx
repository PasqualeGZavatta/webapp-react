import CharacterForm from "../components/features/CharacterForm";

export default function NewCharacter() {
  return (
    <section className="container">
      <h1>New Character</h1>
      <h2>Update character</h2>
      <h2>TODO</h2>
      <div>
        <p>Dovrei fare da backend (credo) tanti modelli nuovi tratti, bg.</p>
        <p>Status lo metto in una vars in lib</p>
        <p>Per ora forse metto anche bg e Starting feat in una vars</p>
        <p>
          Entrambi sarnno dei menu a tendina, con ricerca(se possibile) OPPURE
          un menu che si apre laterale con una griglia con tutti pulsantinic he
          hanno l'effetto di chiudere la tendina e selezionarlo Con la scelta
          sulla destra e una piccola x che permette di cambiarlo
        </p>
        <p>Status è sicuro un menu a tendina molto veloce</p>
        <p>Finito cio vado di rifinitura del submit con la post</p>
      </div>
      {/**FORM START */}
      <CharacterForm />
      {/**FORM END */}
    </section>
  );
}
