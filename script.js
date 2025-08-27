function toggleForm(){
    const popBackground = document.getElementById("id-big-popup")
        popBackground.classList.toggle("active")
}
const barCanva = document.getElementById("barCanva");
const barchart = new Chart(barCanva, {
    type: 'bar',
    data: {
        labels: ['Janvier', 'Fevrier', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Aout', 'Septembre', 'Octobre', 'Novembre', 'Decembre'],
        datasets: [
            {
            label: 'Presence',
            data: [50,49,20,54,75,69,57,82,78,50,32,25],
            backgroundColor: 'blue'
        },
        {
            label: 'Retard',
            data: [12,19,10,14,15,9,17,22,18,10,12,15],
            backgroundColor:'rgba(120, 75, 192, 0.7)'
        },
        {
            label:'Absence',
            data: [10,15,20,5,10,15,20,5,10,15,20,5],
            backgroundColor:'rgba(255, 206, 86, 0.7)'
        }
    ]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                display: true,
                position: 'top'
            }
        },
        scales: {
            x: {
                stacked: true
            },
            y: {
                stacked: true
            }
        },
        maintainAspectRatio: false
    }
})

