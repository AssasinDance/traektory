import Chart from 'chart.js/auto'
import { useEffect } from 'react'
import type { DataItem } from '../types';

export default function Graphic({ data }) {
    useEffect(() => {
        const graphicData = data.map((item: DataItem) => {
            const result: {x?: number, y?: number} = {}
            result.x = item.latitude
            result.y = item.longitude
            return result
        });
        const myChart = new Chart(document.getElementById('graphic'), {
            type: 'scatter',
            data: {
                datasets: [
                {
                    label: 'Cars',
                    data: graphicData,
                }
                ]
            },
            options: {
                scales: {
                    x: {
                        title: {
                            text: "Latitude",
                            color: "white",
                            display: true
                        }
                    },
                    y: {
                        title: {
                            text: "Longitude",
                            color: "white",
                            display: true
                        }
                    }
                }
            }
        })

        return () => {
            myChart.destroy()
        }
    }, [])
    
    return <div style={{width: '800px'}}><canvas id='graphic'></canvas></div>
}