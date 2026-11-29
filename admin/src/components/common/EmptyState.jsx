import { InboxIcon } from "./Icons";

export default function EmptyState({ Icon = InboxIcon, title, text, action }) {
  return (
    <div className="empty-state">
      <span className="empty-state-icon">
        <Icon width={28} height={28} />
      </span>
      <h3>{title}</h3>
      {text && <p>{text}</p>}
      {action}
    </div>
  );
}
