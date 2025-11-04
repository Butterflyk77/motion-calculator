import { useState } from 'react';
import { Calculator } from 'lucide-react';

function App() {
  const [stroke, setStroke] = useState('726.566');
  const [accelTime, setAccelTime] = useState('0.3');
  const [speedPercent, setSpeedPercent] = useState('15');
  const [maxSpeed, setMaxSpeed] = useState('329.5');
  const [totalTime, setTotalTime] = useState('15');
  const [calcMode, setCalcMode] = useState('fromTime');

  const calculate = () => {
    const s = parseFloat(stroke);
    const ta = parseFloat(accelTime);
    const percent = parseFloat(speedPercent) / 100;

    if (calcMode === 'fromTime') {
      const t = parseFloat(totalTime);
      const accelDecelTime = ta * 2;
      const constTime = t - accelDecelTime;
      
      if (constTime < 0) {
        alert('運動時間太短，無法完成加減速！');
        return null;
      }

      const v = s / (ta + constTime);
      const vMax = v / percent;
      const accel = v / ta;
      const maxAccel = vMax / ta;

      return {
        v: v,
        vMax: vMax,
        accel: accel,
        maxAccel: maxAccel,
        accelDecelTime: accelDecelTime,
        constTime: constTime,
        accelDecelDisp: ta * v,
        constDisp: constTime * v
      };
    } else {
      const vMax = parseFloat(maxSpeed);
      const v = vMax * percent;
      const accel = v / ta;
      const maxAccel = vMax / ta;
      
      const accelDecelDisp = ta * v;
      const constDisp = s - accelDecelDisp;
      
      if (constDisp < 0) {
        alert('速度太高，加減速階段就會超過行程！');
        return null;
      }
      
      const constTime = constDisp / v;
      const totalT = ta * 2 + constTime;

      return {
        v: v,
        vMax: vMax,
        accel: accel,
        maxAccel: maxAccel,
        accelDecelTime: ta * 2,
        constTime: constTime,
        accelDecelDisp: accelDecelDisp,
        constDisp: constDisp,
        totalTime: totalT
      };
    }
  };

  const result = calculate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center gap-3 mb-6">
            <Calculator className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">伺服軸運動參數計算器</h1>
          </div>

          <div className="mb-6 p-4 bg-indigo-50 rounded-lg">
            <label className="block text-sm font-semibold text-gray-700 mb-2">計算模式</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  value="fromTime"
                  checked={calcMode === 'fromTime'}
                  onChange={(e) => setCalcMode(e.target.value)}
                  className="w-4 h-4"
                />
                <span className="text-gray-700">已知運動時間 → 求最高速</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  value="fromSpeed"
                  checked={calcMode === 'fromSpeed'}
                  onChange={(e) => setCalcMode(e.target.value)}
                  className="w-4 h-4"
                />
                <span className="text-gray-700">已知最高速 → 求運動時間</span>
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">行程 (mm)</label>
              <input
                type="number"
                value={stroke}
                onChange={(e) => setStroke(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                step="0.001"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">加速時間 (s)</label>
              <input
                type="number"
                value={accelTime}
                onChange={(e) => setAccelTime(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                step="0.001"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">速度百分比 (%)</label>
              <input
                type="number"
                value={speedPercent}
                onChange={(e) => setSpeedPercent(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                step="0.1"
              />
            </div>

            {calcMode === 'fromTime' ? (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">運動總時間 (s)</label>
                <input
                  type="number"
                  value={totalTime}
                  onChange={(e) => setTotalTime(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  step="0.001"
                />
              </div>
            ) : (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">最高速 (mm/s)</label>
                <input
                  type="number"
                  value={maxSpeed}
                  onChange={(e) => setMaxSpeed(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  step="0.001"
                />
              </div>
            )}
          </div>

          {result && (
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">計算結果</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg shadow">
                  <div className="text-sm text-gray-600">實際運行速度 (V值)</div>
                  <div className="text-2xl font-bold text-indigo-600">{result.v.toFixed(4)} mm/s</div>
                </div>

                <div className="bg-white p-4 rounded-lg shadow">
                  <div className="text-sm text-gray-600">最高速度 (100%)</div>
                  <div className="text-2xl font-bold text-indigo-600">{result.vMax.toFixed(4)} mm/s</div>
                </div>

                <div className="bg-white p-4 rounded-lg shadow">
                  <div className="text-sm text-gray-600">實際加速度</div>
                  <div className="text-2xl font-bold text-green-600">{result.accel.toFixed(4)} mm/s²</div>
                  <div className="text-sm text-gray-500">{(result.accel/1000).toFixed(6)} m/s²</div>
                </div>

                <div className="bg-white p-4 rounded-lg shadow">
                  <div className="text-sm text-gray-600">最大加速度</div>
                  <div className="text-2xl font-bold text-green-600">{result.maxAccel.toFixed(4)} mm/s²</div>
                  <div className="text-sm text-gray-500">{(result.maxAccel/1000).toFixed(6)} m/s²</div>
                </div>

                {calcMode === 'fromSpeed' && (
                  <div className="bg-white p-4 rounded-lg shadow">
                    <div className="text-sm text-gray-600">運動總時間</div>
                    <div className="text-2xl font-bold text-purple-600">{result.totalTime.toFixed(4)} s</div>
                  </div>
                )}

                <div className="bg-white p-4 rounded-lg shadow">
                  <div className="text-sm text-gray-600">加減速總時間</div>
                  <div className="text-xl font-bold text-gray-700">{result.accelDecelTime.toFixed(4)} s</div>
                </div>

                <div className="bg-white p-4 rounded-lg shadow">
                  <div className="text-sm text-gray-600">等速時間</div>
                  <div className="text-xl font-bold text-gray-700">{result.constTime.toFixed(4)} s</div>
                </div>

                <div className="bg-white p-4 rounded-lg shadow">
                  <div className="text-sm text-gray-600">加減速位移</div>
                  <div className="text-xl font-bold text-gray-700">{result.accelDecelDisp.toFixed(4)} mm</div>
                </div>

                <div className="bg-white p-4 rounded-lg shadow">
                  <div className="text-sm text-gray-600">等速位移</div>
                  <div className="text-xl font-bold text-gray-700">{result.constDisp.toFixed(4)} mm</div>
                </div>
              </div>

              <div className="mt-4 p-4 bg-blue-100 rounded-lg">
                <div className="text-sm font-semibold text-blue-800">驗證</div>
                <div className="text-sm text-blue-700">
                  總位移 = {result.accelDecelDisp.toFixed(4)} + {result.constDisp.toFixed(4)} = {(result.accelDecelDisp + result.constDisp).toFixed(4)} mm
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;