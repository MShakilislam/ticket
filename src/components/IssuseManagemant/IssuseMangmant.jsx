
import { use, useState } from 'react';
import ToggoleBtn from '../ToggoleBtn/ToggoleBtn';
import CountBox from '../CountBox/CountBox';
import Container from '../Navbar/container';
import Card from '../Card/Card';

const IssuseMangmant = ({ fetchPromis }) => {
    const fetchData = use(fetchPromis)
    const [data, setData] = useState(fetchData)
    // console.log(data)
    const [toggoleStatus, setToggoleStatus] = useState("All")
    // console.log(toggoleStatus)

    const filterData = toggoleStatus =="All" ? data : data.filter((element) => element.status == toggoleStatus);
    console.log( filterData)

    return (

        <div>
            <CountBox data={data}/>
            <ToggoleBtn toggoleStatus={toggoleStatus} setToggoleStatus={setToggoleStatus} />
            <Container>
                {filterData.length == 0 ? (<h2 className='font-bold text-xl text-center mb-6 text-fuchsia-700'>No Data</h2>) : <div className='grid md:grid-cols-3 grid-cols-1 gap-4 my-[30px] sm:mx-2'>
                    {filterData.map((issuse,ind) => { 
                        return <Card key={ind} data={data} setData={setData} issuse={issuse}/>
                    })}
                </div>}
            </Container>
        </div>

    );
};

export default IssuseMangmant;