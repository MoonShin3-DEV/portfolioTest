import style from './style.module.css'
import { ChevronLeft } from 'lucide-react';
import { ChevronRight } from 'lucide-react';
import { Braces } from 'lucide-react';
import { MdSunny } from "react-icons/md";
import { BsFillMoonStarsFill } from "react-icons/bs";

export default function Header() {
    return (
        <>
            <header>
                <div className={style.headerContainer}>

                    <div className={style.developer}>
                        <Braces /> <p>Gustavo Nascimento</p>
                    </div>

                    <div className={style.links}>
                        <ChevronLeft />
                        <a href="">Home</a>
                        <a href="">Projetos</a>
                        <a href="">Habilidades</a>
                        <a href="">About me</a>
                        <ChevronRight />
                    </div>
                    <div className={style.btn}>
                        <button className={style.contact}>Contato</button>
                        <button className={style.colorMode}><BsFillMoonStarsFill size={20} /></button>
                    </div>
                </div>

            </header>
        </>
    )
}