'use client'
import { useState, useEffect } from 'react';
import {AreaChart, Area, ResponsiveContainer, YAxis, Tooltip} from 'recharts';
import NumberFlow from '@number-flow/react';
import {getProfitLossData} from "@/src/app/actions/profitLossActions";

const dataPoints = getProfitLossData()

type PnlPoint = {
    pnl: number;
};

export default function PnLCard({ initialPnl }: { initialPnl: number }) {
    const [activeValue, setActiveValue] = useState(initialPnl);
    const [dataPoints, setDataPoints] = useState<PnlPoint[]>([]);

    useEffect(() => {
        setActiveValue(initialPnl);
    }, [initialPnl]);

    useEffect(() => {
        getProfitLossData().then(setDataPoints);
    }, []);

    return (
        <div className="bg-white p-8 rounded-[32px] shadow-xl w-full max-w-[450px] text-black">
            <div className="mb-2">
                <h2 className="text-gray-400 text-sm font-bold uppercase tracking-wider">
                    Profit / Loss
                </h2>

                <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-black text-gray-300">$</span>
                    <h1 className="text-5xl font-black tracking-tight">
                        <NumberFlow
                            value={activeValue}
                            format={{ minimumFractionDigits: 2 }}
                        />
                    </h1>
                </div>
            </div>

            <div className="h-[180px] w-full mt-6">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={dataPoints}
                        margin={{ top: 5, right: 5, left: 5, bottom: 5 }}
                        onMouseMove={(state: any) => {
                            if (state?.activePayload?.length) {
                                setActiveValue(state.activePayload[0].payload.pnl);
                            }
                        }}
                        onMouseLeave={() => setActiveValue(initialPnl)}
                    >
                        <defs>
                            <linearGradient id="colorPnl" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#f05a28" stopOpacity={0.4}/>
                                <stop offset="95%" stopColor="#f05a28" stopOpacity={0}/>
                            </linearGradient>
                        </defs>

                        <YAxis hide domain={['dataMin - 10', 'dataMax + 10']} />

                        <Tooltip
                            cursor={{
                                stroke: '#f05a28',
                                strokeWidth: 1,
                                strokeDasharray: '5 5'
                            }}
                        />

                        <Area
                            type="monotone"
                            dataKey="pnl"
                            stroke="#f05a28"
                            strokeWidth={4}
                            fill="url(#colorPnl)"
                            activeDot={{
                                r: 6,
                                stroke: 'white',
                                strokeWidth: 2,
                                fill: '#f05a28'
                            }}
                            animationDuration={1000}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}