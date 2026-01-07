import React from 'react';

// Define a type for the chart list items
interface ChartListItem {
  id: number;
  image: string;
  name: string;
  chart: string;
  time: string;
  status: number;
}

const chartLists: ChartListItem[] = [
  {
    id: 1,
    image: "./flower.jpg",
    name: "Martinspet",
    chart: "Can you update the invoice? ",
    time: "4:22 AM",
    status: 2
  },
  {
    id: 2,
    image: "./flower.jpg",
    name: "Kachiss",
    chart: "I am having network issues... ",
    time: "5:00 AM",
    status: 1
  },
  {
    id: 3,
    image: "./flower.jpg",
    name: "Martinspet",
    chart: "It has been sent.",
    time: "4:22 AM",
    status: 0
  },
  {
    id: 4,
    image: "./flower.jpg",
    name: "John123",
    chart: "Can you update the invoice?",
    time: "4:22 AM",
    status: 2
  },
  {
    id: 5,
    image: "./flower.jpg",
    name: "Maekerel",
    chart: "Can you update the invoice?",
    time: "4:22 AM",
    status: 2
  },
  {
    id: 6,
    image: "./flower.jpg",
    name: "Tiana",
    chart: "I did not see it, I sent it...",
    time: "4:22 AM",
    status: 0
  },
  {
    id: 7,
    image: "./flower.jpg",
    name: "Chart 1",
    chart: "Description 1",
    time: "4:22 AM",
    status: 0
  },
  {
    id: 8,
    image: "./flower.jpg",
    name: "Chart Martinspet",
    chart: "Can you update the invoice?",
    time: "4:22 AM",
    status: 0
  },
];

const Chart: React.FC = () => {
  return (
    <div>
      {chartLists.map((chartList) => (
        <div key={chartList.id} className="flex gap-4 py-5 justify-between items-center">
          <div className="flex items-center gap-4">
            
          <div className='w-12 h-12 relative overflow-hidden rounded-full'>
              <img 
                src={chartList.image} 
                alt={chartList.name} 
                className="object-cover w-full h-full"
              />
              </div>
            <div className="flex-grow">
              <p className="text-sm font-semibold text-[#00353E]">{chartList.name}</p>
              <p className="text-sm  text-[#00353E]">{chartList.chart}</p>
            </div>
          </div>
          <div className="flex flex-col">
          <div 
            className={`text-sm font-medium ${chartList.status > 0 ? 'text-[#0197B2]' : 'text-black'} flex items-end justify-end`}
          >
            {chartList.time}
          </div>
          {chartList.status > 0 && (
            <div 
              className="bg-[#0197B2] text-white  rounded-full text-center"
            >
              {chartList.status}
            </div>
          )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Chart;