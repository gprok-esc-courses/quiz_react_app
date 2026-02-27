
function SubmitButton({ callback, running }) {

    return (
        <div>
            <button onClick={callback} disabled={!running}>Submit Answer</button>
        </div>
    )
}

export default SubmitButton;