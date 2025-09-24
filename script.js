document.addEventListener('DOMContentLoaded', function() {
            
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    document.querySelectorAll('#mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });

    document.getElementById('year').textContent = new Date().getFullYear();

    const odsData = {
        'ODS 8: Trabalho Decente': {
            title: 'ODS 8: Trabalho Decente e Crescimento Econômico',
            description: 'Combatemos a informalidade ao gerar oportunidades de renda justa. Nossa plataforma oferece pagamentos transparentes e seguros, promovendo um ambiente de trabalho digno e estimulando a economia local de forma inclusiva.'
        },
        'ODS 5: Igualdade de Gênero': {
            title: 'ODS 5: Igualdade de Gênero',
            description: 'Empoderamos mulheres, o principal público do setor, fornecendo ferramentas para sua autonomia financeira e valorização profissional. Acreditamos que o empoderamento econômico é um pilar fundamental para a igualdade de gênero.'
        },
        'ODS 4: Educação de Qualidade': {
            title: 'ODS 4: Educação de Qualidade',
            description: 'Promovemos a aprendizagem contínua através de nossos cursos de capacitação. Ao elevar a qualificação de nossas parceiras, aumentamos seu potencial de ganho e abrimos portas para novas oportunidades de desenvolvimento.'
        },
        'ODS 10: Redução das Desigualdades': {
            title: 'ODS 10: Redução das Desigualdades',
            description: 'Incluímos digital e economicamente um grupo historicamente marginalizado. Nossa tecnologia serve como uma ponte, oferecendo um caminho claro para a ascensão social e a redução da desigualdade de oportunidades.'
        }
    };

    const odsTitleEl = document.getElementById('ods-title');
    const odsDescriptionEl = document.getElementById('ods-description');

    function updateOdsInfo(key) {
        const data = odsData[key];
        if (data) {
            odsTitleEl.textContent = data.title;
            odsDescriptionEl.textContent = data.description;
        }
    }

    const ctx = document.getElementById('odsChart').getContext('2d');
    const odsChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: Object.keys(odsData),
            datasets: [{
                label: 'Nível de Impacto',
                data: [5, 5, 5, 5],
                backgroundColor: 'rgba(164, 122, 106, 0.2)',
                borderColor: 'rgba(164, 122, 106, 1)',
                borderWidth: 2,
                pointBackgroundColor: 'rgba(164, 122, 106, 1)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgba(164, 122, 106, 1)'
            }]
        },
        options: {
            maintainAspectRatio: false,
            responsive: true,
            scales: {
                r: {
                    angleLines: {
                        color: 'rgba(74, 74, 74, 0.2)'
                    },
                    grid: {
                        color: 'rgba(74, 74, 74, 0.2)'
                    },
                    pointLabels: {
                        font: {
                            size: 12,
                            family: 'Inter, sans-serif'
                        },
                        color: '#4A4A4A'
                    },
                    ticks: {
                        display: false,
                        beginAtZero: true,
                        max: 5,
                        stepSize: 1
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                   enabled: true,
                   callbacks: {
                       label: function(context) {
                           return context.dataset.label + ': Alto';
                       }
                   }
                }
            },
            onClick: (event, elements) => {
                if (elements.length > 0) {
                    const activeElement = elements[0];
                    const dataIndex = activeElement.index;
                    const label = odsChart.data.labels[dataIndex];
                    updateOdsInfo(label);
                }
            }
        }
    });

    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    const headerHeight = document.getElementById('header').offsetHeight;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href').substring(1) === entry.target.id);
                });
            }
        });
    }, { rootMargin: `-${headerHeight}px 0px 0px 0px`, threshold: 0.4 });
    
    sections.forEach(section => {
        observer.observe(section);
    });
});
