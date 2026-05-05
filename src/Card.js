// Composant Card
// Coque externe qui contient un Header (image + nom) et un Body (commentaire).
// Reçoit la prop commentObject depuis le composant App et la transmet
// aux composants enfants.
import Header from './Header';
import Body from './Body';

function Card(props) {
  return (
    <article className="card">
      <Header
        profileImg={props.commentObject.profileImg}
        username={props.commentObject.username}
      />
      <Body comment={props.commentObject.comment} />
    </article>
  );
}

export default Card;
