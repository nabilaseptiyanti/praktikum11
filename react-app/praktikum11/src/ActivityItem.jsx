function ActivityItem(props) {
  return (
    <li>
      {props.activity}

      <button onClick={() => props.deleteActivity(props.index)}>
        Hapus
      </button>
    </li>
  );
}

export default ActivityItem;

