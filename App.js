import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  TextInput,
  StatusBar,
} from 'react-native';

const INITIAL_POSTS = [
  {
    id: '1',
    author: '@wajdi',
    content: 'أهلاً بكم في WAJTOK! أول منشور للتطبيق من الجوال مباشرة.',
    likes: 12,
  },
  {
    id: '2',
    author: '@wajtok_team',
    content: 'جاري تجهيز البناء السحابي وربط قاعدة البيانات خطوة بخطوة.',
    likes: 8,
  },
];

export default function App() {
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [text, setText] = useState('');

  const addPost = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const newPost = {
      id: Date.now().toString(),
      author: '@08wajdi',
      content: trimmed,
      likes: 0,
    };
    setPosts([newPost, ...posts]);
    setText('');
  };

  const toggleLike = (id) => {
    setPosts((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, likes: item.likes + 1 } : item
      )
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.logo}>WAJTOK</Text>
        <Text style={styles.subtitle}>@08wajdi</Text>
      </View>

      <View style={styles.inputBox}>
        <TextInput
          style={styles.input}
          placeholder="اكتب منشوراً جديداً في WAJTOK..."
          placeholderTextColor="#888"
          value={text}
          onChangeText={setText}
        />
        <TouchableOpacity style={styles.postBtn} onPress={addPost}>
          <Text style={styles.postBtnText}>نشر</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.author}>{item.author}</Text>
            <Text style={styles.content}>{item.content}</Text>
            <TouchableOpacity
              style={styles.likeBtn}
              onPress={() => toggleLike(item.id)}
            >
              <Text style={styles.likeText}>إعجاب ({item.likes})</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1115',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#222630',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    color: '#f5b700',
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  subtitle: {
    color: '#9aa0a6',
    fontSize: 13,
  },
  inputBox: {
    flexDirection: 'row',
    padding: 12,
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#222630',
  },
  input: {
    flex: 1,
    backgroundColor: '#1a1e26',
    color: '#ffffff',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    textAlign: 'right',
  },
  postBtn: {
    backgroundColor: '#f5b700',
    borderRadius: 10,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  postBtnText: {
    color: '#0f1115',
    fontWeight: 'bold',
    fontSize: 14,
  },
  list: {
    padding: 12,
    gap: 10,
  },
  card: {
    backgroundColor: '#1a1e26',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#262b36',
  },
  author: {
    color: '#f5b700',
    fontWeight: 'bold',
    marginBottom: 6,
    fontSize: 13,
  },
  content: {
    color: '#f1f3f4',
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'right',
    marginBottom: 10,
  },
  likeBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#252b37',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  likeText: {
    color: '#e8eaed',
    fontSize: 12,
  },
});
