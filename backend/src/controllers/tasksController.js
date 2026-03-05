const { db } = require('../config/firebase');

const getTasks = async (req, res) => {
  try {
    const snapshot = await db.collection('tasks')
      .where('userId', '==', req.user.uid)
      .orderBy('createdAt', 'desc').get();
    const tasks = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener tareas' });
  }
};

const createTask = async (req, res) => {
  try {
    const { title, description, dueDate, priority } = req.body;
    const task = {
      title,
      description: description || '',
      dueDate: dueDate || null,
      priority: priority || 'normal',
      completed: false,
      userId: req.user.uid,
      createdAt: new Date().toISOString(),
    };
    const docRef = await db.collection('tasks').add(task);
    res.status(201).json({ id: docRef.id, ...task });
  } catch (error) {
    res.status(500).json({ error: 'Error al crear tarea' });
  }
};

const updateTask = async (req, res) => {
  try {
    await db.collection('tasks').doc(req.params.id).update(req.body);
    res.json({ message: 'Tarea actualizada' });
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar tarea' });
  }
};

const deleteTask = async (req, res) => {
  try {
    await db.collection('tasks').doc(req.params.id).delete();
    res.json({ message: 'Tarea eliminada' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar tarea' });
  }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };
