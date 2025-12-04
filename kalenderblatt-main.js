(() => {

    //festlegung Variablennamen, damit es im Code kürzer ist
    const time = new Date();

    //Festlegung der Sprache
    const language = 'en-US';

    const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', "October", "November", "December"];

    const HOLIDAYS = {
        "1,1": "New Year's Day",
        "14,2":"Valentine's Day",
        "18,4": "Good Friday",
        "21,4": "Easter Monday",
        "1,5": "Labour Day",
        "29,5": "Ascension Day",
        "9,6": "Whit Monday",
        "20,9": "Children's Day",
        "3,10": "German Unity Day",
        "31,10": "Reformation Day",
        "25,12": "1st Christmas Day",
        "26,12": "2nd Christmas Day",
        "31,12":"Silvester"
    };

    const HOLIDAYS_2 = {
        1: {
            1: "New Year's Day"
        },
        2: {},
        3: {},
        4: {
            18: 'Good Friday',
            21: 'Easter Monday' //TODO Berechnung :3
        },
        5: {
            1: 'Labour Day',
            29: 'Ascension Day'
        },
        6: {
            9: 'Whit Monday'
        },
        9: {
            20: "Children's Day"
        },
        10: {
            3: 'German Unity Day',
            31: 'Reformation Day/Halloween'
        },
        12: {
            25: '1st Christmas Day',
            26: '2nd Christmas Day'
        }
    }

    const SEASON ={
        "1,3":"Meteorologischer Frühlingsanfang",
        "1,6":"Meteorologischer Sommeranfang",
        "1,9":"Meteorologischer Herbstanfang",
        "1,12":"Meteorologischer Winteranfang"
    };

    let currentMonth = time.getMonth();
    let currentYear = time.getFullYear();
    let currentDate = time.getDate();

    //Monat und Jahrenzahl im Header
    function renderMonthHeader() {
        if (currentMonth === -1) {
            currentMonth = 11;
            currentYear--;
        } else if (currentMonth === 12) {
            currentMonth = 0;
            currentYear++;
        }

        document.getElementById('month').innerHTML = MONTHS[currentMonth];
        document.getElementById('year').innerHTML = currentYear;
    }


    //um wochentage in einer bestimmten Sprache zu laden
    function daysForLocale(localeName = language, formatStyle = 'long') {
        const { format } = new Intl.DateTimeFormat(localeName, { weekday: formatStyle });
        return [...Array(7).keys()]
            .map((weekday) => format(new Date(Date.UTC(2001, 0, weekday + 1))));
    }

    //um Kürzel der Wochentage zu laden
    function renderWeekdayAbbreviations(locale = language) {
        const weekdaysContainer = document.getElementById('weekdays');

        if (weekdaysContainer.innerHTML.length > 0)
            weekdaysContainer.innerHTML = '';

        daysForLocale(locale, 'short').forEach(weekday => {
            const dayElement = document.createElement('div');
            dayElement.textContent = weekday;
            weekdaysContainer.appendChild(dayElement);
        });
    }

    //gibt die aktuelle Uhrzeit an
    function renderTimer() {
        const time = new Date();
        const h = time.getHours();
        const m = time.getMinutes();
        const s = time.getSeconds();

        document.getElementById('time').innerHTML = `${fuehrendeNull(h)}:${fuehrendeNull(m)}:${fuehrendeNull(s)}`;

        if (document.getElementById('today').innerHTML != currentDate)
            renderDaysInAMonth();
    }

    function fuehrendeNull(zahl) {
        zahl = (zahl < 10 ? '0' : '') + zahl;
        return zahl;
    }

    //aktuelles Datum
    function renderCurrentMonth() {
        const now = new Date();
        const { format } = new Intl.DateTimeFormat(language, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

        document.getElementById('date').innerHTML = format(now);
    }

    //Kalenderblatt je nach Monat anpassen
    function renderDaysInAMonth() {
        const now = new Date();
        const actualMonth = now.getMonth();
        const actualYear = now.getFullYear();

        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        let startWeekday = new Date(currentYear, currentMonth, 1).getDay();

        // Montag als Wochenstart statt Sonntag
        if (startWeekday === 0) {
            startWeekday = 6;
        } else {
            startWeekday--;
        }

        const weeksContainer = document.querySelector('.weeks');
        weeksContainer.innerHTML = '';

        let week = document.createElement('div');
        week.className = 'week';
        weeksContainer.appendChild(week);

        // Tage des Monats
        for (let day = 1; day <= daysInMonth; day++) {
            const weekElement = document.createElement('div');
            weekElement.textContent = day;

            // Neue Woche beginnen, wenn nötig
            if ((startWeekday + day) % 7 === 1) {
                week = document.createElement('div');
                week.className = 'week';
                weeksContainer.appendChild(week);
            }

            // aktueller Tag markieren
            if (day === currentDate && actualMonth === currentMonth && actualYear === currentYear) {
                weekElement.id = 'today';
            }

            //jahreszeitenbeginn markieren
            const seasonDay = `${day},${currentMonth + 1}`;
            if (SEASON[seasonDay]) {
                weekElement.id = 'season';
                weekElement.setAttribute('data-title', SEASON[seasonDay]); 
                weekElement.removeAttribute('title'); 
            }


            //feiertage
            const dateKey = `${day},${currentMonth + 1}`;
            if (HOLIDAYS[dateKey]) {
                weekElement.id = 'holiday';
                weekElement.setAttribute('data-title', HOLIDAYS[dateKey]);
                weekElement.removeAttribute('title');
            }

            week.appendChild(weekElement);
        }
    }


    const renderAll = () => {
        renderMonthHeader();
        renderWeekdayAbbreviations();
        renderCurrentMonth();
        renderDaysInAMonth();
        renderTimer();
    }

    const renderMonthChange = () => {
        renderMonthHeader();
        renderDaysInAMonth();
    }

    document.getElementById('button-backwards').addEventListener('click', function () {
        currentMonth = currentMonth - 1; // Einen Monat zurück 
        renderMonthChange();
    });

    document.getElementById('button-forwards').addEventListener('click', function () {
        currentMonth = currentMonth + 1; // Einen Monat zurück 
        renderMonthChange();
    });

    document.getElementById('lettering-today').addEventListener('click', function () {
        const now = new Date();
        const actualMonth = now.getMonth();
        const actualYear = now.getFullYear();
        currentMonth = actualMonth;
        currentYear = actualYear;
        renderMonthChange();
    });

    renderAll();
    setInterval(renderTimer, 500);
})();
