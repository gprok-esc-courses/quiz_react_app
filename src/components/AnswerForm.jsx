
function AnswerForm({ callback }) {

    function trueClicked() {
        callback(true)
    }

    function falseClicked() {
        callback(false) 
    }


    return (
        <div>
            <input type="radio" name="user_response" id="true" onClick={trueClicked}
            value="True" /> <label>TRUE</label> <br />
            <input type="radio" name="user_response" id="false" onClick={falseClicked}
            value="False" /> <label>FALSE</label>
        </div>
    )
}

export default AnswerForm;