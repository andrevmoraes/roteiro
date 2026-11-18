const itinerary = [
    {
        date: "19/11/26",
        events: [
            { start: "06:00", end: "08:00", label: "Viagem de ônibus · Mogi Mirim → São Paulo" },
            {
                start: "09:00",
                end: "18:00",
                label: "Trabalho",
                interruptions: [
                    { start: "11:30", end: "15:30", label: "Almoço de aniversário da Gabi" }
                ]
            },
            { start: "23:00", night: true, label: "Casa do Vinícius" }
        ]
    },
    {
        date: "20/11/26",
        events: [
            { start: "10:00", label: "Almoço com o Vinícius" },
            { start: "12:00", end: "15:00", label: "Viagem de ônibus · São Paulo → Praia Grande" },
            { start: "23:00", night: true, label: "Airbnb na Praia" }
        ]
    },
    {
        date: "21/11/26",
        events: [
            { start: "23:00", night: true, label: "Airbnb na Praia" }
        ]
    },
    {
        date: "22/11/26",
        events: [
            { start: "20:00", end: "22:00", label: "Viagem de carro com a Michelle · Praia Grande → São Paulo" },
            { start: "23:00", night: true, label: "Casa da Michelle" }
        ]
    },
    {
        date: "23/11/26",
        events: [
            { start: "09:00", end: "18:00", label: "Trabalho" },
            { start: "19:00", end: "22:00", label: "Happy hour da diretoria" },
            { start: "23:00", night: true, label: "Casa do Vinícius" }
        ]
    },
    {
        date: "24/11/26",
        events: [
            { start: "09:00", end: "12:00", label: "Trabalho" },
            { start: "13:00", end: "18:00", label: "Happy hour da gerência" },
            { start: "23:00", night: true, label: "Casa do Vinícius" }
        ]
    },
    {
        date: "25/11/26",
        events: [
            { start: "09:00", end: "18:00", label: "Trabalho" },
            { start: "19:00", end: "21:00", label: "Happy hour da coordenação" },
            { start: "22:00", end: "01:00", label: "Viagem de ônibus · São Paulo → Mogi Mirim" },
            { start: "02:00", end: "06:00", label: "Minha casa" }
        ]
    },
    {
        date: "26/11/26",
        events: [
            { start: "23:00", night: true, label: "Minha casa" }
        ]
    },
    {
        date: "27/11/26",
        events: [
            { start: "23:00", night: true, label: "Minha casa" }
        ]
    },
    {
        date: "28/11/26",
        events: [
            { start: "15:00", end: "18:00", label: "Viagem de ônibus · Mogi Mirim → São Paulo" },
            { start: "19:00", end: "22:00", label: "Festa com Luiz Guilherme" },
            { start: "23:00", night: true, label: "Casa do Luiz Guilherme" }
        ]
    },
    {
        date: "29/11/26",
        events: [
            { start: "15:00", end: "18:00", label: "Viagem de ônibus · Mogi Mirim → São Paulo" }
        ]
    }
];
