const saudiCities = [
    {
        name: "الرياض",
        region: "منطقة الرياض",
        population: "7.6 مليون نسمة",
        description: "عاصمة المملكة العربية السعودية ومركزها الاقتصادي والإداري، تجمع بين الحداثة والتراث.",
        landmarks: ["برج المملكة", "المتحف الوطني", "قصر المصمك", "وادي حنيفة"],
        image: "images/riyadh.jpg"
    },
    {
        name: "جدة",
        region: "منطقة جدة",
        population: "4.7 مليون نسمة",
        description: "عروس البحر الأحمر وبوابة الحرمين الشريفين، مدينة ساحلية عصرية ومركز تجاري مهم.",
        landmarks: ["كورنيش جدة", "نافورة الملك فهد", "البلد التاريخية", "برج جدة"],
        image: "images/jeddah.jpg"
    },
    {
        name: "مكة المكرمة",
        region: "منطقة مكة المكرمة",
        population: "2.4 مليون نسمة",
        description: "أقدس بقعة على وجه الأرض، قبلة المسلمين ومهوى أفئدتهم من كل أنحاء العالم.",
        landmarks: ["المسجد الحرام", "الكعبة المشرفة", "جبل عرفات", "غار حراء"],
        image: "images/makkah.jpg"
    },
    {
        name: "المدينة المنورة",
        region: "منطقة المدينة المنورة",
        population: "1.5 مليون نسمة",
        description: "طيبة الطيبة، مدينة الرسول صلى الله عليه وسلم، ثاني أقدس الأماكن في الإسلام.",
        landmarks: ["المسجد النبوي", "جبل أحد", "مسجد القبلتين", "البقيع"],
        image: "images/madinah.jpg"
    },
    {
        name: "الدمام",
        region: "المنطقة الشرقية",
        population: "1.5 مليون نسمة",
        description: "عاصمة المنطقة الشرقية ومركز صناعة النفط والبتروكيماويات في المملكة.",
        landmarks: ["كورنيش الدمام", "قرية الدولفين", "جزيرة المرجان", "بحيرة المزاحمية"],
        image: "images/dammam.jpg"
    },
    {
        name: "الطائف",
        region: "منطقة مكة المكرمة",
        population: "1.2 مليون نسمة",
        description: "مدينة الورود والفواكه، تشتهر بمناخها المعتدل وجمال طبيعتها الخلابة.",
        landmarks: ["سوق عكاظ", "قصر شبرا", "حديقة الملك فهد", "جبل دكا"],
        image: "images/taif.jpg"
    },
    {
        name: "تبوك",
        region: "منطقة تبوك",
        population: "910 ألف نسمة",
        description: "بوابة الشمال، مدينة تاريخية تقع على طريق الحج الشامي وتشتهر بآثارها القديمة.",
        landmarks: ["قلعة تبوك", "محطة سكة حديد الحجاز", "وادي القرى", "شاطئ قيال"],
        image: "images/tabuk.jpg"
    },
    {
        name: "بريدة",
        region: "منطقة القصيم",
        population: "700 ألف نسمة",
        description: "عاصمة منطقة القصيم، مدينة زراعية تشتهر بإنتاج التمور والفواكه.",
        landmarks: ["برج المياه", "سوق التمور", "متحف بريدة", "حديقة الملك عبدالله"],
        image: "images/buraidah.jpg"
    },
    {
        name: "أبها",
        region: "منطقة عسير",
        population: "600 ألف نسمة",
        description: "عروس الجبل وسيدة الضباب، تتميز بمناخها البارد وجمال طبيعتها الجبلية.",
        landmarks: ["جبل السودة", "قرية المفتاحة", "القرية المعلقة", "منتزه عسير الوطني"],
        image: "images/abha.jpg"
    },
    {
        name: "حائل",
        region: "منطقة حائل",
        population: "600 ألف نسمة",
        description: "مدينة النخيل والجبال، تشتهر بتاريخها العريق وكرم أهلها.",
        landmarks: ["جبل سلمى", "قلعة عيرف", "متحف حائل", "جبال أجا"],
        image: "images/hail.jpg"
    },
    {
        name: "الخبر",
        region: "المنطقة الشرقية",
        population: "590 ألف نسمة",
        description: "مدينة ساحلية حديثة تطل على الخليج العربي، مركز تجاري وسياحي مهم.",
        landmarks: ["كورنيش الخبر", "جسر الملك فهد", "برج الخبر المائي", "الراشد مول"],
        image: "images/khobar.jpg"
    },
    {
        name: "الجبيل",
        region: "المنطقة الشرقية",
        population: "380 ألف نسمة",
        description: "مدينة صناعية حديثة، تعد من أكبر المدن الصناعية في العالم.",
        landmarks: ["الواجهة البحرية", "حديقة الدفي", "شاطئ النخيل", "منتزه الجبيل"],
        image: "images/jubail.jpg"
    },
    {
        name: "عرعر",
        region: "منطقة الحدود الشمالية",
        population: "200 ألف نسمة",
        description: "عاصمة منطقة الحدود الشمالية، بوابة المملكة الشمالية وتتميز بموقعها الاستراتيجي.",
        landmarks: ["متحف عرعر", "منتزه الأمير عبدالإله", "قصر الإمارة", "سوق عرعر المركزي"],
        image: "images/arar.jpg"
    },
    {
        name: "جازان",
        region: "منطقة جازان",
        population: "1.6 مليون نسمة",
        description: "لؤلؤة الجنوب، تشتهر بجزرها الساحرة ومناخها الاستوائي وزراعة المانجو.",
        landmarks: ["جزيرة فرسان", "كورنيش جازان", "قلعة الدوسرية", "وادي لجب"],
        image: "images/jazan.jpg"
    },
    {
        name: "نجران",
        region: "منطقة نجران",
        population: "600 ألف نسمة",
        description: "مدينة تاريخية عريقة، تشتهر بقصورها الطينية وتراثها الأصيل.",
        landmarks: ["قصر الإمارة التاريخي", "الأخدود الأثري", "سد وادي نجران", "قرية آل معمر"],
        image: "images/najran.jpg"
    },
    {
        name: "الباحة",
        region: "منطقة الباحة",
        population: "500 ألف نسمة",
        description: "حديقة الحجاز، تتميز بغاباتها الكثيفة ومناخها المعتدل وجمالها الطبيعي.",
        landmarks: ["غابة رغدان", "قرية ذي عين الأثرية", "جبل شدا", "منتزه الأمير حسام"],
        image: "images/baha.jpg"
    },
    {
        name: "سكاكا",
        region: "منطقة الجوف",
        population: "350 ألف نسمة",
        description: "عاصمة منطقة الجوف، واحة خضراء تشتهر بزراعة الزيتون والآثار القديمة.",
        landmarks: ["قلعة زعبل", "أعمدة الرجاجيل", "بحيرة دومة الجندل", "مسجد عمر بن الخطاب"],
        image: "images/sakaka.jpg"
    }
];

let currentCity = null;
let visitedCities = [];
let lastCityIndex = -1;
let displayedCities = [];


window.addEventListener('DOMContentLoaded', () => {
    loadVisitedCities();
    updatePassport();
    
    document.getElementById('discoverBtn').addEventListener('click', () => {
        const city = getRandomCity();
        displayCity(city);
        addStampToPassport(city);
        
        if (visitedCities.length === saudiCities.length) {
            setTimeout(() => {
                alert('🎉 مبروك! لقد اكتشفت جميع المدن السعودية الـ ' + saudiCities.length + '! 🇸🇦');
            }, 500);
        }
    });
    
    document.getElementById('resetBtn').addEventListener('click', resetPassport);
});


function getRandomCity() {
    if (displayedCities.length === saudiCities.length) {
        displayedCities = [];
    }
    
    const availableCities = saudiCities.filter((city, index) => 
        !displayedCities.includes(index)
    );
    
    const randomCity = availableCities[Math.floor(Math.random() * availableCities.length)];
    
    const cityIndex = saudiCities.indexOf(randomCity);
    displayedCities.push(cityIndex);
    
    return randomCity;
}


function displayCity(city) {
    currentCity = city;
    
    const welcomeOverlay = document.querySelector('.welcome-overlay');
    if (welcomeOverlay) {
        welcomeOverlay.style.opacity = '0';
        welcomeOverlay.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
            welcomeOverlay.style.display = 'none';
        }, 500);
    }
    
    const imageOverlay = document.getElementById('imageOverlay');
    if (imageOverlay) {
        imageOverlay.classList.add('show');
    }
    
    const cityImage = document.getElementById('cityImage');
    cityImage.classList.remove('welcome-flag');
    
    cityImage.style.opacity = '0.5';
    
    cityImage.src = city.image;
    
    cityImage.onload = function() {
        cityImage.style.opacity = '1';
    };
    
    cityImage.onerror = function() {
        const svg = `<svg width="800" height="400" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#1e5128"/><stop offset="100%" style="stop-color:#40916c"/></linearGradient></defs><rect width="800" height="400" fill="url(#g)"/><text x="400" y="180" font-size="80" text-anchor="middle" fill="white" opacity="0.3">🏙️</text><text x="400" y="250" font-size="42" text-anchor="middle" fill="white" font-weight="bold">${city.name}</text></svg>`;
        cityImage.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
        cityImage.style.opacity = '1';
    };
    cityImage.alt = city.name;
    
    document.getElementById('cityName').textContent = city.name;
    document.getElementById('cityRegion').textContent = city.region;
    document.getElementById('cityPopulation').textContent = city.population;
    document.getElementById('cityDescription').textContent = city.description;
    
    const landmarksList = document.getElementById('cityLandmarks');
    landmarksList.innerHTML = '';
    city.landmarks.forEach(landmark => {
        const li = document.createElement('li');
        li.textContent = landmark;
        landmarksList.appendChild(li);
    });
    
    const cityCard = document.querySelector('.city-card');
    cityCard.style.animation = 'none';
    setTimeout(() => {
        cityCard.style.animation = 'fadeIn 0.5s ease';
    }, 10);
}


function addStampToPassport(city) {
    if (visitedCities.some(c => c.name === city.name)) {
        return;
    }
    
    const stamp = {
        name: city.name,
        date: new Date().toLocaleDateString('ar-SA')
    };
    
    visitedCities.push(stamp);
    saveVisitedCities();
    updatePassport();
}


function updatePassport() {
    const stampsContainer = document.getElementById('stampsContainer');
    const visitedCount = document.getElementById('visitedCount');
    
    visitedCount.textContent = visitedCities.length;
    
    if (visitedCities.length === 0) {
        stampsContainer.innerHTML = '<p class="empty-message">ابدأ رحلتك لجمع الأختام! 🎫</p>';
        return;
    }
    
    stampsContainer.innerHTML = '';
    visitedCities.forEach(stamp => {
        const stampElement = document.createElement('div');
        stampElement.className = 'stamp';
        stampElement.innerHTML = `
            <div class="stamp-icon">🏙️</div>
            <div class="stamp-info">
                <div class="stamp-city">${stamp.name}</div>
                <div class="stamp-date">${stamp.date}</div>
            </div>
        `;
        stampsContainer.appendChild(stampElement);
    });
}


function saveVisitedCities() {
    localStorage.setItem('visitedCities', JSON.stringify(visitedCities));
}


function loadVisitedCities() {
    const saved = localStorage.getItem('visitedCities');
    if (saved) {
        visitedCities = JSON.parse(saved);
    }
}


function resetPassport() {
    if (confirm('هل أنت متأكد من إعادة تعيين جواز السفر؟ سيتم حذف جميع الأختام.')) {
        visitedCities = [];
        displayedCities = [];
        saveVisitedCities();
        updatePassport();
    }
}

