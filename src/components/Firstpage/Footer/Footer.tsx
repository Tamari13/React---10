
import Facebook from '../../../assets/iconfacebook.svg'
import Instagram from '../../../assets/iconinstagram.svg'
import Pin from '../../../assets/iconpin.svg'

const Footer = () => {
  return (
    <footer>
        <div className="flex w-full justify-center gap-20 pb-30 ">
            <a href="https://www.facebook.com/" >
                <img src={Facebook}  alt="facebook"/>
            </a>

            <a href="https://www.instagram.com/" >
                <img src={Instagram}  alt="instagram"/>
            </a>

            <a href="https://www.pinterest.com/" >
                <img src={Pin} alt="pin"/>
            </a>
        </div>  
    </footer>
        )
}

export default Footer