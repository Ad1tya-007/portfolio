import AppWindow from './AppWindow'
import './MessagesApp.css'

const MESSAGES = [
  { id: 1, text: 'Hi' },
  { id: 2, text: 'Thanks for viewing the portfolio.' },
  { id: 3, text: 'Navigate the folders on the desktop to see more about me.' },
]

function MessagesApp({
  appearance = 'dark',
  isActive,
  zIndex,
  minimized,
  initialOffset,
  onClose,
  onMinimize,
  onFocus,
}) {
  return (
    <AppWindow
      appId="messages"
      title="Messages"
      appearance={appearance}
      isActive={isActive}
      zIndex={zIndex}
      minimized={minimized}
      initialOffset={initialOffset}
      width={860}
      height={560}
      onClose={onClose}
      onMinimize={onMinimize}
      onFocus={onFocus}
      className="messages-window"
    >
      <div className={`messages-app messages-app-${appearance}`}>
        <aside className="messages-sidebar">
          <div className="messages-sidebar-header">Messages</div>
          <div className="messages-thread active">
            <div className="messages-avatar">A</div>
            <div className="messages-thread-copy">
              <div className="messages-thread-name">Aditya</div>
              <div className="messages-thread-preview">Navigate the folders on the desktop to see more about me.</div>
            </div>
          </div>
        </aside>

        <section className="messages-main">
          <header className="messages-header">
            <div className="messages-avatar large">A</div>
            <div>
              <div className="messages-header-name">Aditya</div>
              <div className="messages-header-sub">Portfolio</div>
            </div>
          </header>

          <div className="messages-transcript">
            <div className="messages-day">Today</div>
            {MESSAGES.map((message) => (
              <div key={message.id} className="messages-row incoming" data-from="Aditya">
                <div className="messages-bubble">{message.text}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppWindow>
  )
}

export default MessagesApp
