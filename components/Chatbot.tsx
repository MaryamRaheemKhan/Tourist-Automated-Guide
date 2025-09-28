// // // // "use client";
// // // // import { useChat } from "@ai-sdk/react";
// // // // import ChatInput from "@/components/ChatInput";
// // // // import ChatOutput from "@/components/ChatOutput";

// // // // export default function Chatbot() {
// // // //   const { input, handleInputChange, handleSubmit, messages, status } =
// // // //     useChat();

// // // //   return (
// // // //     <main className="max-w-3xl mx-auto mr-4">
// // // //       <h1 className="text-xl font-semibold mb-4">Help GPT</h1>

// // // //       <div className="space-y-4 mb-4 max-h-[80vh] overflow-y-auto">
// // // //         <ChatOutput messages={messages} status={status} />
// // // //       </div>

// // // //       <ChatInput
// // // //         input={input}
// // // //         handleInputChange={handleInputChange}
// // // //         handleSubmit={handleSubmit}
// // // //       />

// // // //       {/* <p className="text-xs text-muted-foreground mt-2 text-center">
// // // //         Output genarated using content from{" "}
// // // //         <a
// // // //           href="https://www.wikipedia.org/"
// // // //           target="_blank"
// // // //           className="font-bold"
// // // //         >
// // // //           Wikipedia
// // // //         </a>{" "}
// // // //         available under the{" "}
// // // //         <a
// // // //           href="https://creativecommons.org/licenses/by-sa/4.0/"
// // // //           target="_blank"
// // // //           className="font-bold"
// // // //         >
// // // //           Creative Commons Attribution-ShareAlike License.
// // // //         </a>
// // // //       </p> */}
// // // //     </main>
// // // //   );
// // // // }
// // // "use client";
// // // import { useChat } from "@ai-sdk/react";
// // // import ChatInput from "@/components/ChatInput";
// // // import ChatOutput from "@/components/ChatOutput";
// // // import { Button } from "@/components/ui/button";
// // // import { MessageSquare, X } from "lucide-react";
// // // import { useState } from "react";

// // // export default function Chatbot() {
// // //   const [isOpen, setIsOpen] = useState(false);
// // //   const { input, handleInputChange, handleSubmit, messages, status } = useChat();

// // //   const toggleChat = () => setIsOpen(!isOpen);

// // //   return (
// // //     <div className="fixed bottom-8 flex right-8 z-50">
// // //       {isOpen ? (
// // //         <div className="w-[350px] h-[500px] bg-white dark:bg-gray-800 rounded-lg shadow-xl flex flex-col border border-gray-200 dark:border-gray-700">
// // //           {/* Chat header */}
// // //           <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
// // //             <h2 className="text-lg font-semibold">Need help In Planning?</h2>
// // //             <button 
// // //               onClick={toggleChat}
// // //               className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
// // //             >
// // //               <X size={20} />
// // //             </button>
// // //           </div>
          
// // //           {/* Chat content */}
// // //           <div className="flex-1 overflow-y-auto p-4">
// // //             <ChatOutput messages={messages} status={status} />
// // //           </div>
          
// // //           {/* Chat input */}
// // //           <div className="p-4 border-t border-gray-200 dark:border-gray-700">
// // //             <ChatInput
// // //               input={input}
// // //               handleInputChange={handleInputChange}
// // //               handleSubmit={handleSubmit}
// // //             />
// // //           </div>
// // //         </div>
// // //       ) : (
// // //         <button
// // //           onClick={toggleChat}
// // //           className="w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shadow-lg transition-all"
// // //         >
// // //           <MessageSquare size={24} />
// // //           <span className="sr-only">Open chat</span>
// // //         </button>
// // //       )}
// // //     </div>
// // //   );
// // // }
// // "use client";
// // import { useChat } from "@ai-sdk/react";
// // import ChatInput from "@/components/ChatInput";
// // import ChatOutput from "@/components/ChatOutput";
// // import { Button } from "@/components/ui/button";
// // import { MessageSquare, X } from "lucide-react";
// // import { useState } from "react";
// // import { cn } from "@/lib/utils";

// // export default function Chatbot() {
// //   const [isOpen, setIsOpen] = useState(false);
  
// //   // Initialize useChat with proper configuration
// //   const { 
// //     input, 
// //     handleInputChange, 
// //     handleSubmit, 
// //     messages, 
// //     status,
// //     error  // Capture any potential errors
// //   } = useChat({
// //     api: '/api/chat', // Your API route for chat
// //     onError: (err) => {
// //       console.error('Chat error:', err);
// //     }
// //   });

// //   const toggleChat = () => setIsOpen(!isOpen);

// //   return (
// //     <div className="fixed bottom-8 right-8 z-50">
// //       {isOpen ? (
// //         <div className="w-[350px] h-[500px] bg-white dark:bg-gray-800 rounded-lg shadow-xl flex flex-col border border-gray-200 dark:border-gray-700">
// //           {/* Chat header */}
// //           <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
// //             <h2 className="text-lg font-semibold">Need help In Planning?</h2>
// //             <button 
// //               onClick={toggleChat}
// //               className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
// //               aria-label="Close chat"
// //             >
// //               <X size={20} />
// //             </button>
// //           </div>
          
// //           {/* Chat content */}
// //           <div className="flex-1 overflow-y-auto p-4">
// //             {error ? (
// //               <div className="text-red-500 p-2 rounded bg-red-50 dark:bg-red-900/20">
// //                 Error: {error.message}
// //               </div>
// //             ) : (
// //               <ChatOutput messages={messages} status={status} />
// //             )}
// //           </div>
          
// //           {/* Chat input */}
// //           <div className="p-4 border-t border-gray-200 dark:border-gray-700">
// //             <ChatInput
// //               input={input}
// //               handleInputChange={handleInputChange}
// //               handleSubmit={handleSubmit}
// //               disabled={status === 'loading'}
// //             />
// //           </div>
// //         </div>
// //       ) : (
// //         <button
// //           onClick={toggleChat}
// //           className={cn(
// //             "w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-700",
// //             "text-white flex items-center justify-center shadow-lg",
// //             "transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500"
// //           )}
// //           aria-label="Open chat"
// //         >
// //           <MessageSquare size={24} />
// //         </button>
// //       )}
// //     </div>
// //   );
// // }

// "use client";
// import { useChat } from "@ai-sdk/react";
// import ChatInput from "@/components/ChatInput";
// import ChatOutput from "@/components/ChatOutput";
// import { Button } from "@/components/ui/button";
// import { MessageSquare, X } from "lucide-react";
// import { useState, useEffect } from "react";
// import { cn } from "@/lib/utils";
// import { useToast } from "@/components/ui/use-toast";

// export default function Chatbot() {
//   const [isOpen, setIsOpen] = useState(false);
//   const { toast } = useToast();
  
//   const { 
//     input, 
//     handleInputChange, 
//     handleSubmit, 
//     messages, 
//     status,
//     error,
//     setInput,
//     append
//   } = useChat({
//     api: '/api/chat',
//     onError: (err) => {
//       toast({
//         variant: "destructive",
//         title: "Chat Error",
//         description: err.message,
//       });
//     },
//     onFinish: () => {
//       // Scroll to bottom when response completes
//       setTimeout(() => {
//         const chatContainer = document.getElementById('chat-container');
//         if (chatContainer) {
//           chatContainer.scrollTop = chatContainer.scrollHeight;
//         }
//       }, 100);
//     }
//   });

//   // Suggested questions for quick input
//   const suggestedQuestions = [
//     "What's the best budget smartphone right now?",
//     "Compare iPhone 15 and Samsung S24",
//     "Latest smartphone camera technologies"
//   ];

//   const toggleChat = () => setIsOpen(!isOpen);

//   // Handle suggested question click
//   const handleSuggestedQuestion = (question: string) => {
//     setInput(question);
//     append({ role: 'user', content: question });
//   };

//   return (
//     <div className="fixed bottom-8 right-8 z-50">
//       {isOpen ? (
//         <div className="w-[350px] h-[500px] bg-white dark:bg-gray-800 rounded-lg shadow-xl flex flex-col border border-gray-200 dark:border-gray-700">
//           {/* Chat header */}
//           <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
//             <h2 className="text-lg font-semibold">Smartphone Assistant</h2>
//             <button 
//               onClick={toggleChat}
//               className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
//               aria-label="Close chat"
//             >
//               <X size={20} />
//             </button>
//           </div>
          
//           {/* Chat content */}
//           <div 
//             id="chat-container"
//             className="flex-1 overflow-y-auto p-4 space-y-4"
//           >
//             {messages.length === 0 ? (
//               <div className="space-y-3">
//                 <p className="text-sm text-gray-500 dark:text-gray-400">
//                   Ask me anything about smartphones!
//                 </p>
//                 <div className="space-y-2">
//                   {suggestedQuestions.map((question, i) => (
//                     <button
//                       key={i}
//                       onClick={() => handleSuggestedQuestion(question)}
//                       className="text-left p-2 text-sm rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 w-full"
//                     >
//                       {question}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             ) : (
//               <ChatOutput messages={messages} status={status} />
//             )}
//           </div>
          
//           {/* Chat input */}
//           <div className="p-4 border-t border-gray-200 dark:border-gray-700">
//             <ChatInput
//               input={input}
//               handleInputChange={handleInputChange}
//               handleSubmit={handleSubmit}
//               disabled={status === 'loading'}
//               placeholder="Ask about smartphones..."
//             />
//             <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
//               Powered by AI with verified smartphone data
//             </p>
//           </div>
//         </div>
//       ) : (
//         <button
//           onClick={toggleChat}
//           className={cn(
//             "w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-700",
//             "text-white flex items-center justify-center shadow-lg",
//             "transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500",
//             "relative"
//           )}
//           aria-label="Open smartphone assistant"
//         >
//           <MessageSquare size={24} />
//           {messages.length > 0 && (
//             <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
//               {messages.length}
//             </span>
//           )}
//         </button>
//       )}
//     </div>
//   );
// }

"use client";
import { useChat } from "@ai-sdk/react";
import ChatInput from "@/components/ChatInput";
import ChatOutput from "@/components/ChatOutput";
import { Button } from "@/components/ui/button";
import { MessageSquare, X } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  
  const { 
    input, 
    handleInputChange, 
    handleSubmit, 
    messages, 
    status,
    error,
    setInput,
    append
  } = useChat({
    api: '/api/chat',
    onError: (err) => {
      setLocalError(err.message);
      setTimeout(() => setLocalError(null), 5000);
    },
    onFinish: () => {
      // Auto-scroll when response completes
      setTimeout(() => {
        const chatContainer = document.getElementById('chat-container');
        chatContainer?.scrollTo({
          top: chatContainer.scrollHeight,
          behavior: 'smooth'
        });
      }, 100);
    }
  });

  // Suggested questions tailored for smartphone queries
  const suggestedQuestions = [
    "What are the best hiking spots in Germany?",
    "What are the best tourist spots in Germany?",
    "Whar are the nearby hotels to Krakow?"
  ];

  const toggleChat = () => {
    setIsOpen(!isOpen);
    setLocalError(null); // Clear errors when toggling
  };

  const handleSuggestedQuestion = (question: string) => {
    setInput(question);
    append({ role: 'user', content: question });
  };

  return (
    <div className="fixed flex bottom-8 right-8 z-50">
      {isOpen ? (
        <div className="w-[390px] h-[500px] bg-white dark:bg-gray-800 rounded-lg shadow-xl flex flex-col border border-gray-200 dark:border-gray-700">
          {/* Chat header */}
          <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold">Planning for vacations?</h2>
            <button 
              onClick={toggleChat}
              className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              aria-label="Close chat"
            >
              <X size={20} />
            </button>
          </div>
          
          {/* Chat content */}
          <div 
            id="chat-container"
            className="flex-1 overflow-y-auto p-4 space-y-4"
          >
            {localError && (
              <div className="p-2 text-sm text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-300 rounded-md">
                {localError}
              </div>
            )}

            {messages.length === 0 ? (
              <div className="space-y-3">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  I specialize in guiding tourists. Ask me about:
                </p>
                <ul className="space-y-2">
                  {suggestedQuestions.map((question, i) => (
                    <li key={i}>
                      <button
                        onClick={() => handleSuggestedQuestion(question)}
                        className="text-left p-2 text-sm rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 w-full transition-colors"
                      >
                        {question}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <ChatOutput messages={messages} status={status} />
            )}
          </div>
          
          {/* Chat input */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <ChatInput
              input={input}
              handleInputChange={handleInputChange}
              handleSubmit={handleSubmit}
              disabled={status === 'loading'}
              placeholder="Ask about smartphones..."
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
              Answers powered by verified chrome source
            </p>
          </div>
        </div>
      ) : (
        <button
          onClick={toggleChat}
          className={cn(
            "w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-700",
            "text-white flex items-center justify-center shadow-lg",
            "transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500",
            "relative"
          )}
          aria-label="Open smartphone assistant"
        >
          <MessageSquare size={24} />
          {messages.length > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center">
              {messages.length}
            </span>
          )}
        </button>
      )}
    </div>
  );
}