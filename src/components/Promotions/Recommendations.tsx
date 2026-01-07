import Image from "next/image";
const Recommendations = ()=>{
    return (
        <>
        <div className="py-4 px-4">
            <div className="">
            <h1 className="text-[#00353E] font-bold text-base pb-4">Recommendations</h1>
            </div>
            
 <div className="flex justify-center items-center flex-col">
 <Image src="./check-circle.svg" alt="circular" width={30} height={30} />
    <h1 className="font-bold text-sm py-4" >Completed</h1>

    <p className="text-[#00353E] font-light text-base">Nice work! Check back soon for new</p>
    <p className="text-center text-[#00353E] font-light text-base">Personalised recommendations.</p>
 </div>
        </div>
        </>
    )
}
export default Recommendations;
