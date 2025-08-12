import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { IconButton } from "react-native-paper";
import Constants from "expo-constants";

const { width } = Dimensions.get("window");

interface Comment {
  id: string;
  user: string;
  content: string;
  timestamp: string;
}

interface Post {
  id: string;
  user: string;
  content: string;
  timestamp: string;
  likes: number;
  isLiked: boolean;
  comments: Comment[];
}

const DUMMY_POSTS: Post[] = [
  {
    id: "1",
    user: "Bunda Sari",
    content:
      "Anak saya suka sekali makan sayur, bunda-bunda lain bagaimana? Ada tips khusus untuk membuat anak tertarik dengan sayuran?",
    timestamp: "2 jam yang lalu",
    likes: 12,
    isLiked: false,
    comments: [
      {
        id: "c1",
        user: "Bunda Lisa",
        content:
          "Saya biasanya buat sayur jadi bentuk lucu, seperti wortel dipotong bintang",
        timestamp: "1 jam yang lalu",
      },
    ],
  },
  {
    id: "2",
    user: "Bunda Rina",
    content:
      "Ada tips MPASI sehat untuk bayi 8 bulan? Lagi bingung menu yang tepat nih",
    timestamp: "5 jam yang lalu",
    likes: 8,
    isLiked: true,
    comments: [],
  },
  {
    id: "3",
    user: "Bunda Rina",
    content:
      "Ada tips MPASI sehat untuk bayi 8 bulan? Lagi bingung menu yang tepat nih",
    timestamp: "5 jam yang lalu",
    likes: 8,
    isLiked: true,
    comments: [],
  },
  {
    id: "4",
    user: "Bunda Rina",
    content:
      "Ada tips MPASI sehat untuk bayi 8 bulan? Lagi bingung menu yang tepat nih",
    timestamp: "5 jam yang lalu",
    likes: 8,
    isLiked: true,
    comments: [],
  },
];

const KomunitasScreen = () => {
  const [posts, setPosts] = useState<Post[]>(DUMMY_POSTS);
  const [input, setInput] = useState("");
  const [commentInput, setCommentInput] = useState("");
  const [expandedComments, setExpandedComments] = useState<{
    [key: string]: boolean;
  }>({});

  const handlePost = () => {
    if (input.trim() === "") return;
    const newPost: Post = {
      id: Date.now().toString(),
      user: "Anda",
      content: input,
      timestamp: "Baru saja",
      likes: 0,
      isLiked: false,
      comments: [],
    };
    setPosts([newPost, ...posts]);
    setInput("");
  };

  const handleLike = (postId: string) => {
    setPosts(
      posts.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            isLiked: !post.isLiked,
            likes: post.isLiked ? post.likes - 1 : post.likes + 1,
          };
        }
        return post;
      })
    );
  };

  const toggleComments = (postId: string) => {
    setExpandedComments((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };

  const addComment = (postId: string) => {
    if (commentInput.trim() === "") return;

    const newComment: Comment = {
      id: Date.now().toString(),
      user: "Anda",
      content: commentInput,
      timestamp: "Baru saja",
    };

    setPosts(
      posts.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            comments: [...post.comments, newComment],
          };
        }
        return post;
      })
    );

    setCommentInput("");
  };

  const renderItem = ({ item }: { item: Post }) => (
    <View style={styles.postCard}>
      <View style={styles.postHeader}>
        <View style={styles.userAvatar}>
          <Text style={styles.avatarText}>{item.user.charAt(0)}</Text>
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{item.user}</Text>
          <Text style={styles.timestamp}>{item.timestamp}</Text>
        </View>
      </View>

      <Text style={styles.postContent}>{item.content}</Text>

      <View style={styles.postActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleLike(item.id)}>
          <Text style={[styles.actionIcon, item.isLiked && styles.likedIcon]}>
            {item.isLiked ? "❤️" : "🤍"}
          </Text>
          <Text style={[styles.actionText, item.isLiked && styles.likedText]}>
            {item.likes} Suka
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => toggleComments(item.id)}>
          <Text style={styles.actionIcon}>💬</Text>
          <Text style={styles.actionText}>{item.comments.length} Komentar</Text>
        </TouchableOpacity>
      </View>

      {expandedComments[item.id] && (
        <View style={styles.commentsSection}>
          {item.comments.map((comment) => (
            <View key={comment.id} style={styles.commentItem}>
              <View style={styles.commentAvatar}>
                <Text style={styles.commentAvatarText}>
                  {comment.user.charAt(0)}
                </Text>
              </View>
              <View style={styles.commentBody}>
                <Text style={styles.commentUser}>{comment.user}</Text>
                <Text style={styles.commentContent}>{comment.content}</Text>
                <Text style={styles.commentTimestamp}>{comment.timestamp}</Text>
              </View>
            </View>
          ))}

          <View style={styles.addCommentContainer}>
            <TextInput
              style={styles.commentInput}
              placeholder='Tulis komentar...'
              value={commentInput}
              onChangeText={setCommentInput}
              multiline
            />
            <TouchableOpacity
              style={[
                styles.sendButton,
                commentInput.trim() && styles.sendButtonActive,
              ]}
              onPress={() => addComment(item.id)}>
              <Text style={styles.sendButtonText}>Kirim</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.statusBarWhite} />
          <LinearGradient
            colors={["#50a9f1ff", "#085da8ff"]}
            style={styles.headerGradient}>
            <Text style={styles.headerTitle}>Komunitas Bunda</Text>
            <Text style={styles.headerSubtitle}>
              Berbagi Cerita dan Tips Parenting
            </Text>
          </LinearGradient>
        </View>

        <View style={styles.createPostContainer}>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder='Tulis cerita atau pertanyaan Anda...'
              value={input}
              onChangeText={setInput}
              multiline
              maxLength={500}
            />
            <TouchableOpacity
              style={[
                styles.postButton,
                input.trim() && styles.postButtonActive,
              ]}
              onPress={handlePost}>
              <Text style={styles.postButtonText}>Posting</Text>
            </TouchableOpacity>
          </View>
        </View>

        <FlatList
          data={posts}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    paddingBottom: 80,
  },
  header: {},
  statusBarWhite: {
    height: Constants.statusBarHeight,
    backgroundColor: "#fff",
    width: "100%",
    zIndex: 10,
  },
  headerGradient: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    marginBottom: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#fff",
    textAlign: "center",
    opacity: 0.9,
  },
  createPostContainer: {
    backgroundColor: "#ffffff",
    margin: 16,
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
  },
  input: {
    flex: 1,
    minHeight: 40,
    maxHeight: 100,
    backgroundColor: "#f5f7fa",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginRight: 12,
    borderWidth: 1,
    borderColor: "#e1e8ed",
  },
  postButton: {
    backgroundColor: "#e1e8ed",
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  postButtonActive: {
    backgroundColor: "#085da8ff",
  },
  postButtonText: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 16,
  },
  listContainer: {
    paddingBottom: 20,
  },
  postCard: {
    backgroundColor: "#ffffff",
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  userAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#085da8ff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  avatarText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 16,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  timestamp: {
    fontSize: 12,
    color: "#8e8e93",
    marginTop: 2,
  },
  postContent: {
    fontSize: 15,
    lineHeight: 22,
    color: "#1a1a1a",
    marginBottom: 16,
  },
  postActions: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: "#f8f9fa",
  },
  actionIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  actionText: {
    fontSize: 14,
    color: "#5a6c7d",
    fontWeight: "500",
  },
  likedIcon: {
    fontSize: 16,
  },
  likedText: {
    color: "#085da8ff",
    fontWeight: "600",
  },
  commentsSection: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  commentItem: {
    flexDirection: "row",
    marginBottom: 12,
  },
  commentAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#085da8ff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  commentAvatarText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 12,
  },
  commentBody: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    padding: 10,
  },
  commentUser: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 2,
  },
  commentContent: {
    fontSize: 13,
    color: "#1a1a1a",
    lineHeight: 16,
  },
  commentTimestamp: {
    fontSize: 11,
    color: "#8e8e93",
    marginTop: 4,
  },
  addCommentContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginTop: 8,
  },
  commentInput: {
    flex: 1,
    minHeight: 36,
    maxHeight: 72,
    backgroundColor: "#f5f7fa",
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 8,
    fontSize: 14,
    marginRight: 8,
    borderWidth: 1,
    borderColor: "#e1e8ed",
  },
  sendButton: {
    backgroundColor: "#e1e8ed",
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  sendButtonActive: {
    backgroundColor: "#085da8ff",
  },
  sendButtonText: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 14,
  },
});
export default KomunitasScreen;
