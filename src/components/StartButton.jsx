
function StartButton({ callback, running }) {

    return (
        <div>
            <button onClick={callback} disabled={running}>Start New Quiz</button>
        </div>
    )
}

export default StartButton;