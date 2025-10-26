import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from 'primereact/button';
import { Carousel } from 'primereact/carousel';

const Home = () => {
    const [pos, setPos] = useState(false)
    const [icon, setIcon] = useState('pi pi-pause-circle')

    const navigate = useNavigate();
    let arr = ['6876acb736c4f3b82d0060ba', '687674c06f7383b0fc6bec73', '6876a86436c4f3b82d006095', '6876aab736c4f3b82d0060a7', '6876abc836c4f3b82d0060ad', '6876a97736c4f3b82d0060a0', '6876610e6f7383b0fc6beacf'];

    const videoRef = useRef(null);

    const handlePause = () => {
        if (pos === false) {
            if (videoRef.current) {
                videoRef.current.pause();
                setPos(true)
                setIcon('pi pi-play-circle')
            }
        }
        else {
            if (videoRef.current) {
                videoRef.current.play();
                setPos(false)
                setIcon('pi pi-pause-circle')
            }
        }
    };

    const responsiveOptions = [
        {
            breakpoint: '1400px',
            numVisible: 3,
        },
        {
            breakpoint: '1199px',
            numVisible: 2,
        },
        {
            breakpoint: '767px',
            numVisible: 1,
        },
        {
            breakpoint: '575px',
            numVisible: 1,
        }
    ];

    const productTemplate = (name) => {
        const toJpg = `http://localhost:2222/home/${name}.jpg`;
        const toPng = `http://localhost:2222/home/${name}.png`;

        return (
            <div className="flex flex-column surface-card border-round shadow-4 m-3 h-35rem md:h-40rem lg:h-45rem overflow-hidden relative" >
                <div className="relative overflow-hidden flex-grow-1 flex align-items-center justify-content-center ">
                    <img
                        src={toJpg}
                        alt={`${name}`}
                        className="w-full h-full object-cover shadow-2 border-round-xl transition-transform transition-duration-500 transform-scale-100 hover:transform-scale-105"
                        onError={(e) => { e.target.onerror = null; e.target.src = toPng; }}
                    />

                    <div className="overlay flex align-items-center justify-content-center">
                        <div className="content flex flex-column align-items-center justify-content-center">
                            <p className="text-2xl font-medium mb-3 text-center line-height-3"> לקניה מהירה </p>
                            <Button style={{ backgroundColor: '#ead0ca' }} label="צפייה במוצר" onClick={() => navigate(`/product/${name}`)} aria-label={`צפייה במוצר`} />
                        </div>
                    </div>
                </div>
            </div>
        );
    };


    return (
        <>
            <style type='text/css'>
                {`
                    .p-carousel .p-carousel-indicators .p-carousel-indicator button {
                        border-radius: 50% !important;
                        width: 1.2rem !important;
                        height: 1.2rem !important;
                        padding: 0 !important;
                    }

                    .p-carousel .p-carousel-indicators .p-carousel-indicator.p-highlight button {
                        background-color:  #ead0ca; 
                    }

                    .overlay {
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        background-color: rgba(0, 0, 0, 0.5);
                        display: flex;
                        align-items: flex-end;
                        justify-content: center;
                        opacity: 0;
                        transition: opacity 0.3s ease;
                    } 

                    .relative:hover .overlay {
                        opacity: 1;
                    }

                    .content {
                        text-align: center;
                        color: white;
                        transform: translateY(30px);
                        transition: transform 0.3s ease;
                    }

                    .relative:hover .content {
                        transform: translateY(0);
                    }

                    .imgX{
                        transition: transform 0.3s ease-in-out, z-index 0.3s ease-in-out;
                        transform-origin: center center;
                        position: relative;
                    }

                    .imgX:hover {
                        transform: scale(1.05);
                    }
                `}
            </style>
            <h2 className="text-center mb-5 text-4xl text-900">גלריית המוצרים המומלצים שלנו</h2>
            <Carousel
                value={arr}
                numVisible={responsiveOptions[0].numVisible}
                responsiveOptions={responsiveOptions}
                circular
                autoplayInterval={3000}
                itemTemplate={productTemplate}
                showNavigators={true}
                showIndicators={true}
            />

            <div className="relative overflow-hidden w-6 mx-auto shadow-8 border-round-xl w-6 p-0 m-8">
                <video ref={videoRef} playsInline loop muted autoPlay className="video w-full h-full object-contain p-0">
                    <source src='http://localhost:2222/סיר.mp4' type='video/mp4' />
                </video>
                <div className="overlay flex align-items-center justify-content-center">
                    <Button onClick={handlePause} className="p-button-rounded p-component p-button-icon-only w-3rem h-3rem"><i className={icon} style={{ fontSize: '3rem', backgroundColor: '#ead0ca' }} /></Button>
                </div>
            </div>

            <div className="flex flex-wrap justify-content-center column-gap-8 row-gap-6 mx-auto m-8 font-bold text-4xl" style={{ maxWidth: "70rem" }}>
                <p>חברות וארגונים שפינקו את העובדים</p>
                <div className="flex flex-wrap justify-content-center column-gap-4 row-gap-6 relative overflow-hidden">
                    <img className="imgX border-round-xl h-12rem shadow-2" src={`http://localhost:2222/logos/גנים.avif`} alt="לוגו גנים" />
                    <img className="imgX border-round-xl h-12rem shadow-2" src={`http://localhost:2222/logos/חבד.avif`} alt="לוגו חבד" />
                    <img className="imgX border-round-xl h-12rem shadow-2" src={`http://localhost:2222/logos/יחד.jpg`} alt="לוגו יחד" />
                    <img className="imgX border-round-xl h-12rem shadow-2" src={`http://localhost:2222/logos/כלל.avif`} alt="לוגו כלל" />
                    <img className="imgX border-round-xl h-12rem shadow-2" src={`http://localhost:2222/logos/מזרחי.jpg`} alt="לוגו מזרחי" />
                    <img className="imgX border-round-xl h-12rem shadow-2" src={`http://localhost:2222/logos/משפחה.avif`} alt="לוגו משפחה" />
                    <img className="imgX border-round-xl h-12rem shadow-2" src={`http://localhost:2222/logos/עזר.png`} alt="לוגו עזר" />
                    <img className="imgX border-round-xl h-12rem shadow-2" src={`http://localhost:2222/logos/שירן.avif`} alt="לוגו שירן" />
                    <img className="imgX border-round-xl h-12rem shadow-2" src={`http://localhost:2222/logos/הלפרין.webp`} alt="לוגו הלפרין" />
                    <img className="imgX border-round-xl h-12rem shadow-2" src={`http://localhost:2222/logos/איחוד.webp`} alt="לוגו איחוד" />
                </div>
            </div>

            <div className='m-5 '>
                <p className='font-bold text-2xl'>Home is the scent of fresh laundry, bowl of fruit and flowers that needs water - it's the little things that say: someone</p>
                <p className='font-bold text-2xl'> lives here and loves it</p>
            </div>

            <div className='mx-auto m-8' style={{ maxWidth: "95rem" }}>
                <div className='flex flex-wrap align-items-center mb-8'>
                    <div className="col-6 flex justify-content-center overflow-hidden relative">
                        <img className="imgX border-round-xl h-30rem shadow-2" src={`http://localhost:2222/סיפור1.webp`} alt="סיפור1" />
                    </div>
                    <div className='col-6 text-center flex flex-column justify-content-center align-items-center'>
                        <h1 className='font-bold text-4xl'>מפות, מפיות, חבקים ותכשיטים לבית</h1>
                        <p className='text-2xl'>עם הצוות המהמם של קאזה בלה התחלנו ליצור קולקציות מגוונות וצבעוניות, נוטפות סטייל 4 פעמים בשנה לפי עונות ומועדים, מגמות אופנתיות וביקוש מכן 😍 היה לנו חשוב שהאיכות לא תיפול מהיופי. המוצרים שלנו עשויים מחומרי גלם איכותיים, שלא מתקמטים ונשמרים גם אחרי כביסות וכתמי ידיים ויין של קידוש כי אנחנו מבינות מה זה.</p>
                    </div>
                </div>

                <div className='flex flex-wrap align-items-center'>
                    <div className='col-6 text-center flex flex-column justify-content-center align-items-center'>
                        <h1 className='font-bold'>הייחודיות של קאזה בלה טמונה בשילובים</h1>
                        <p className='text-2xl'>הקולקציות מורכבות מפריטים שמשלימים אחד את השני ומאפשרים חיבורים מקוריים להלבשת שולחן. כל אחת ואחד יוכלו למצוא פריטים ודרכם להגדיר את עצמם ואת אופי האירוח,🌺 ולהשתנות מפעם לפעם כי זה הכי כיף </p>
                    </div>
                    <div className="col-6 flex justify-content-center overflow-hidden relative">
                        <img className="imgX border-round-xl h-30rem shadow-2" src={`http://localhost:2222/סיפור2.webp`} alt="סיפור2" />
                    </div>
                </div>
                <div className='flex flex-wrap align-items-center mt-4'>
                    <div className="col-6 flex justify-content-center overflow-hidden relative">
                        <img className="imgX border-round-xl h-30rem shadow-2" src={`http://localhost:2222/סיפור3.webp`} alt="סיפור3" />
                    </div>
                    <div className='col-6 text-center flex flex-column justify-content-center align-items-center'>
                        <h1 className='font-bold'>בזכות האהבה שלכן. תודה</h1>
                        <p className='text-2xl'>הדגש שלנו הוא על אופנת שולחן דרך סטיילינג עכשווי ומשחק עם צבעים וטקסטורות - כדי לרענן את השולחן המוכר ולהקפיץ אותו בכמה רמות מעל. אבל בזכות האהבה שלכן, לא התאפקנו ויצרנו גם תכשיטים לכל הבית. סלון, חדרי שינה, מרפסת, מטבח – יש לנו את האביזרים שישדרגו כל לוק ונשמה של כל מרחב.
                            וכל הזמן אנחנו יוצרות וחושבות איך עוד לשדרג את החוויה הקסומה הזו מסביב לשולחן ככה שתהיה משמחת ומגבשת. יצירתית ומקרבת. אפילו האוכל טעים יותר ככה, בדקנו 😍 יש לנו גם קהילת-שולחן משגעת עם טיפים והשראות. מזמינות כל אחת</p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Home;

