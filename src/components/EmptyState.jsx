import { Layers } from 'lucide-react';

// Сообщение для пустого списка или ошибки. action — дополнительная кнопка.
export default function EmptyState({ title, children, action }) {
  return (
    <div className="empty">
      <Layers size={28} />
      <h2>{title}</h2>
      <p>{children}</p>
      {action}
    </div>
  );
}
