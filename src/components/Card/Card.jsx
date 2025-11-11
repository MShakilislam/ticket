
const Card = ({ issuse, data, setData }) => {
    // console.log(issuse.ticketId)

    const hendelClickd = () => {
        console.log("handel a clickd kora hoyece")
        const carentData = data.find((elem)=> elem.ticketId == issuse.ticketId);
        const updateData = { ...carentData}

        if(updateData.status === "Pending"){
            updateData.status = "Submitted";
        }else if(updateData.status === "Submitted"){
            updateData.status = "Reviewed";
        }
        const resData = data.filter((elem)=> elem.ticketId != issuse.ticketId)

        console.log(carentData,resData);
        setData([updateData, ...resData])
    }

    return (
        <div className='shadow-md rounded-md cursor-pointer bg-slate-100 p-[20px]' onClick={hendelClickd}>
            <div>
                <img src={issuse.userImg} title={issuse.requestedBy} alt={issuse.requestedBy} className='w-[50px] h-[50px] rounded-full' />
                <h2 className='font-semibold text-[20px]'>{issuse.requestedBy}</h2>
                <div className='flex justify-between '>
                    <h3 className='font-bold text-[26px]'>{issuse.subject}</h3>
                    <div>
                        <span className={`font-semibold mr-1 rounded-md py-1 px-2 ${issuse.priority == "High" ? "bg-red-200 text-red-500" : issuse.priority == "Medium" ? "bg-yellow-200 text-yellow-600" : issuse.priority == "Low" ? "bg-green-200 text-green-600" : ""}`}>{issuse.priority}</span>
                        <span className={`font-semibold  rounded-md py-1 px-2 ${issuse.status == "Pending" ? "bg-red-200 text-red-500" : issuse.status == "Reviewed" ? "bg-yellow-200 text-yellow-600" : issuse.status == "Submitted" ? "bg-green-200 text-green-600" : ""}`}>{issuse.status}</span>
                    </div>
                </div>
                <p className='text-[17px]'>{issuse.description}</p>
            </div>
        </div>
    );
};

export default Card;