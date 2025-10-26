import Todo from './to_do';
import styles from './to_do_list.module.css';

const TodoList = ({ todos, deleteTodo, toggleTodo }) => {
    return (
        <div className={styles.todoListContainer}>
            {!todos.length && <h2>TODO list is empty</h2>}
            {todos.map((todo) => (
                <Todo
                    key={todo.id}
                    todo={todo}
                    deleteTodo={deleteTodo}
                    toggleTodo={toggleTodo}
                />
            ))}
        </div>
    );
};

export default TodoList;
