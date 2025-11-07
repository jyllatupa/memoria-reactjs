import MemoBlock from '../MemoBlock/MemoBlock';
import './Board.css';

const Board = ({ animating, handleMemoClick, memoBlocks }) => {
  return (
    <main className="board">
      {memoBlocks.map((memoBlock, i) => (
        <MemoBlock
          key={`${i}_${memoBlock.emoji}`}
          animating={animating}
          handleMemoClick={handleMemoClick}
          memoBlock={memoBlock}
          index={i}  // ✅ enviamos el número de tarjeta
        />
      ))}
    </main>
  );
};

export default Board;
