/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Package, Weight, Ruler, Calculator, Info } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  // Package to Units State
  const [packageCost, setPackageCost] = useState<string>('');
  const [piecesPerPackage, setPiecesPerPackage] = useState<string>('');
  const [packagesPurchased, setPackagesPurchased] = useState<string>('');

  // Kg to Meters State
  const [costPerKg, setCostPerKg] = useState<string>('');
  const [weightPurchased, setWeightPurchased] = useState<string>('');
  const [metersPerKg, setMetersPerKg] = useState<string>('');

  // Calculations for Package
  const packageResults = useMemo(() => {
    const cost = parseFloat(packageCost) || 0;
    const pieces = parseFloat(piecesPerPackage) || 0;
    const qty = parseFloat(packagesPurchased) || 0;

    const totalPieces = pieces * qty;
    const totalCost = cost * qty;
    const unitCost = pieces > 0 ? cost / pieces : 0;

    return {
      totalPieces,
      totalCost,
      unitCost: unitCost.toFixed(3),
    };
  }, [packageCost, piecesPerPackage, packagesPurchased]);

  // Calculations for Kg to Meters
  const kgResults = useMemo(() => {
    const cost = parseFloat(costPerKg) || 0;
    const weight = parseFloat(weightPurchased) || 0;
    const ratio = parseFloat(metersPerKg) || 0;

    const totalMeters = weight * ratio;
    const totalCost = cost * weight;
    const costPerMeter = ratio > 0 ? cost / ratio : 0;

    return {
      totalMeters: totalMeters.toFixed(3),
      totalCost,
      costPerMeter: costPerMeter.toFixed(3),
    };
  }, [costPerKg, weightPurchased, metersPerKg]);

  return (
    <div className="min-h-screen bg-neutral-50 p-4 md:p-8 font-sans text-neutral-900">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <header className="text-center space-y-2 mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold tracking-tight text-neutral-900"
          >
            Conversor de Custos e Medidas
          </motion.h1>
          <p className="text-neutral-500">Calcule rapidamente custos unitários e conversões de medidas.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Section 1: Package to Units */}
          <motion.section 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-3xl shadow-sm border border-neutral-200 overflow-hidden flex flex-col"
          >
            <div className="p-6 space-y-6 flex-grow">
              <div className="flex items-center gap-3 text-blue-600 mb-2">
                <Package size={24} />
                <h2 className="text-xl font-semibold">Pacote para Unidades</h2>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Custo por Pacote (R$)</label>
                  <input
                    type="number"
                    value={packageCost}
                    onChange={(e) => setPackageCost(e.target.value)}
                    placeholder="Ex: 50.00"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Peças por Pacote</label>
                  <input
                    type="number"
                    value={piecesPerPackage}
                    onChange={(e) => setPiecesPerPackage(e.target.value)}
                    placeholder="Ex: 12"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Pacotes Comprados</label>
                  <input
                    type="number"
                    value={packagesPurchased}
                    onChange={(e) => setPackagesPurchased(e.target.value)}
                    placeholder="Ex: 5"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Blue Result Frame */}
            <div className="bg-blue-600 p-8 text-white">
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-blue-400/30 pb-3">
                  <span className="text-blue-100 font-medium">Valor Unitário:</span>
                  <span className="text-2xl font-bold">R$ {packageResults.unitCost}</span>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div>
                    <p className="text-blue-200 text-xs uppercase tracking-wider font-semibold">Total de Peças</p>
                    <p className="text-lg font-medium">{packageResults.totalPieces}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-blue-200 text-xs uppercase tracking-wider font-semibold">Investimento Total</p>
                    <p className="text-lg font-medium">R$ {packageResults.totalCost.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Section 2: Kg to Meters */}
          <motion.section 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-3xl shadow-sm border border-neutral-200 overflow-hidden flex flex-col"
          >
            <div className="p-6 space-y-6 flex-grow">
              <div className="flex items-center gap-3 text-emerald-600 mb-2">
                <Weight size={24} />
                <h2 className="text-xl font-semibold">Kg para Metros</h2>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Custo por Kg (R$)</label>
                  <input
                    type="number"
                    value={costPerKg}
                    onChange={(e) => setCostPerKg(e.target.value)}
                    placeholder="Ex: 25.50"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Quilos Comprados (Kg)</label>
                  <input
                    type="number"
                    value={weightPurchased}
                    onChange={(e) => setWeightPurchased(e.target.value)}
                    placeholder="Ex: 10.5"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Metros por Kg (Rendimento)</label>
                  <input
                    type="number"
                    value={metersPerKg}
                    onChange={(e) => setMetersPerKg(e.target.value)}
                    placeholder="Ex: 4.2"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Green Result Frame */}
            <div className="bg-emerald-600 p-8 text-white">
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-emerald-400/30 pb-3">
                  <span className="text-emerald-100 font-medium">Quantidade Total:</span>
                  <span className="text-2xl font-bold">{kgResults.totalMeters} m</span>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div>
                    <p className="text-emerald-200 text-xs uppercase tracking-wider font-semibold">Valor por Metro</p>
                    <p className="text-lg font-medium">R$ {kgResults.costPerMeter}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-emerald-200 text-xs uppercase tracking-wider font-semibold">Investimento Total</p>
                    <p className="text-lg font-medium">R$ {kgResults.totalCost.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

        </div>

        {/* Footer Info */}
        <footer className="mt-12 p-6 bg-neutral-100 rounded-2xl flex items-start gap-4 text-neutral-600 text-sm">
          <Info className="shrink-0 mt-0.5" size={18} />
          <div>
            <p className="font-semibold text-neutral-800 mb-1">Como funciona o cálculo:</p>
            <ul className="list-disc list-inside space-y-1 opacity-80">
              <li><strong>Unidade:</strong> Custo do pacote dividido pela quantidade de peças por pacote.</li>
              <li><strong>Metros:</strong> Quilos comprados multiplicados pelo rendimento (metros por kg).</li>
              <li><strong>Valor por Metro:</strong> Custo por kg dividido pelo rendimento (metros por kg).</li>
            </ul>
          </div>
        </footer>
      </div>
    </div>
  );
}
