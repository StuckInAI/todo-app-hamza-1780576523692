import { useState, useRef, useEffect } from 'react';
import { Trash2, Pencil, Check, X } from 'lucide-react';
import clsx from 'clsx';
import { Todo } from '@/types';
import styles from './TodoItem.module.css';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  function handleEditSubmit(): void {
    onEdit(todo.id, editValue);
    setEditing(false);
  }

  function handleEditKeyDown(e: React.KeyboardEvent<HTMLInputElement>): void {
    if (e.key === 'Enter') handleEditSubmit();
    if (e.key === 'Escape') {
      setEditValue(todo.text);
      setEditing(false);
    }
  }

  function handleEditStart(): void {
    setEditValue(todo.text);
    setEditing(true);
  }

  return (
    <li className={clsx(styles.item, todo.completed && styles.completed)}>
      <button
        className={clsx(styles.checkbox, todo.completed && styles.checkboxChecked)}
        onClick={() => onToggle(todo.id)}
        title={todo.completed ? 'Mark active' : 'Mark complete'}
        type="button"
      >
        {todo.completed && <Check size={13} strokeWidth={3} />}
      </button>

      {editing ? (
        <div className={styles.editArea}>
          <input
            ref={inputRef}
            className={styles.editInput}
            value={editValue}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditValue(e.target.value)}
            onKeyDown={handleEditKeyDown}
            onBlur={handleEditSubmit}
          />
          <button className={clsx(styles.actionBtn, styles.saveBtn)} onClick={handleEditSubmit} type="button" title="Save">
            <Check size={15} strokeWidth={2.5} />
          </button>
          <button
            className={clsx(styles.actionBtn, styles.cancelBtn)}
            onClick={() => { setEditValue(todo.text); setEditing(false); }}
            type="button"
            title="Cancel"
          >
            <X size={15} strokeWidth={2.5} />
          </button>
        </div>
      ) : (
        <>
          <span
            className={styles.text}
            onDoubleClick={handleEditStart}
            title="Double-click to edit"
          >
            {todo.text}
          </span>
          <div className={styles.actions}>
            <button
              className={clsx(styles.actionBtn, styles.editBtn)}
              onClick={handleEditStart}
              type="button"
              title="Edit"
            >
              <Pencil size={15} strokeWidth={2} />
            </button>
            <button
              className={clsx(styles.actionBtn, styles.deleteBtn)}
              onClick={() => onDelete(todo.id)}
              type="button"
              title="Delete"
            >
              <Trash2 size={15} strokeWidth={2} />
            </button>
          </div>
        </>
      )}
    </li>
  );
}
