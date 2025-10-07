import bannerImg from "../../assets/vector1.png";

const Banner = ({inProgress,resolved}) => {
  return (
    <div className="max-w-7xl mx-auto mt-10 px-5 grid sm:grid-cols-2 gap-5">
      <div className="h-60 relative rounded-2xl bg-linear-to-br from-[#632EE3] to-[#9F62F2]">
        <img className="absolute left-0 bottom-0" src={bannerImg} alt="" />
        <img
          className="scale-x-[-1] absolute right-0 bottom-0"
          src={bannerImg}
          alt=""
        />
        <div className="h-full flex flex-col gap-4 justify-center items-center text-white">
          <h2 className="text-2xl font-medium">In-Progress</h2>
          <span className="text-6xl font-semibold">{inProgress.length}</span>
        </div>
      </div>
      <div className="h-60 relative rounded-2xl bg-linear-to-br from-[#54CF68] to-[#00827A]">
        <img className="absolute left-0 bottom-0" src={bannerImg} alt="" />
        <img
          className="scale-x-[-1] absolute right-0 bottom-0"
          src={bannerImg}
          alt=""
        />
        <div className="h-full flex flex-col gap-4 justify-center items-center text-white">
          <h2 className="text-2xl font-medium">Resolved</h2>
          <span className="text-6xl font-semibold">{resolved.length}</span>
        </div>
      </div>
    </div>
  );
};

export default Banner;
