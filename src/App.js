// Composant App - composant de niveau supérieur du forum.
// Parcourt le tableau de commentaires et rend une Card pour chacun.
import Card from './Card';
import { comments } from './commentData';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>CodeyOverflow</h1>
        <p>Forum de discussion - section commentaires</p>
      </header>

      <main className="commentaires">
        {comments.map((comment, index) => (
          <Card key={index} commentObject={comment} />
        ))}
      </main>
    </div>
  );
}

export default App;
