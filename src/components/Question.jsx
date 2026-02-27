import he from 'he'

function Question({ data, idx, running }) {

    if(data.length === 0) {
        return (
            <div>
                <h2>Quiz Not Started Yet</h2>
            </div>
        )
    }
    else if(!running) {
        return (
            <div>
                <h2>Quiz is Completed</h2>
            </div>
        )
    }
    else {
        return (
            <div>
                <h2>{ he.decode(data[idx]['question']) }</h2>
            </div>
        )
    }
}

export default Question;