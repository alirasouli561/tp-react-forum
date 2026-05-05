// Composant Header
// Affiche l'image de profil et le nom d'utilisateur transmis via les props.
function Header(props) {
  return (
    <div className="card-header">
      <img src={props.profileImg} alt={props.username} />
      <h1>{props.username}</h1>
    </div>
  );
}

export default Header;
