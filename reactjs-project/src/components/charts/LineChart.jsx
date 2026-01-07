import ReactApexChart from 'react-apexcharts';

const LineChart = () => {
  const chartData = {
    series: [
      {
        name: 'Revenue',
        data: [
          5000, 4000, 3000, 7000, 8000, 6000, 5000, 10000, 12000, 11000, 9000,
          14000,
        ],
      },
      {
        name: 'Cost',
        data: [
          2000, 3000, 8500, 4000, 5000, 3000, 7000, 8000, 9000, 7500, 10500,
          9500,
        ],
      },
    ],
    options: {
      chart: {
        type: 'line',
        height: 350,
        toolbar: {
          show: false,
        },
      },
      stroke: {
        curve: 'smooth',
        width: 2,
      },
      title: {
        text: 'Monthly Revenue and Cost',
        align: 'left',
      },
      colors: ['#FF5733', '#33B5FF'],
      legend: {
        show: false,
      },
      grid: {
        xaxis: {
          lines: {
            show: true,
          },
        },
      },
      xaxis: {
        categories: [
          'Jan',
          'Feb',
          'Mar',
          'Apr',
          'May',
          'Jun',
          'Jul',
          'Aug',
          'Sep',
          'Oct',
          'Nov',
          'Dec',
        ],
      },
      yaxis: {
        // title: {
        //   text: 'Amount ($)',
        // },
      },
    },
  };

  return (
    <>
      <ReactApexChart
        options={chartData.options}
        series={chartData.series}
        type='line'
        height={350}
      />
    </>
  );
};

export default LineChart;
