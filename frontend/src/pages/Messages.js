import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { FaUser, FaPaperPlane, FaHeart } from 'react-icons/fa';

const Messages = () => {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const conversationUserId = searchParams.get('user');

  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    fetchConversations();
    if (conversationUserId) {
      fetchMessages(conversationUserId);
    }
  }, [conversationUserId]);

  const fetchConversations = async () => {
    try {
      const response = await axios.get('/api/messages');
      const messagesData = response.data;

      // Group messages by conversation partner
      const conversationMap = new Map();
      messagesData.forEach((msg) => {
        const partnerId =
          msg.sender._id === user?.id || msg.sender === user?.id
            ? msg.receiver._id || msg.receiver
            : msg.sender._id || msg.sender;
        const partner =
          msg.sender._id === user?.id || msg.sender === user?.id
            ? msg.receiver
            : msg.sender;

        if (!conversationMap.has(partnerId)) {
          conversationMap.set(partnerId, {
            user: partner,
            lastMessage: msg,
            unread: 0,
          });
        } else {
          const conv = conversationMap.get(partnerId);
          if (new Date(msg.createdAt) > new Date(conv.lastMessage.createdAt)) {
            conv.lastMessage = msg;
          }
          if (!msg.read && msg.receiver._id === user?.id) {
            conv.unread++;
          }
        }
      });

      setConversations(Array.from(conversationMap.values()));
    } catch (error) {
      console.error('Error fetching conversations:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (userId) => {
    try {
      const response = await axios.get('/api/messages', {
        params: { conversationWith: userId },
      });
      setMessages(response.data);

      // Find the user object
      const firstMessage = response.data[0];
      if (firstMessage) {
        const partner =
          firstMessage.sender._id === user?.id || firstMessage.sender === user?.id
            ? firstMessage.receiver
            : firstMessage.sender;
        setSelectedUser(partner);
      } else {
        // Fetch user details if no messages exist
        const userResponse = await axios.get(`/api/users/${userId}`);
        setSelectedUser(userResponse.data);
      }
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedUser) return;

    setSending(true);
    try {
      await axios.post('/api/messages', {
        receiver: selectedUser._id || selectedUser,
        content: newMessage,
      });
      setNewMessage('');
      fetchMessages(selectedUser._id || selectedUser);
      fetchConversations();
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message');
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Messages</h1>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden flex" style={{ height: '600px' }}>
          {/* Conversations List */}
          <div className="w-1/3 border-r border-gray-200 overflow-y-auto">
            {conversations.length > 0 ? (
              <div>
                {conversations.map((conv) => {
                  const partnerId = conv.user._id || conv.user;
                  const isSelected = selectedUser && (selectedUser._id === partnerId || selectedUser === partnerId);
                  return (
                    <button
                      key={partnerId}
                      onClick={() => {
                        setSelectedUser(conv.user);
                        fetchMessages(partnerId);
                      }}
                      className={`w-full p-4 text-left border-b border-gray-200 hover:bg-gray-50 transition-colors ${
                        isSelected ? 'bg-primary-50' : ''
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-primary-200 rounded-full flex items-center justify-center flex-shrink-0">
                          {conv.user.profileImage ? (
                            <img
                              src={conv.user.profileImage}
                              alt={conv.user.name}
                              className="w-12 h-12 rounded-full object-cover"
                            />
                          ) : (
                            <FaUser className="text-primary-600" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-gray-800 truncate">{conv.user.name}</p>
                          <p className="text-sm text-gray-600 truncate">
                            {conv.lastMessage.content}
                          </p>
                        </div>
                        {conv.unread > 0 && (
                          <span className="bg-primary-600 text-white text-xs rounded-full px-2 py-1">
                            {conv.unread}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="p-8 text-center text-gray-500">
                <FaHeart className="text-4xl mx-auto mb-4 opacity-50" />
                <p>No conversations yet</p>
              </div>
            )}
          </div>

          {/* Messages Area */}
          <div className="flex-1 flex flex-col">
            {selectedUser ? (
              <>
                {/* Header */}
                <div className="p-4 border-b border-gray-200 bg-gray-50">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary-200 rounded-full flex items-center justify-center">
                      {selectedUser.profileImage ? (
                        <img
                          src={selectedUser.profileImage}
                          alt={selectedUser.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      ) : (
                        <FaUser className="text-primary-600" />
                      )}
                    </div>
                    <p className="font-semibold text-gray-800">{selectedUser.name}</p>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.length > 0 ? (
                    messages.map((msg) => {
                      const isOwn = msg.sender._id === user?.id || msg.sender === user?.id;
                      return (
                        <div
                          key={msg._id}
                          className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                              isOwn
                                ? 'bg-primary-600 text-white'
                                : 'bg-gray-200 text-gray-800'
                            }`}
                          >
                            <p>{msg.content}</p>
                            <p
                              className={`text-xs mt-1 ${
                                isOwn ? 'text-primary-100' : 'text-gray-500'
                              }`}
                            >
                              {new Date(msg.createdAt).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </p>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-center text-gray-500 py-8">
                      <p>No messages yet. Start the conversation!</p>
                    </div>
                  )}
                </div>

                {/* Message Input */}
                <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200">
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Type a message..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                    <button
                      type="submit"
                      disabled={sending || !newMessage.trim()}
                      className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center"
                    >
                      <FaPaperPlane className="mr-2" />
                      Send
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <FaHeart className="text-6xl mx-auto mb-4 opacity-50" />
                  <p>Select a conversation to start messaging</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;

