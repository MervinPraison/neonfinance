import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const ChartComponent = ({ transactions }) => {
    const amounts = transactions.map(t => t.amount);
    const income = amounts.filter(item => item > 0).reduce((acc, item) => acc + item, 0);
    const expense = (amounts.filter(item => item < 0).reduce((acc, item) => acc + item, 0) * -1);

    const data = {
        labels: ['Income', 'Expense'],
        datasets: [
            {
                label: 'Amount',
                data: [income, expense],
                backgroundColor: [
                    'rgba(0, 255, 157, 0.6)',
                    'rgba(255, 0, 85, 0.6)',
                ],
                borderColor: [
                    'rgba(0, 255, 157, 1)',
                    'rgba(255, 0, 85, 1)',
                ],
                borderWidth: 1,
            },
        ],
    };

    const options = {
        plugins: {
            legend: {
                labels: {
                    color: '#ececec'
                }
            }
        }
    };

    return (
        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h3 style={{ marginBottom: '1rem', alignSelf: 'flex-start' }}>Overview</h3>
            <div style={{ width: '250px', height: '250px' }}>
                <Doughnut data={data} options={options} />
            </div>
        </div>
    );
};

export default ChartComponent;
