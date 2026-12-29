import reactImg from 
'../assets/Investment-calculator-logo.png';
function Header(){
    return(
        <header id="header">
            <img src={reactImg} />
            <h1>Investment Calculator</h1>
        </header>
    )
}
export default Header;