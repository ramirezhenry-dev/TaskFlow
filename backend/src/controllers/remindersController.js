const { db } = require('../config/firebase');

const getReminders = async (req, res) => {
  try {
    const snapshot = await db.collection('reminders')
      .where('userId', '==', req.user.uid)
      .orderBy('reminderDate', 'asc').get();
    const reminders = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(reminders);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener recordatorios' });
  }
};

const createReminder = async (req, res) => {
  try {
    const { title, description, reminderDate } = req.body;
    const reminder = {
      title,
      description: description || '',
      reminderDate,
      triggered: false,
      userId: req.user.uid,
      createdAt: new Date().toISOString(),
    };
    const docRef = await db.collection('reminders').add(reminder);
    res.status(201).json({ id: docRef.id, ...reminder });
  } catch (error) {
    res.status(500).json({ error: 'Error al crear recordatorio' });
  }
};

const updateReminder = async (req, res) => {
  try {
    await db.collection('reminders').doc(req.params.id).update(req.body);
    res.json({ message: 'Recordatorio actualizado' });
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar recordatorio' });
  }
};

const deleteReminder = async (req, res) => {
  try {
    await db.collection('reminders').doc(req.params.id).delete();
    res.json({ message: 'Recordatorio eliminado' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar recordatorio' });
  }
};

module.exports = { getReminders, createReminder, updateReminder, deleteReminder };
