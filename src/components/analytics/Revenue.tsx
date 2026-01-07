"use client"
import Image from 'next/image';
import React, { PureComponent } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
    {
        name: 'Jan',
        revenue: 106,
        cost: 50,
      },
      {
        name: 'Feb',
        revenue: 186,
        cost: 100,
      },
      {
        name: 'Mar',
        revenue: 176,
        cost: 70,
      },
      {
        name: 'Apr',
        revenue: 164,
        cost: 60,
      },
      {
        name: 'May',
        revenue: 106,
        cost: 100,
      },
      {
        name: 'Jun',
        revenue: 146,
        cost: 80,
      },
      {
        name: 'Jul',
        revenue: 106,
        cost: 120,
      },
      {
        name: 'Aug',
        revenue: 156,
        cost: 110,
      },
      {
        name: 'Sep',
        revenue: 106,
        cost: 130,
      },
      {
        name: 'Oct',
        revenue: 196,
        cost: 120,
      },
      {
        name: 'Nov',
        revenue: 176,
        cost: 150,
      },
      {
        name: 'Dec',
        revenue: 106,
        cost: 140,
      },
 
 

];


const  Revenue= ()=>{
    return(
        <div className="bg-white rounded-lg w-full h-full p-4">
            {/* Title */}
            <div className="flex  flex-col  pb-6">
                <h1 className="font-semibold text-lg mb-7">Flagged activities resloved</h1>
               <div className="flex gap-9">
                <div className="flex flex-col">
                  <h1>Total users</h1>
                  <p className="">432</p>

                </div>
                <div className="">
                  <h1 className="">Active users</h1>
                  <p className="">300</p>
                </div>
               </div>
               
                 
            </div>
{/* Chart */}

<ResponsiveContainer width="100%" height="60%">
        <LineChart
          width={500}
          height={300}
          data={data}
       
        >
          <CartesianGrid strokeDasharray="0 0" stroke="#ddd" />
          <XAxis dataKey="name" axisLine={false} tick={{fill:"#000000"}} tickLine={true} tickMargin={15}/>
          <YAxis axisLine={false} tick={{fill:"#000000"}} tickLine={false} tickMargin={20}/>
          <Tooltip />

          <Line type="monotone" dataKey="revenue" stroke="#00B1FD" strokeWidth={2}/>
          <Line type="monotone" dataKey="cost" stroke="#50B442" strokeWidth={2}/>
        </LineChart>
      </ResponsiveContainer>


</div>
    )


}

export default Revenue;