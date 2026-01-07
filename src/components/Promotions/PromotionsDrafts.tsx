const PromotionsDrafts = ()=>{
    return (
        <>
        <div className="px-4 py-4">
            <div className="">
                <h1 className="text-[#00353E] font-bold text-base pb-4">Drafts</h1>
            </div>
            <div className=" flex justify-between">
                <div className=" text-[#00353E] font-light text-sm">
                    <p className="">Expires in 22 days</p>
                    <p className="">Draft:Discount available</p>
                    <p className="">Last updated on 21 July 2024</p>
                </div>
                <div className="">
<button className="bg-[#EEEEEE] border flex justify-center items-center gap-px  py-4 px-4 rounded-lg">
    <span className="bg-[#00353E] rounded-full w-0.5 h-0.5"></span>
    <span className="bg-[#00353E] rounded-full w-0.5 h-0.5"></span>
    <span className="bg-[#00353E] rounded-full w-0.5 h-0.5"></span>

</button>
                </div>

            </div>
            

        </div>
        </>
    )
}
export default PromotionsDrafts;
