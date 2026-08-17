import { useState } from 'react';
import { Play } from 'lucide-react';
import Reveal from '../components/Reveal';
import usePageTitle from '../hooks/usePageTitle';

const mockApiData = {
  auth: {
    method: 'POST',
    url: 'https://api.binish.dev/v1/auth/login',
    status: '200 OK',
    time: '18ms',
    response: {
      success: true,
      message: 'Authentication successful',
      user: { id: 'usr_99812', name: 'Binish Fatima', role: 'FULL_STACK_DEV' },
      token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJ1c3JfOTk4MTIiLCJyb2xlIjoiRlVMTF9TVEFDS19ERVYifQ...',
      permissions: ['READ_ALL', 'WRITE_API', 'ADMIN_ACCESS'],
    },
  },
  products: {
    method: 'GET',
    url: 'https://api.binish.dev/v1/easymart/products',
    status: '200 OK',
    time: '32ms',
    response: {
      totalProducts: 142,
      items: [
        { id: 'prd_01', name: 'EasyMart Multi-Vendor Product', price: 99, stock: 45, status: 'APPROVED' },
        { id: 'prd_02', name: 'Natra Silk Luxury Garment', price: 149, stock: 12, status: 'APPROVED' },
      ],
    },
  },
  socket: {
    method: 'WS',
    url: 'wss://api.binish.dev/socket.io/?EIO=4&transport=websocket',
    status: '101 Switching Protocols',
    time: '5ms',
    response: {
      event: 'ACADEMIC_NOTIFICATION',
      payload: {
        type: 'ASSIGNMENT_GRADED',
        student: 'Binish Fatima',
        grade: 'A+',
        timestamp: new Date().toISOString(),
      },
    },
  },
};

const ApiPlayground = () => {
  usePageTitle('API Playground');
  const [selectedEndpoint, setSelectedEndpoint] = useState('auth');
  const [apiLoading, setApiLoading] = useState(false);

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-sky-600 mb-2">Live Interactive Tool</h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-navy-900">Interactive REST API Playground</h3>
          <p className="text-navy-900/50 text-sm mt-2">
            Test Binish Fatima's simulated backend endpoints directly in your browser.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="p-6 rounded-2xl light-card border border-navy-900/10 space-y-4 max-w-4xl mx-auto">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-navy-900/10">
            <button
              onClick={() => setSelectedEndpoint('auth')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center gap-2 shrink-0 ${
                selectedEndpoint === 'auth' ? 'bg-indigo-500/20 text-indigo-600 border border-indigo-500/40' : 'text-navy-900/50'
              }`}
            >
              <span className="px-1.5 py-0.5 rounded bg-indigo-500 text-white font-bold text-[10px]">POST</span>
              /auth/login
            </button>

            <button
              onClick={() => setSelectedEndpoint('products')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center gap-2 shrink-0 ${
                selectedEndpoint === 'products' ? 'bg-emerald-500/20 text-emerald-600 border border-emerald-500/40' : 'text-navy-900/50'
              }`}
            >
              <span className="px-1.5 py-0.5 rounded bg-emerald-500 text-white font-bold text-[10px]">GET</span>
              /easymart/products
            </button>

            <button
              onClick={() => setSelectedEndpoint('socket')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center gap-2 shrink-0 ${
                selectedEndpoint === 'socket' ? 'bg-amber-500/20 text-amber-600 border border-amber-500/40' : 'text-navy-900/50'
              }`}
            >
              <span className="px-1.5 py-0.5 rounded bg-amber-500 text-white font-bold text-[10px]">WS</span>
              socket.io /events
            </button>
          </div>

          <div className="flex items-center gap-2 bg-white p-2.5 rounded-xl border border-navy-900/10 font-mono text-xs">
            <span className="text-sky-600 font-bold">{mockApiData[selectedEndpoint].method}</span>
            <span className="text-navy-900/70 truncate flex-1">{mockApiData[selectedEndpoint].url}</span>
            <button
              onClick={() => {
                setApiLoading(true);
                setTimeout(() => setApiLoading(false), 300);
              }}
              className="px-3 py-1.5 rounded-lg bg-sky-500 text-white font-bold flex items-center gap-1 hover:bg-sky-400 transition-colors shrink-0"
            >
              <Play size={12} /> Send Request
            </button>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-navy-900/50">Response Body (JSON)</span>
              <div className="flex items-center gap-3">
                <span className="text-emerald-600 font-bold">{mockApiData[selectedEndpoint].status}</span>
                <span className="text-navy-900/40">{mockApiData[selectedEndpoint].time}</span>
              </div>
            </div>

            <pre className="p-4 rounded-xl bg-white border border-navy-900/10 text-xs font-mono text-emerald-700 overflow-x-auto max-h-60 leading-relaxed">
              {apiLoading ? 'Executing request...' : JSON.stringify(mockApiData[selectedEndpoint].response, null, 2)}
            </pre>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ApiPlayground;
