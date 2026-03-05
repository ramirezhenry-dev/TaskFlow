import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, SafeAreaView, TextInput, Alert
} from 'react-native';
import axios from 'axios';
import { getAuth } from 'firebase/auth';

const API_URL = 'http://localhost:3000/api';

export default function TasksScreen() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [loading, setLoading] = useState(false);

  const getToken = async () => {
    const user = getAuth().currentUser;
    return user ? await user.getIdToken() : null;
  };

  const fetchTasks = async () => {
    try {
      const token = await getToken();
      const { data } = await axios.get(`${API_URL}/tasks`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks(data);
    } catch (error) {
      Alert.alert('Error', 'No se pudieron cargar las tareas');
    }
  };

  const addTask = async () => {
    if (!newTask.trim()) return;
    try {
      setLoading(true);
      const token = await getToken();
      await axios.post(`${API_URL}/tasks`,
        { title: newTask },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewTask('');
      fetchTasks();
    } catch (error) {
      Alert.alert('Error', 'No se pudo crear la tarea');
    } finally {
      setLoading(false);
    }
  };

  const toggleTask = async (task) => {
    try {
      const token = await getToken();
      await axios.put(`${API_URL}/tasks/${task.id}`,
        { completed: !task.completed },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchTasks();
    } catch (error) {
      Alert.alert('Error', 'No se pudo actualizar la tarea');
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>TaskFlow 🗂️</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nueva tarea..."
          value={newTask}
          onChangeText={setNewTask}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.taskItem} onPress={() => toggleTask(item)}>
            <Text style={[styles.taskText, item.completed && styles.completed]}>
              {item.completed ? '✅' : '⬜'} {item.title}
            </Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#333', marginBottom: 20 },
  inputContainer: { flexDirection: 'row', marginBottom: 20 },
  input: {
    flex: 1, backgroundColor: '#fff', borderRadius: 10,
    padding: 12, fontSize: 16, borderWidth: 1, borderColor: '#ddd'
  },
  addButton: {
    backgroundColor: '#007AFF', borderRadius: 10,
    padding: 12, marginLeft: 10, justifyContent: 'center'
  },
  addButtonText: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  taskItem: {
    backgroundColor: '#fff', borderRadius: 10,
    padding: 15, marginBottom: 10, borderWidth: 1, borderColor: '#eee'
  },
  taskText: { fontSize: 16, color: '#333' },
  completed: { textDecorationLine: 'line-through', color: '#999' },
});
