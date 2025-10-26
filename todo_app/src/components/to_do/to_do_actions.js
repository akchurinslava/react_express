import Button from '../ui/button';
import { RiDeleteBin2Line, RiRefreshLine } from 'react-icons/ri';
import styles from './to_do_actions.module.css';

const to_do_actions = ({
    resetTodos,
    deleteCompletedTodos,
    completedTodosExist,
}) => {
    return (
        <div className={styles.to_do_actionsContainer}>
            <Button title="Reset Todos" onClick={resetTodos}>
                <RiDeleteBin2Line />
            </Button>
            <Button
                title="Clear Completed Todos"
                onClick={deleteCompletedTodos}
                disabled={!completedTodosExist}
            >
                <RiRefreshLine />
            </Button>
        </div>
    );
};

export default to_do_actions;
