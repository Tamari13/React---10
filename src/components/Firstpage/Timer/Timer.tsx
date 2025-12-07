import  {useState, useEffect} from 'react'
import type {TimeLeft} from '../../../types/time';

const timer = () => {

  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 7);
  
  const calculateTimeLeft = (): TimeLeft => {
  const diff = targetDate.getTime() - Date.now();
    
    if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    };

    return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60)
    };
    }

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className=" relative z-10 h-screen flex flex-col items-center justify-evenly ">

        <div className="text-center  text-6xl">
            <h1 className="text-white font-light tracking-[3px] cursor-pointer ">
                We’re launching soon
            </h1>
        </div>

            <div className="grid grid-cols-4 gap-20">

                <div className="flex flex-col justify-center items-center h-[150px]">
                    <div className="relative z-10 flex justify-center items-center h-[90%] w-30 rounded-[10px] cursor-pointer shadow-[2px_2px_4px_3px_rgba(0,0,0,0.337)] bg-[linear-gradient(hsl(235,16%,15%)_50%,hsl(237,21%,20%)_50%)]">
                        <h2 className="font-bold text text-7xl text-[hsl(345,95%,68%)] cursor-pointer  hover:text-[hsl(345,82%,52%)]" id="days">{String(timeLeft.days).padStart(2, '0')}</h2>
                    </div>
                    <h3 className="description mt-4 text-1xl text-gray-500 tracking-[3px]">DAYS</h3>
                </div>

                <div className="flex flex-col justify-center items-center h-[150px]">
                    <div className="relative z-10 flex justify-center items-center h-[90%] w-30 rounded-[10px] cursor-pointer shadow-[2px_2px_4px_3px_rgba(0,0,0,0.337)] bg-[linear-gradient(hsl(235,16%,15%)_50%,hsl(237,21%,20%)_50%)]">
                        <h2 className="font-bold text text-7xl text-[hsl(345,95%,68%)] cursor-pointer hover:text-[hsl(345,82%,52%)]" id="hours">{String(timeLeft.hours).padStart(2, '0')}</h2>
                    </div>
                    <h3 className="description mt-4 text-1xl text-gray-500 tracking-[3px]">HOURS</h3>
                </div>

                <div className="flex flex-col justify-center items-center h-[150px]">
                    <div className="relative z-10 flex justify-center items-center h-[90%] w-30 rounded-[10px] cursor-pointer shadow-[2px_2px_4px_3px_rgba(0,0,0,0.337)] bg-[linear-gradient(hsl(235,16%,15%)_50%,hsl(237,21%,20%)_50%)]">
                        <h2 className="font-bold text text-7xl text-[hsl(345,95%,68%)] cursor-pointer hover:text-[hsl(345,82%,52%)]" id="minutes">{String(timeLeft.minutes).padStart(2, '0')}</h2>
                    </div>
                    <h3 className="description mt-4 text-1xl text-gray-500 tracking-[3px]">MINUTES</h3>
                </div>

                <div className="flex flex-col justify-center items-center h-[150px]">
                    <div className="relative z-10 flex justify-center items-center h-[90%] w-30 rounded-[10px] cursor-pointer shadow-[2px_2px_4px_3px_rgba(0,0,0,0.337)] bg-[linear-gradient(hsl(235,16%,15%)_50%,hsl(237,21%,20%)_50%)]">
                        <h2 className="font-bold text text-7xl text-[hsl(345,95%,68%)] cursor-pointer hover:text-[hsl(345,82%,52%)]" id="seconds">{String(timeLeft.seconds).padStart(2, '0')}</h2>
                    </div>
                    <h3 className="description mt-4 text-1xl text-gray-500 tracking-[3px]">SECONDS</h3>
                </div>

            </div> 
        </div>
        
    ) 
        
}

export default timer