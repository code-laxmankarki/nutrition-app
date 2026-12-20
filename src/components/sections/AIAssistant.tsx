import { useState } from 'react'
import { motion } from 'framer-motion'
import { Bot, Send, Sparkles } from 'lucide-react'
import { assistantReplies } from '../../data/aiAssistant'
import { Container } from '../common/Container'
import { SectionHeading } from '../common/SectionHeading'

export function AIAssistant() {
  const [activeIndex, setActiveIndex] = useState(1)
  const active = assistantReplies[activeIndex]

  return (
    <section className="ai-assistant section">
      <Container>
        <div className="ai-assistant__grid">
          <div className="ai-assistant__copy">
            <SectionHeading
              eyebrow="AI NUTRITION ASSISTANT"
              title="Your Smart Companion for Everyday Nutrition"
              description="Explore sample conversations that show how the app can help answer nutrition questions and suggest practical meals."
            />
            <div className="ai-assistant__chips" aria-label="Example nutrition questions">
              {assistantReplies.map((reply, index) => (
                <button
                  className={index === activeIndex ? 'ai-chip ai-chip--active' : 'ai-chip'}
                  type="button"
                  key={reply.question}
                  onClick={() => setActiveIndex(index)}
                >
                  {reply.question}
                </button>
              ))}
            </div>
            <p className="demo-note"><Sparkles size={16} /> Illustrative product demonstration. No live AI is connected.</p>
          </div>

          <motion.div
            className="assistant-window"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
          >
            <div className="assistant-window__header">
              <span><Bot size={20} /></span>
              <div><strong>Nutrition Assistant</strong><small>Illustrative response</small></div>
            </div>
            <div className="assistant-window__messages" aria-live="polite">
              <div className="chat-message chat-message--user">{active.question}</div>
              <motion.div
                key={active.question}
                className="chat-message chat-message--assistant"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <span className="chat-message__avatar"><Bot size={16} /></span>
                <div>
                  <p>{active.answer}</p>
                  <ul>{active.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              </motion.div>
            </div>
            <div className="assistant-window__input">
              <span>Ask a nutrition question...</span>
              <button type="button" aria-label="Illustrative send button" disabled><Send size={17} /></button>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
