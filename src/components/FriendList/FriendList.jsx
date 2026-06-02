import FriendListItem from "../FriendListItem/FriendListItem";
import style from "../FriendList/FriendList.module.css"

function FriendList({ friends }) {
  return (
    <ul className={style.list}>
      {friends.map(({ avatar, name, isOnline, id }) => {
        return (
          <FriendListItem
            key={id}
            avatar={avatar}
            name={name}
            isOnline={isOnline}
          />
        );
      })}
    </ul>
  );
}

export default FriendList;
