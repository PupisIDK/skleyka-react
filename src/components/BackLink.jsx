import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

// Кнопка возврата: to задаёт адрес, children — текст ссылки.
export default function BackLink({ to = '/', children = 'В каталог' }) {
  return (
    <Link to={to} className="back">
      <ArrowLeft size={16} />
      {children}
    </Link>
  );
}
