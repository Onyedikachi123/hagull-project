"use client";
import React from "react";
import Image from "next/image";

const RelevantDocuments = () => {
  return (
    <>
      <div className=" px-6 w-3/4">
        <h1 className="text-[#00353E] font-bold text-3xl pb-3">Documents</h1>
        <p className="text-[#515151] text-base italic pb-3">
          Upload relevant documents
        </p>
        <div className="border bg-[#E5E5E5] grid justify-center items-center pt-12 pb-20  rounded-lg">
          <div className="flex justify-center items-center">
            <Image
              src="../draganddrop.svg"
              alt=""
              width={79}
              height={60}
              className=""
            />
          </div>
          <h3 className="text-[#1C1C1C] pt-3 pb-2 text-center text-base">
            Drag and drop files or{" "}
            <span className="text-[#00B1FD]">Browse</span>{" "}
          </h3>
          <p className="text-[#515151] text-center text-sm font-light">
            Support formats, JPEG,PNG,PDF,WORD
          </p>
        </div>
        <div className="grid gap-6">
          <p className="pt-6 text-base text-[#515151]">Uploading - 2/3 files</p>
         

          <div className="border flex justify-between items-center px-4 py-2 rounded-lg">
            <div className="flex justify-center items-center gap-3">
            <div className=""><Image src="../pdffile.svg" alt="" width={36} height={35} /></div>
              <div className="flex flex-col">
                <h3 className="text-base">Paid identify verification</h3>
                <div className="flex gap-2">
                  <p className="text-[#C9C9C9] text-sm">60KB of 120KB</p>
                  <Image src="../loading.svg" alt="" width={14} height={14} />
                  <span className="text-sm">Completed</span>
                </div>
              </div>
            </div>
            <div className="">
            <Image src="../crossbg.svg" alt="" width={26} height={26} />
            </div>
          </div>

          <div className="border flex justify-between items-center px-4 py-2 rounded-lg">
            <div className="flex justify-center items-center gap-3">
            <div className=""><Image src="../pdffile.svg" alt="" width={36} height={35} /></div>
              <div className="flex flex-col">
                <h3 className="text-base">KYC Cert</h3>
                <div className="flex gap-2">
                  <p className="text-[#C9C9C9] text-sm">120KB of 120KB</p>
                  <Image
                    src="../check-circle.svg"
                    alt=""
                    width={14}
                    height={14}
                  />
                  <span className="text-sm">Completed</span>
                </div>
              </div>
            </div>
            <div className="">
              <Image src="../trash-01.svg" alt="" width={26} height={26} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RelevantDocuments;
