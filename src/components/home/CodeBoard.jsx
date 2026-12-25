import './code-board.css';
import ToolLogo from '../ui/ToolLogo';

// Decorative editor, built only from facts already on the page. Each token is [colour, text].
const codeLines = [
  [['keyword', '<?php']],
  [['comment', '// Writing code since 2011']],
  [['var', '$developer'], ['text', ' = [']],
  [['prop', "  'name'"], ['text', ' => '], ['string', "'S M Shahadat Hossain'"], ['text', ',']],
  [['prop', "  'role'"], ['text', ' => '], ['string', "'WordPress & Front-End Developer'"], ['text', ',']],
  [['prop', "  'experience'"], ['text', ' => '], ['string', "'8+ years'"], ['text', ',']],
  [['prop', "  'stack'"], ['text', ' => ['], ['string', "'WordPress'"], ['text', ', '], ['string', "'Gutenberg'"], ['text', ', '], ['string', "'PHP'"], ['text', ', '], ['string', "'React'"], ['text', '],']],
  [['prop', "  'available'"], ['text', ' => '], ['bool', 'true'], ['text', ',']],
  [['text', '];']],
  [],
  [['fn', 'add_action'], ['text', '( '], ['string', "'after_setup_theme'"], ['text', ', '], ['keyword', 'function'], ['text', ' () {']],
  [['fn', '  add_theme_support'], ['text', '( '], ['string', "'block-templates'"], ['text', ' );']],
  [['text', '} );']],
];

const CodeBoard = () => (
  <div className="board" aria-hidden="true">
    <div className="board-stage">
      <div className="board-window">
        <div className="board-bar">
          <i /><i /><i />
          <span className="board-file">functions.php</span>
          <span className="board-lang">PHP</span>
        </div>
        <pre>
          {codeLines.map((tokens, line) => (
            <span className="board-line" key={line}>
              <span className="board-number">{line + 1}</span>
              {tokens.map(([colour, text], index) => <span className={`code-${colour}`} key={index}>{text}</span>)}
              {line === codeLines.length - 1 && <span className="board-caret" />}
            </span>
          ))}
        </pre>
      </div>

      <div className="board-terminal">
        <span>$ wp core update</span>
        <span className="code-string">✓ Success: WordPress is up to date.</span>
      </div>

      <span className="board-label board-label--wp"><ToolLogo name="wordpress" />WordPress</span>
      <span className="board-label board-label--gutenberg">
        <svg viewBox="0 0 24 24"><path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z" /></svg>
        Gutenberg
      </span>
      <span className="board-label board-label--woo">
        <svg viewBox="0 0 24 24">
          <path fill="none" stroke="currentColor" strokeWidth="2.2" d="M2 4h3l3 11h10l3-8H6" />
          <circle cx="9.5" cy="19.5" r="1.9" />
          <circle cx="16.5" cy="19.5" r="1.9" />
        </svg>
        WooCommerce
      </span>

      <span className="board-tile"><svg viewBox="0 0 24 24"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg></span>
      <svg className="board-star" viewBox="0 0 24 24"><path d="M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12z" /></svg>
    </div>
  </div>
);

export default CodeBoard;
