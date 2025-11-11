import Container from "../Navbar/container";

const CountBox = ({data}) => {
    // console.log(data)
    const pendingData = data.filter((element) => element.status == "Pending")
    const submittedData = data.filter((element) => element.status == "Submitted")
    const reviewedData = data.filter((element) => element.status == "Reviewed")
    // console.log({pendingData,submittedData,reviewedData})
    return (
        <div className='py-[30px]'>
            <Container>
                <div className='grid md:grid-cols-3 grid-cols-1 gap-[20px] mx-2'>
                    <div className='bg-sky-400 h-[200px] flex justify-center items-center flex-col rounded-2xl'>
                        <h1 className='text-white text-2xl font-bold'>Pending</h1>
                        <p className='font-semibold text-xl text-white'>{pendingData.length}</p>
                    </div>
                    <div className='bg-violet-600 h-[200px]  flex justify-center items-center flex-col rounded-2xl'>
                        <h1 className='text-white text-2xl font-bold'>Submitted</h1>
                        <p className='font-semibold text-xl text-white'>{submittedData.length}</p>
                    </div>
                    <div className='bg-fuchsia-500 h-[200px]  flex justify-center items-center flex-col rounded-2xl'>
                        <h1 className='text-white text-2xl font-bold'>Reviewed</h1>
                        <p className='font-semibold text-xl text-white'>{reviewedData.length}</p>
                    </div>
                </div>
            </Container>

        </div>
    );
};

export default CountBox;