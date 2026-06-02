import style from '../FriendListItem/FriendListItem.module.css'


function FriendListItem({ name, isOnline, avatar }) {



  return (
    <li className={style.item}>
      <span className={`${style.status} ${isOnline? style.online : style.offline}`}>{isOnline}</span>
      <img className="avatar" src={avatar} alt="User avatar" width="48" />
      <p className="name">{name}</p>
    </li>
  );
}

export default FriendListItem;
