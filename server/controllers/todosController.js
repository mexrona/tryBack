const TodosModel = require("../models/TodosModel");

class TodosController {
    async getTodos(req, res) {
        try {
            const query = TodosModel.find({});
            const result = await query;
            res.status(200).json({todos: result});
        } catch (e) {
            res.status(400).json({message: "Произошла ошибака при получении"});
        }
    }

    async addTodo(req, res) {
        try {
            if (!req.body.title) {
                res.status(400).json({
                    message: "Пожалуйста, добавьте заголовок",
                });
            }

            const todoModal = new TodosModel({title: req.body.title});

            await todoModal.save();

            res.status(200).json({message: "Элемент успешно добавлен"});
        } catch (e) {
            res.status(400).json({message: "Произошла ошибака при добавлении"});
        }
    }

    async deleteTodo(req, res) {
        try {
            if (!req.body.title) {
                res.status(400).json({
                    message: "Пожалуйста, укажите заголовок",
                });
            }

            const {deletedCount} = await TodosModel.deleteOne({
                title: req.body.title,
            });

            if (deletedCount === 0) {
                res.status(400).json({
                    message:
                        "Удаление не произошло, пожалуйста, проверьте заголовок",
                });
            }

            res.status(200).json({message: "Элемент был успешно удалён"});
        } catch (e) {
            res.status(400).json({message: "Произошла ошибака при удалении"});
        }
    }

    async editTodo(req, res) {
        try {
            if (!req.body.title && !req.body.newTitle) {
                res.status(400).json({
                    message: "Пожалуйста, укажите заголовок",
                });
            }

            await TodosModel.deleteOne({
                title: req.body.title,
            });

            const todoModal = new TodosModel({title: req.body.newTitle});

            await todoModal.save();

            res.status(200).json({
                message: "Элемент был успешно редактирован",
            });
        } catch (e) {
            res.status(400).json({
                message: `Произошла ошибка при редактировании - ${e}`,
            });
        }
    }
}

module.exports = new TodosController();
