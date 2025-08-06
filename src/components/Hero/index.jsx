import style from './style.module.css'
import background from "../../images/Group 1.png"


export default function Hero(){
    return(
        <>
        <div className={style.imageContainer}>
            <img src={background} alt="" />
        </div>
        </>
    )
}