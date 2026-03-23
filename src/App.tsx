import React, { useState } from 'react';
import { Search, MapPin, Navigation, ArrowLeft, Edit2, ArrowUpDown, Plus, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type AppState = 'HOME' | 'SEARCHING' | 'CONFIRMING';

interface RideOption {
  id: string;
  name: string;
  price: number;
  image: string;
}

const rideOptions: RideOption[] = [
  {
    id: 'comum',
    name: 'Comum',
    price: 13.49,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'moto',
    name: 'Moto táxi',
    price: 10.00,
    image: 'https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=200'
  }
];

const mockAddresses = [
  { id: '1', main: 'Rua José Bernardes da Silva', sub: 'Jardim Vila Real, Cajuru - SP, Brasil' },
  { id: '2', main: 'Rua Sete de Setembro', sub: 'Jardim Santo Antonio, Cajuru - SP, Brasil' },
  { id: '3', main: 'Rua Doutor Mata', sub: 'Maria das Graças, Cajuru - SP, Brasil' },
  { id: '4', main: 'Rua Capitão José Ferreira Diniz', sub: 'Jardim Santa Maria Goretti, Cajuru - SP, Brasil' },
  { id: '5', main: 'Rua Orlando Viêira Figueiredo', sub: 'Vila Rica, Cajuru - SP, Brasil' },
];

export default function App() {
  const [state, setState] = useState<AppState>('HOME');
  const [searchQuery, setSearchQuery] = useState('');
  const [origin, setOrigin] = useState('R. Barão de Cotegipe, 341 - Cruze');
  const [destination, setDestination] = useState('');
  const [selectedRide, setSelectedRide] = useState<string>('comum');

  const handleSearchFocus = () => {
    setState('SEARCHING');
  };

  const handleAddressSelect = (address: typeof mockAddresses[0]) => {
    setDestination(address.main);
    setState('CONFIRMING');
  };

  const handleBack = () => {
    if (state === 'SEARCHING') setState('HOME');
    if (state === 'CONFIRMING') setState('SEARCHING');
  };

  return (
    <div className="relative h-screen w-full bg-zinc-100 overflow-hidden">
      {/* Map Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[#e5e3df] overflow-hidden">
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
              backgroundSize: '40px 40px'
            }}
          />
          
          {/* Mock Streets */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/4 left-0 w-full h-2 bg-white/50 -rotate-12" />
            <div className="absolute top-1/2 left-0 w-full h-2 bg-white/50 rotate-6" />
            <div className="absolute top-0 left-1/3 w-2 h-full bg-white/50 rotate-12" />
            <div className="absolute top-0 left-2/3 w-2 h-full bg-white/50 -rotate-6" />
          </div>

          {/* Mock Cars */}
          {state !== 'CONFIRMING' && (
            <>
              <motion.div 
                initial={{ x: 100, y: 300 }}
                animate={{ x: 120, y: 320 }}
                transition={{ repeat: Infinity, duration: 5, repeatType: 'reverse' }}
                className="absolute z-10"
              >
                <div className="w-8 h-12 bg-white rounded-sm shadow-md flex items-center justify-center rotate-45">
                  <div className="w-6 h-8 bg-zinc-800 rounded-sm" />
                </div>
              </motion.div>
              <motion.div 
                initial={{ x: 250, y: 450 }}
                animate={{ x: 270, y: 470 }}
                transition={{ repeat: Infinity, duration: 4, repeatType: 'reverse' }}
                className="absolute z-10"
              >
                <div className="w-8 h-12 bg-white rounded-sm shadow-md flex items-center justify-center -rotate-12">
                  <div className="w-6 h-8 bg-zinc-800 rounded-sm" />
                </div>
              </motion.div>
            </>
          )}

          {/* Route and Markers */}
          {state === 'CONFIRMING' && (
            <div className="absolute inset-0">
              {/* Origin Marker */}
              <div className="absolute top-[60%] left-[65%] -translate-x-1/2 -translate-y-1/2 z-10">
                <div className="relative">
                  <div className="bg-[#00E676] p-2 rounded-full shadow-lg border-2 border-white">
                    <Navigation className="w-5 h-5 text-white fill-current" />
                  </div>
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#00E676] rotate-45" />
                </div>
              </div>

              {/* Destination Marker */}
              <div className="absolute top-[25%] left-[35%] -translate-x-1/2 -translate-y-1/2 z-10">
                <div className="relative">
                  <div className="bg-zinc-900 p-2 rounded-full shadow-lg border-2 border-white">
                    <MapPin className="w-5 h-5 text-white fill-current" />
                  </div>
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-zinc-900 rotate-45" />
                </div>
              </div>

              {/* Route Line */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  d="M 230 450 L 210 410 L 180 410 L 180 340 L 140 340 L 140 260 L 125 185"
                  stroke="black"
                  strokeWidth="3"
                  fill="none"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  className="opacity-80"
                />
              </svg>
            </div>
          )}

          <div className="absolute bottom-4 left-4 opacity-50 font-bold text-zinc-600">
            Google
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="fixed top-0 left-0 right-0 p-4 flex items-center justify-between z-50 pointer-events-none">
        <div className="pointer-events-auto">
          <button className="p-2 bg-white/80 backdrop-blur-sm rounded-lg shadow-sm">
            <Menu className="w-6 h-6 text-[#00E676]" />
          </button>
        </div>

        <div className="flex flex-col items-center pointer-events-auto">
          <div className="bg-[#00E676] px-3 py-1 rounded-full shadow-md mb-1">
            <span className="text-white font-black text-xs tracking-tighter">POP</span>
            <span className="text-white font-bold text-[10px] block -mt-1">MOVE</span>
          </div>
          <div className="bg-white/80 backdrop-blur-sm px-4 py-1 rounded-full shadow-sm">
            <span className="text-zinc-900 font-bold text-lg">R$ 0,00</span>
          </div>
        </div>

        <div className="pointer-events-auto">
          {state !== 'HOME' ? (
            <button 
              onClick={() => setState('HOME')}
              className="p-2 bg-white/80 backdrop-blur-sm rounded-lg shadow-sm"
            >
              <X className="w-6 h-6 text-[#00E676]" />
            </button>
          ) : (
            <div className="w-10" />
          )}
        </div>
      </div>

      {/* Bottom Sheet */}
      <AnimatePresence mode="wait">
        {state === 'HOME' && (
          <motion.div
            key="home"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[32px] shadow-2xl p-6 pb-12 z-40"
          >
            <div className="w-12 h-1.5 bg-zinc-200 rounded-full mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-2">
              Olá, <span className="text-[#00E676]">Test!</span>
            </h2>
            <p className="text-zinc-500 font-medium mb-6">Para onde você quer ir?</p>
            
            <div 
              onClick={handleSearchFocus}
              className="bg-zinc-50 border border-zinc-100 rounded-2xl p-4 flex items-center gap-4 cursor-pointer hover:bg-zinc-100 transition-colors"
            >
              <Search className="w-6 h-6 text-zinc-400" />
              <span className="text-zinc-400 font-medium text-lg">Digitar destino</span>
            </div>
          </motion.div>
        )}

        {state === 'SEARCHING' && (
          <motion.div
            key="searching"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="fixed inset-0 bg-white z-50 flex flex-col"
          >
            <div className="p-6 pt-12 border-bottom border-zinc-100">
              <h2 className="text-2xl font-bold mb-6">Para onde você quer ir?</h2>
              
              <div className="flex items-center gap-4 mb-6">
                <button 
                  onClick={handleBack}
                  className="p-3 bg-[#00E676] rounded-full text-white"
                >
                  <ArrowLeft className="w-6 h-6" />
                </button>
                <div className="flex-1 bg-zinc-50 rounded-2xl p-4 flex items-center gap-4 border border-zinc-100">
                  <input
                    autoFocus
                    type="text"
                    placeholder="rua"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-transparent border-none outline-none w-full text-lg font-medium"
                  />
                  <div className="bg-[#00E676] p-1 rounded-full">
                    <MapPin className="w-4 h-4 text-white fill-current" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6">
              {mockAddresses.map((addr) => (
                <div 
                  key={addr.id}
                  onClick={() => handleAddressSelect(addr)}
                  className="flex items-center gap-4 py-4 border-b border-zinc-50 cursor-pointer hover:bg-zinc-50 transition-colors"
                >
                  <div className="bg-[#00E676] p-2 rounded-full">
                    <MapPin className="w-5 h-5 text-white fill-current" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-zinc-800">{addr.main}</p>
                    <p className="text-sm text-zinc-500">{addr.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {state === 'CONFIRMING' && (
          <motion.div
            key="confirming"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[32px] shadow-2xl p-6 pb-12 z-40 max-h-[80vh] overflow-y-auto"
          >
            <div className="w-12 h-1.5 bg-zinc-200 rounded-full mx-auto mb-6" />
            
            {/* Trip Details */}
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="bg-[#00E676] p-2 rounded-full mt-1">
                  <Navigation className="w-5 h-5 text-white fill-current" />
                </div>
                <div className="flex-1">
                  <p className="text-zinc-400 text-sm font-medium mb-1">Você está em:</p>
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-zinc-800">{origin}</p>
                    <Edit2 className="w-4 h-4 text-zinc-400" />
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-zinc-900 p-2 rounded-full mt-1">
                  <MapPin className="w-5 h-5 text-white fill-current" />
                </div>
                <div className="flex-1">
                  <p className="text-zinc-400 text-sm font-medium mb-1">Você vai para:</p>
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-zinc-800">{destination}</p>
                    <div className="flex items-center gap-4">
                      <Edit2 className="w-4 h-4 text-zinc-400" />
                      <ArrowUpDown className="w-5 h-5 text-zinc-800" />
                    </div>
                  </div>
                </div>
              </div>

              <button className="flex items-center gap-2 text-[#00E676] font-bold ml-12">
                <Plus className="w-5 h-5 bg-[#00E676] text-white rounded-full p-0.5" />
                Parada
              </button>
            </div>

            <div className="h-px bg-zinc-100 mb-6" />

            {/* Ride Selection */}
            <h3 className="text-zinc-800 font-bold text-center mb-6">Escolha a sua opção de veículo abaixo:</h3>
            
            <div className="space-y-4">
              {rideOptions.map((option) => (
                <div 
                  key={option.id}
                  onClick={() => setSelectedRide(option.id)}
                  className={`p-4 rounded-3xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                    selectedRide === option.id 
                    ? 'border-zinc-100 bg-zinc-50' 
                    : 'border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <img 
                      src={option.image} 
                      alt={option.name}
                      className="w-20 h-12 object-cover rounded-lg"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <p className="font-bold text-zinc-800 text-lg">{option.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="text-2xl font-black text-zinc-800">
                      <span className="text-sm font-bold mr-1">R$</span>
                      {option.price.toFixed(2).replace('.', ',')}
                    </p>
                    <ChevronRight className="w-6 h-6 text-zinc-400" />
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full bg-[#00E676] text-white font-bold py-4 rounded-2xl mt-8 shadow-lg shadow-[#00E676]/20">
              Confirmar {rideOptions.find(r => r.id === selectedRide)?.name}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Re-using icons from lucide-react
function Menu(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}

function X(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}
