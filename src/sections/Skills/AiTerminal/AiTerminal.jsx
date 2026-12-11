import { useEffect, useRef, useState } from 'react'
import Window from '../../../components/ui/Window/Window'
import { AI_TERMINAL } from '../../../data/skills'
import './AiTerminal.css'

const PROMPT = '~/ia $'
const MS_PER_CHAR = 28
const PAUSE_AFTER_COMMAND = 250
const MS_PER_OUTPUT_LINE = 140

/**
 * Builds the session lines with the delay at which each one appears,
 * so the commands "type" one after another.
 */
const buildSession = ({ tools, areas, nextStep }) => {
  const steps = [
    { command: 'ls herramientas/', output: [{ kind: 'tools', items: tools }] },
    ...areas.map(({ file, highlights }) => ({
      command: `cat ${file}`,
      output: highlights.map((text) => ({ kind: 'highlight', text })),
    })),
    {
      command: `cat ${nextStep.file}`,
      output: [
        { kind: 'heading', text: `# ${nextStep.title}` },
        { kind: 'text', text: nextStep.text },
      ],
    },
  ]

  let time = 0
  return steps.map(({ command, output }) => {
    const commandDelay = time
    time += command.length * MS_PER_CHAR + PAUSE_AFTER_COMMAND
    const lines = output.map((line) => {
      const delay = time
      time += MS_PER_OUTPUT_LINE
      return { ...line, delay }
    })
    time += MS_PER_OUTPUT_LINE
    return { command, commandDelay, lines, endTime: time }
  })
}

const SESSION = buildSession(AI_TERMINAL)
const SESSION_END = SESSION.at(-1).endTime

const AiTerminal = () => {
  const terminalRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  // Start the typing animation the first time the terminal is on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(terminalRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="aiTerminalBlock">
      <h3 className="aiTerminalTitle">{AI_TERMINAL.title}</h3>

      <Window
        ref={terminalRef}
        title={AI_TERMINAL.windowTitle}
        className={`aiTerminal ${isVisible ? 'isVisible' : ''}`}
        bodyClassName="aiTerminalBody"
      >
        {SESSION.map(({ command, commandDelay, lines }) => (
          <div key={command} className="aiTerminalStep">
            <p className="aiTerminalLine" style={{ '--delay': `${commandDelay}ms` }}>
              <span className="aiTerminalPrompt">{PROMPT}</span>{' '}
              <span
                className="aiTerminalCommand"
                style={{ '--chars': command.length, '--duration': `${command.length * MS_PER_CHAR}ms` }}
                >
                {command}
              </span>
            </p>

            {lines.map((line) => (
              <div
                key={line.text ?? line.kind}
                className={`aiTerminalLine aiTerminalOutput ${line.kind}`}
                style={{ '--delay': `${line.delay}ms` }}
                >
                {line.kind === 'tools' ? (
                  <ul className="aiTerminalTools">
                    {line.items.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                ) : (
                  line.text
                )}
              </div>
            ))}
          </div>
        ))}

        <p className="aiTerminalLine" style={{ '--delay': `${SESSION_END}ms` }}>
          <span className="aiTerminalPrompt">{PROMPT}</span>{' '}
          <span className="aiTerminalCursor" aria-hidden="true" />
        </p>
      </Window>
    </div>
  )
}

export default AiTerminal
