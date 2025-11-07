import './MemoBlock.css';

const MemoBlock = ({ animating, handleMemoClick, memoBlock, index }) => (
  <div
    className="memo-block"
    onClick={() => !memoBlock.flipped && !animating && handleMemoClick(memoBlock)}
  >
    <div className={`memo-block-inner ${memoBlock.flipped ? 'memo-block-flipped' : ''}`}>
      
      {/* Parte frontal: muestra el número del 1 al 16 antes de voltearse */}
      <div className="memo-block-front">
        {index + 1}
      </div>

      {/* Parte trasera: lo que se ve al voltear */}
      <div className="memo-block-back">
        {memoBlock.emoji}
      </div>
    </div>
  </div>
);

export default MemoBlock;
