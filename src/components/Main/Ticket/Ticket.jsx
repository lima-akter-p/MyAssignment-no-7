import statusImgRed from "../../../assets/statusImgRed.png";
import statusImgYellow from '../../../assets/statusImgYellow.png';
import calendarImg from "../../../assets/ri_calendar-line.png";
import { toast } from "react-toastify";

const Ticket = ({ ticket,inProgress,setInProgress }) => {

  const { id, title, description, customer, priority, status, createdAt } =
    ticket;

  const handleTicketClick = ()=>{
    const exist = inProgress.find(progress=>progress.id===id)
    if(!exist){
      setInProgress([...inProgress,ticket])
      toast.success("Ticket in progress successfully.");
    }else{
      toast.info("Ticket already exist!");
    }
  }  

  return (
    <div onClick={handleTicketClick} className="shadow-lg shadow-gray-500 rounded-2xl p-3 flex flex-col gap-3 cursor-pointer">
      <div className="flex justify-between gap-3">
        <h2 className="text-xl font-medium flex-1">{title}</h2>
        <div style={{backgroundColor:`${status==="Open"?"#B9F8CF":"#F8F3B9"}`}} className="w-fit h-fit flex items-center gap-2 justify-center px-3 py-1 rounded-4xl">
          <img className="h-4 w-4" src={status==="Open"?statusImgRed:statusImgYellow} alt="" />
          <span style={{color: `${status==="Open"?"#02A53B":"#FEBB0C"}`}} className="text-base font-medium">{status}</span>
        </div>
      </div>
      <p className="line-clamp-2 text-base">{description}</p>
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 sm:gap-0">
        <div className="flex justify-between sm:justify-normal items-center gap-2 text-sm font-medium">
          <span className="text-[#627382]">#100{id}</span>
          <span style={{color: `${priority==="High"?"#F83044":priority==="Medium"?"#FEBB0C":"#02A53B"}`}}>
            {priority} Priority
          </span>
        </div>
        <div className="flex justify-between sm:justify-normal items-center gap-2 text-[#627382] text-sm font-medium">
          <span>{customer}</span>
          <div className="flex items-center gap-1">
            <img className="h-5 w-5" src={calendarImg} alt="" />
            <span>{createdAt}</span>
          </div>
        </div>
      </div>
      <div className="flex justify-between items-center gap-2"></div>
    </div>
  );
};

export default Ticket;
