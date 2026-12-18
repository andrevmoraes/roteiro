const itinerary = [
    {
        date: "18/12/26",
        events: [
            {
                start: "19:00",
                end: "22:00",
                label: "Viagem de ônibus · Mogi Mirim → São Paulo",
                alternatives: [
                    { start: "19:15", end: "22:00", company: "Cometa" },
                    { start: "19:15", end: "22:10", company: "Santa Cruz" },
                    { start: "19:50", end: "23:00", company: "Cometa" },
                    { start: "20:15", end: "23:15", company: "Cometa" },
                    { start: "21:15", end: "23:59", company: "Cometa" }
                ]
            },
            { start: "23:00", night: true, label: "Casa do Vinícius" }
        ]
    },
    {
        date: "19/12/26",
        events: [
            { start: "12:00", end: "20:00", label: "Aniversário da Linda no shopping · período estimado" },
            { start: "23:00", night: true, label: "Casa do Vinícius" }
        ]
    },
    {
        date: "20/12/26",
        events: [
            {
                start: "19:00",
                end: "22:00",
                label: "Viagem de ônibus · São Paulo → Mogi Mirim",
                alternatives: [
                    { start: "05:00", end: "07:30", company: "Cometa" },
                    { start: "07:00", end: "09:30", company: "Cometa" },
                    { start: "07:20", end: "10:00", company: "Santa Cruz" },
                    { start: "08:20", end: "11:10", company: "Santa Cruz" },
                    { start: "09:10", end: "12:00", company: "Santa Cruz" },
                    { start: "09:40", end: "12:30", company: "Santa Cruz" },
                    { start: "10:00", end: "12:30", company: "Cometa" },
                    { start: "10:40", end: "13:30", company: "Santa Cruz" },
                    { start: "11:00", end: "13:30", company: "Cometa" },
                    { start: "11:30", end: "14:20", company: "Santa Cruz" },
                    { start: "12:00", end: "14:30", company: "Cometa" },
                    { start: "13:00", end: "15:30", company: "Cometa" },
                    { start: "14:00", end: "16:30", company: "Cometa" },
                    { start: "14:20", end: "17:10", company: "Santa Cruz" },
                    { start: "14:40", end: "17:30", company: "Santa Cruz" },
                    { start: "15:00", end: "17:30", company: "Cometa" },
                    { start: "15:20", end: "18:10", company: "Santa Cruz" },
                    { start: "15:40", end: "18:30", company: "Santa Cruz" },
                    { start: "16:00", end: "18:30", company: "Cometa" },
                    { start: "17:00", end: "19:30", company: "Cometa" },
                    { start: "17:20", end: "19:55", company: "Santa Cruz" },
                    { start: "17:40", end: "20:30", company: "Santa Cruz" },
                    { start: "18:00", end: "20:30", company: "Cometa" },
                    { start: "18:20", end: "21:00", company: "Santa Cruz" },
                    { start: "19:00", end: "21:30", company: "Cometa" },
                    { start: "19:20", end: "22:00", company: "Santa Cruz" },
                    { start: "19:55", end: "22:30", company: "Santa Cruz" },
                    { start: "20:00", end: "22:30", company: "Cometa" },
                    { start: "20:20", end: "23:00", company: "Santa Cruz" },
                    { start: "20:45", end: "23:25", company: "Santa Cruz" },
                    { start: "21:00", end: "23:30", company: "Cometa" },
                    { start: "21:20", end: "23:55", company: "Santa Cruz" },
                    { start: "22:00", end: "00:30", company: "Cometa" }
                ]
            }
        ]
    }
];
