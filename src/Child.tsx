type ChildProps = {
    changeWord: (newWord: string) => void;
}

function Child(props: ChildProps) {
    return(
        <div className='child'>
            <h3>Child Component</h3>
            <button onClick={() => props.changeWord('Child!!!!!!!!!!!')} className="button">Click Me</button>
        </div>
    )

}
export default Child;