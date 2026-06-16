/**
 * Sidebar — space-themed dark UI
 * Props:
 *   isOpen       – mobile drawer open state
 *   onClose      – close the drawer
 *   chatHistory  – [{ id, title }]
 *   activeChatId – id of the currently selected chat
 *   onNewChat    – start a fresh chat
 *   onSelectChat – (chat) => void
 *   onDeleteChat – (chatId) => void
 *   children     – optional slot (e.g. PDFUpload)
 */

import { useState } from 'react'

const DUMMY_HISTORY = [
  { id: '1', title: 'Chapter 1 summary' },
  { id: '2', title: 'Research paper notes' },
  { id: '3', title: 'Exam prep questions' },
]

function DeleteConfirm({ onConfirm, onCancel }) {
  return (
    <div className="mt-1 rounded-lg border border-red-900/50 bg-red-950/60 px-3 py-2 text-xs text-red-300">
      <p className="mb-2 font-medium">Delete this chat?</p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={onConfirm}
          className="rounded-md bg-red-700 px-2.5 py-1 font-semibold text-white hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 focus:ring-offset-[#0d0d1a]"
        >
          Delete
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-md bg-slate-700 px-2.5 py-1 font-semibold text-slate-300 hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-1 focus:ring-offset-[#0d0d1a]"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}

function Sidebar({
  isOpen = false,
  onClose,
  chatHistory = DUMMY_HISTORY,
  activeChatId = null,
  children,
  onNewChat,
  onSelectChat,
  onDeleteChat,
}) {
  // Tracks which chat id is pending deletion confirmation
  const [pendingDeleteId, setPendingDeleteId] = useState(null)

  function handleNewChat() {
    onNewChat?.()
    onClose?.()
  }

  function handleSelectChat(chat) {
    onSelectChat?.(chat)
    onClose?.()
  }

  function handleDeleteClick(e, chatId) {
    e.stopPropagation()               // don't also fire onSelectChat
    setPendingDeleteId(chatId)
  }

  function handleConfirmDelete(chatId) {
    onDeleteChat?.(chatId)
    setPendingDeleteId(null)
  }

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/70 lg:hidden"
          aria-hidden="true"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        id="app-sidebar"
        className={[
          'fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-[#0d0d1a] shadow-2xl transition-transform duration-300 ease-in-out',
          isOpen ? 'translate-x-0' : '-translate-x-full',
          'lg:static lg:z-auto lg:translate-x-0 lg:shadow-none lg:border-r lg:border-purple-900/40',
        ].join(' ')}
      >
        {/* Close button — mobile only */}
        <div className="flex items-center justify-between border-b border-purple-900/40 p-3 lg:hidden">
          <span className="text-sm font-semibold text-purple-300">Menu</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-purple-400 hover:bg-purple-900/30 hover:text-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-[#0d0d1a]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* New Chat button */}
        <div className="border-b border-purple-900/40 p-3 sm:p-4">
          <button
            type="button"
            onClick={handleNewChat}
            className="flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-sm ring-1 ring-purple-500/30 hover:bg-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-[#0d0d1a]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5"  y1="12" x2="19" y2="12" />
            </svg>
            New Chat
          </button>
        </div>

        {/* Optional slot — e.g. PDFUpload */}
        {children && (
          <div className="border-b border-purple-900/40 p-3 sm:p-4">{children}</div>
        )}

        {/* Chat history */}
        <section className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-4">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-purple-500/70">
            Chat History
          </h2>
          <nav aria-label="Chat history">
            {chatHistory.length === 0 ? (
              <p className="text-sm text-purple-400/50">No chats yet.</p>
            ) : (
              <ul className="space-y-0.5">
                {chatHistory.map((chat) => (
                  <li key={chat.id}>
                    {/* Chat row */}
                    <div
                      className={`group flex w-full items-center gap-2 rounded-lg px-2 py-1.5 ${
                        activeChatId === chat.id
                          ? 'bg-purple-900/40'
                          : 'hover:bg-purple-900/20'
                      }`}
                    >
                      {/* Select button */}
                      <button
                        type="button"
                        onClick={() => handleSelectChat(chat)}
                        className={`flex min-w-0 flex-1 items-center gap-2 text-left text-sm font-medium focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-1 focus:ring-offset-[#0d0d1a] rounded ${
                          activeChatId === chat.id ? 'text-purple-200' : 'text-slate-400 hover:text-purple-200'
                        }`}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0 text-purple-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                        </svg>
                        <span className="truncate">{chat.title}</span>
                      </button>

                      {/* Delete button — visible on hover or when pending */}
                      <button
                        type="button"
                        onClick={(e) => handleDeleteClick(e, chat.id)}
                        aria-label={`Delete "${chat.title}"`}
                        className={`shrink-0 rounded p-1 text-slate-600 transition focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 focus:ring-offset-[#0d0d1a] hover:text-red-400 ${
                          pendingDeleteId === chat.id
                            ? 'text-red-400'
                            : 'opacity-0 group-hover:opacity-100'
                        }`}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                          <path d="M10 11v6M14 11v6" />
                          <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                        </svg>
                      </button>
                    </div>

                    {/* Inline confirmation */}
                    {pendingDeleteId === chat.id && (
                      <DeleteConfirm
                        onConfirm={() => handleConfirmDelete(chat.id)}
                        onCancel={() => setPendingDeleteId(null)}
                      />
                    )}
                  </li>
                ))}
              </ul>
            )}
          </nav>
        </section>
      </aside>
    </>
  )
}

export default Sidebar
