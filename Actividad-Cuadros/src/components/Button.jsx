function Button({btnData, onBtnClickCallback}) {
    function onBtnClick(colorHex) {
        // :
        
        console.log('[Button.jsx] onBtnClickCallback is a ... ', typeof onBtnClickCallback)
        onBtnClickCallback(colorHex)
    }

    return (
        
        <div className="button" onClick={() => { onBtnClick(btnData.color) }}>
            {btnData.title}
        </div>
    )
}

export default Button