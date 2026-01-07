import { TrendingUp } from "lucide-react";

interface Trader {
  name: string;
  coin: string;
  price: string;
  change: string;
}

interface CryptoData {
  title: string;
  traders: Trader[];
}

const cryptoData: CryptoData[] = [
  {
    title: "BTC",
    traders: [
      { name: "Kachi", coin: "BTC", price: "$54264.55", change: "2.20%" },
      { name: "Chen", coin: "BTC", price: "$54191.06", change: "2.20%" },
      { name: "Maria", coin: "BTC", price: "$54267.59", change: "2.20%" },
      { name: "John", coin: "BTC", price: "$54198.06", change: "2.20%" },
    ],
  },
  {
    title: "DOGE",
    traders: [
      { name: "Kachi", coin: "DOGE", price: "$0.082", change: "5.10%" },
      { name: "Chen", coin: "DOGE", price: "$0.081", change: "5.10%" },
      { name: "Maria", coin: "DOGE", price: "$0.083", change: "5.10%" },
      { name: "John", coin: "DOGE", price: "$0.082", change: "5.10%" },
    ],
  },
  {
    title: "ETH",
    traders: [
      { name: "Kachi", coin: "ETH", price: "$2345.67", change: "1.50%" },
      { name: "Chen", coin: "ETH", price: "$2340.12", change: "1.50%" },
      { name: "Maria", coin: "ETH", price: "$2348.90", change: "1.50%" },
      { name: "John", coin: "ETH", price: "$2342.34", change: "1.50%" },
    ],
  },
  {
    title: "ADA",
    traders: [
      { name: "Kachi", coin: "ADA", price: "$0.45", change: "3.80%" },
      { name: "Chen", coin: "ADA", price: "$0.44", change: "3.80%" },
      { name: "Maria", coin: "ADA", price: "$0.46", change: "3.80%" },
      { name: "John", coin: "ADA", price: "$0.45", change: "3.80%" },
    ],
  },
];

const MiniChart = () => (
  <svg width="60" height="30" viewBox="0 0 60 30" fill="none">
    <path
      d="M 0 20 Q 10 15 15 18 T 30 12 Q 40 8 45 10 T 60 8"
      stroke="#FFA500"
      strokeWidth="2"
      fill="none"
    />
  </svg>
);

const TraderRow = ({ trader }: { trader: Trader }) => {
  const getCoinIcon = (coin: string): string => {
    switch (coin) {
      case 'BTC': return '₿';
      case 'ETH': return 'Ξ';
      case 'DOGE': return '🐕';
      case 'ADA': return '₳';
      default: return '₿';
    }
  };

  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
      <div className="flex items-center gap-3 flex-1">
        <span className="font-medium text-gray-900 w-16">{trader.name}</span>

        <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center">
          <span className="text-white font-bold text-sm">{getCoinIcon(trader.coin)}</span>
        </div>

        <span className="text-gray-600 w-12">{trader.coin}</span>
      </div>

      <div className="flex items-center gap-6">
        <span className="text-gray-900 font-medium w-24 text-right">{trader.price}</span>

        <div className="w-16">
          <MiniChart />
        </div>

        <div className="flex items-center gap-1 w-16">
          <TrendingUp className="w-4 h-4 text-green-600" />
          <span className="text-green-600 font-medium">{trader.change}</span>
        </div>

        <button className="text-blue-600 font-semibold hover:text-blue-700 w-12">
          Buy
        </button>
      </div>
    </div>
  );
};

const CryptoCard = ({ data }: { data: CryptoData }) => (
  <div className="border-2 border-gray-300 rounded-2xl p-6 mb-6 bg-white">
    <h2 className="text-2xl font-bold text-gray-900 mb-4">{data.title}</h2>
    <div>
      {data.traders.map((trader: Trader, index: number) => (
        <TraderRow key={index} trader={trader} />
      ))}
    </div>
  </div>
);

export default function CryptoTrading() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        {cryptoData.map((crypto, index) => (
          <CryptoCard key={index} data={crypto} />
        ))}
      </div>
    </div>
  );
}