import ChatHeader from '@/components/ui/ChatHeader'
import { getTheme, ThemeColors } from '@/theme/colorScheme'
import { useLocalSearchParams } from 'expo-router'
import React, { useState } from 'react'
import { 
  StyleSheet, 
  useColorScheme, 
  View, 
  FlatList, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform,
  Text
} from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'

const dummyMessages = [
  { id: '1', text: 'Hey, how are you?', sender: 'them', time: '10:00 AM' },
  { id: '2', text: 'I am doing well, thanks! What about you?', sender: 'me', time: '10:05 AM' },
  { id: '3', text: 'Also good. Let me know if you want to catch up later.', sender: 'them', time: '10:06 AM' },
  { id: '4', text: 'Sure, I will call you in the evening.', sender: 'me', time: '10:08 AM' },
  { id: '5', text: 'Perfect! Talk to you then.', sender: 'them', time: '10:10 AM' },
]

const Chat = () => {

  const { id } = useLocalSearchParams()

  const mode = useColorScheme()

  const theme = getTheme(mode)

  const style = styles(theme)

  const [message, setMessage] = useState('')
  
  const insets = useSafeAreaInsets()

  const renderItem = ({ item }: any) => {
    const isMe = item.sender === 'me'
    return (
      <View style={[style.messageWrapper, isMe ? style.messageWrapperMe : style.messageWrapperThem]}>
        <View style={[style.messageBubble, isMe ? style.messageBubbleMe : style.messageBubbleThem]}>
          <Text style={[style.messageText, isMe ? style.messageTextMe : style.messageTextThem]}>
            {item.text}
          </Text>
          <Text style={[style.messageTime, isMe ? style.messageTimeMe : style.messageTimeThem]}>
            {item.time}
          </Text>
        </View>
      </View>
    )
  }

  return (
    <KeyboardAvoidingView 
      style={style.keyboardAvoiding} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <SafeAreaView style={style.main} edges={['top', 'left', 'right']}>
        <ChatHeader
          name="John Doe"
          lastSeen="10:00 AM"
          status={true}
          avatar="https://cdn-icons-png.flaticon.com/512/6858/6858504.png"
          id={id}
        />
        
        <FlatList
          data={dummyMessages}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={style.chatListContent}
          showsVerticalScrollIndicator={false}
        />

        <View style={[style.inputContainer, { paddingBottom: Math.max(insets.bottom, 12) }]}>
          <TextInput
            style={style.textInput}
            placeholder="Type a message..."
            keyboardType='default'
            placeholderTextColor={theme.textDisabled}
            value={message}
            onChangeText={setMessage}
            multiline
          />
          <TouchableOpacity style={style.sendButton} activeOpacity={0.7}>
            <Ionicons name="send" size={18} color={"#FFF"} style={{ marginLeft: 2 }} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  )
}

export default Chat

const styles = (theme: ThemeColors) => StyleSheet.create({
  main : {
    flex: 1,
    backgroundColor: theme.background,
  },
  keyboardAvoiding: {
    flex: 1,
    backgroundColor: theme.background,
  },
  chatListContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 8,
    paddingTop: 10,
  },
  messageWrapper: {
    maxWidth: '80%',
  },
  messageWrapperMe: {
    alignSelf: 'flex-end',
  },
  messageWrapperThem: {
    alignSelf: 'flex-start',
  },
  messageBubble: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    minWidth: 80,
  },
  messageBubbleMe: {
    backgroundColor: theme.primary,
    borderBottomRightRadius: 4,
  },
  messageBubbleThem: {
    backgroundColor: theme.surface,
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 22,
  },
  messageTextMe: {
    color: '#FFF',
  },
  messageTextThem: {
    color: theme.textPrimary,
  },
  messageTime: {
    fontSize: 11,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  messageTimeMe: {
    color: 'rgba(255,255,255,0.7)',
  },
  messageTimeThem: {
    color: theme.textSecondary,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: theme.surface,
    borderTopWidth: 1,
    borderTopColor: theme.border,
  },
  textInput: {
    flex: 1,
    backgroundColor: theme.background,
    color: theme.textPrimary,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 12 : 10,
    paddingBottom: Platform.OS === 'ios' ? 12 : 10,
    maxHeight: 100,
    minHeight: 44,
    fontSize: 15,
  },
  sendButton: {
    backgroundColor: theme.primary,
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
})
