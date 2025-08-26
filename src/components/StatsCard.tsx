import type { Data } from "../types/data"
import { usePeriodStore } from "../store/period.store"

export const StatsCard = ({ title, timeframes }: Data) => {

  const { period } = usePeriodStore()
  
  const colors: Record<string, string> = {
    work: "bg-Orange-300-work",
    play: "bg-Blue-300-play",
    study: "bg-Pink-400-study",
    exercise: "bg-Green-400-exercise",
    social: "bg-Purple-700-social",
    selfcare: "bg-Yellow-300-self-care"
  }

  const icons: Record<string, string> = {
    work: "bg-[url('/public/images/icon-work.svg')]",
    play: "bg-[url('/public/images/icon-play.svg')]",
    study: "bg-[url('/public/images/icon-study.svg')]",
    exercise: "bg-[url('/public/images/icon-exercise.svg')]",
    social: "bg-[url('/public/images/icon-social.svg')]",
    selfcare: "bg-[url('/public/images/icon-self-care.svg')]"
  }

  const icon = icons[title.toLowerCase().replace(" ", "")]
  const color = colors[title.toLowerCase().replace(" ", "")]

  return (
    <div className={` ${color} rounded-[15px] h-[160px] relative ${icon} bg-no-repeat bg-[position:right_10px_top_-10px] md:h-[213px] xl:h-[244px]`}>
        <div className="bg-Navy-900 rounded-[15px] p-6 absolute bottom-0 w-full">
            <div className="flex justify-between items-center">
                <p className="text-lg font-medium">{title}</p>
                <img className="cursor-pointer" src="/images/icon-ellipsis.svg" alt="icon ellipsis" />
            </div>
            <div className="flex justify-between items-center md:flex-col md:items-start">
                <p className="text-[2rem] font-extralight md:text-[3.5rem]">{timeframes[period].current} hrs</p>
                <p className="text-[.9375rem] text-Navy-200">Last week - {timeframes[period].previous} hrs</p>
            </div> 
        </div>

    </div>
  )
}
