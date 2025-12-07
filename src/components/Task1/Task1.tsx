import Timer from '../Firstpage/Timer/Timer';
import Footer from '../Firstpage/Footer/Footer';
import Stars from '../../assets/stars.svg'
import Hills from '../../assets/mountine.png'

const Task1 = () => {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
        <div className="h-screen w-full absolute z-[-1] bg-[linear-gradient(hsl(224,17%,12%),hsl(350,35%,13%))]">
            <div className="w-full h-[65%] bg-fill">
                <img src={Stars} alt="Star" />
            </div>

            <div className="w-full h-[35%] flex bg-no-repeat bg-fill bg-position-[0px_39px]">
                <img src={Hills} alt="hills"/>
            </div>
        </div>
        <Timer/>
        <Footer/>
    </div>
  )
}

export default Task1