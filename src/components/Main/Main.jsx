import { use, useEffect } from "react";
import Ticket from "./Ticket/Ticket";
import InProgress from "./InProgress/InProgress";
import Resolved from "./Resolved/Resolved";

const Main = ({allTickets,setAllTickets,dataPromise,inProgress,setInProgress,resolved,setResolved}) => {

  const data = use(dataPromise)

  useEffect(()=>{
    setAllTickets(data);
  },[data,setAllTickets])

  const matched = allTickets.filter(tic=>!resolved.includes(tic))

  return (
    <div className='max-w-7xl mx-auto px-5 mt-10 grid lg:grid-cols-4 gap-5'>
      <div className="col-span-full lg:col-span-3">
        <h2 className='text-2xl font-semibold'>Customer Tickets</h2>
        <div className="mt-5 grid md:grid-cols-2 gap-3">
          {
            matched.map(ticket=><Ticket key={ticket.id} ticket={ticket} inProgress={inProgress} setInProgress={setInProgress} />)
          }
        </div>
      </div>
      <div className="col-span-full lg:col-span-1">
        <h2 className='text-2xl font-semibold'>Task Status</h2>
        <div className="flex flex-col gap-4 mt-5">
          {
            inProgress.length===0?<p>Select a ticket to add to Task Status</p>:
            inProgress.map(progress=><InProgress key={progress.id} progress={progress} resolved={resolved} setResolved={setResolved} setInProgress={setInProgress} inProgress={inProgress} />)
          }
        </div>
        <h2 className='text-2xl font-semibold mt-10'>Resolved Task</h2>
        <div className="flex flex-col gap-4 mt-5">
          {
            resolved.length===0?<p>No resolved tasks yet.</p>:
            resolved.map(res=><Resolved key={res.id} res={res} />)
          }
        </div>
      </div>
    </div>
  );
};

export default Main;