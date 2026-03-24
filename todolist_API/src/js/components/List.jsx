import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faX } from '@fortawesome/free-solid-svg-icons';




const List = () => {

	const [inputValue, setInputValue] = useState("");
	const [todos, setTodos] = useState([]);

	function getTodos() {
		fetch("https://playground.4geeks.com/todo/users/manuel2", { method: 'GET' })
			.then(response => response.json())
			.then(data => {
				console.log(data);
				setTodos(data.todos);
			})
			.catch((error) => console.log(error));
	}

	function createTodo(todo) {
		fetch("https://playground.4geeks.com/todo/todos/manuel2", {
			method: 'POST',
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				label: todo,
				is_done: false
			})
		})
			.then(response => response.json())
			.then(data => {
				console.log(data);
				getTodos();
			})
			.catch((error) => console.log(error));
	}

	function deleteTodo(id) {
		fetch(`https://playground.4geeks.com/todo/todos/${id}`, {
			method: "DELETE"
		})
			.then(response => {
				if (response.ok) {
					getTodos();
				}
			})
			.catch(error => console.log(error));
	}

	function createUser() {
		fetch("https://playground.4geeks.com/todo/users/manuel2", {
			method: 'POST'
		})
			.then(response => response.json())
			.then(data => console.log(data))
			.catch((error) => console.log(error));
	}

	useEffect(() => {
		getTodos();
		createUser();
	}, []);

	return (
		<div className="Container">
			<h1>Todos</h1>
			<div className="lista">
				<ul>
					<li>
						<input type="text" placeholder="What do you need to do?" onChange={(e) => setInputValue(e.target.value)}
							value={inputValue}
							onKeyUp={(e) => {
								if (e.key === "Enter") {
									createTodo(inputValue);
									setInputValue("");
								}
							}} />
					</li>

					{todos.map((item, index) => (
						<li key={index}>
							{item.label}{" "}
							<FontAwesomeIcon icon={faX} className="icono" onClick={() => deleteTodo(item.id)} />
						</li>
					))}
				</ul>
			</div>

			<div className="task">{todos.length} tasks</div>
		</div>
	);
}

export default List;