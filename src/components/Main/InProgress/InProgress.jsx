import { toast } from "react-toastify";

const InProgress = ({ progress,resolved,setResolved,inProgress,setInProgress}) => {

  const handleComplete = ()=>{
    const outFromInProgress = inProgress.filter(prog=>prog.id!==progress.id);
    setInProgress(outFromInProgress)
    setResolved([...resolved,progress])
    toast.success("Ticket resolved successfully.");
  }

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-xl">{progress.title}</h2>
      <button onClick={handleComplete} className="text-white text-center text-base font-medium cursor-pointer py-3 rounded-md bg-[#02A53B]">Complete</button>
    </div>
  );
};

export default InProgress;