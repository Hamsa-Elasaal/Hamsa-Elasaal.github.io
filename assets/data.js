/* =========================================================
   DATA — كل محتوى الموقع in one place.
   To edit text, projects or links, change only this file.
   Fields marked { ar, en } hold both languages.
   ========================================================= */
window.SITE = {
  name: "Hamsa Hani Elassal",
  shortName: "Hamsa Elassal",
  email: "hamsahani52@gmail.com",
  linkedin: "https://www.linkedin.com/in/hamsa-h-el-assal-881882213",
  github: "https://github.com/Hamsa-Elasaal",

  /* Rotating roles on the home page (kept in English) */
  roles: [
    "data storyteller",
    "Data Analyst",
    "BI Developer",
    "Statistical Analyst"
  ],

  /* Profile panel facts (About page) */
  facts: [
    { k: "Based in", kAr: "المكان", v: { ar: "القاهرة، مصر", en: "Cairo, Egypt" } },
    { k: "Degree", kAr: "الدرجة", v: { ar: "بكالوريوس إحصاء", en: "B.Sc. Statistics" } },
    { k: "University", kAr: "الجامعة", v: { ar: "جامعة القاهرة", en: "Cairo University" } },
    { k: "GPA", kAr: "المعدل التراكمي", v: { ar: "3.532 / 4.0", en: "3.532 / 4.0" } },
    { k: "Now", kAr: "الآن", v: { ar: "Bosta · Sales Graduate Trainee", en: "Bosta · Sales Graduate Trainee" } }
  ],

  /* Technical stack layers (Skills page) */
  skills: [
    {
      title: "Languages & Data",
      desc: {
        ar: "اللغات والأدوات اللي بنظف بيها البيانات وأستعلم وأبني بيها التحليل والنماذج.",
        en: "The languages and data tools I use to clean, query and model data."
      },
      items: ["Python", "R", "SQL", "SPSS"]
    },
    {
      title: "Visualization & BI",
      desc: {
        ar: "من البيانات لصفحة القرار: داشبوردات وتقارير بتوصّل الفكرة بسرعة ووضوح.",
        en: "From raw data to a decision page: dashboards and reports that land the message fast."
      },
      items: ["Power BI", "Tableau", "Excel (Advanced)", "Dashboard Design"]
    },
    {
      title: "Analytics",
      desc: {
        ar: "التحليل الإحصائي واختبار الفروض والانحدار والنماذج التنبؤية وبناء المتغيرات وتحضير البيانات.",
        en: "Statistical analysis, hypothesis testing, regression, predictive models, feature engineering and ETL."
      },
      items: ["Statistical Analysis", "Hypothesis Testing", "Regression", "Predictive Analytics", "Feature Engineering", "ETL"]
    },
    {
      title: "How I Work",
      desc: {
        ar: "طريقتي في الشغل: تنظيف البيانات، الاستكشاف، بناء المؤشرات، وتوصيل النتيجة لأصحاب القرار.",
        en: "How I run the work: cleaning, exploration, building KPIs and communicating the result to decision-makers."
      },
      items: ["Data Cleaning", "EDA", "KPI Development", "Stakeholder Communication"]
    }
  ],

  /* Experience — role and org stay in English, explanation in both languages */
  experience: [
    {
      role: "Sales Graduate Trainee",
      org: "Bosta · 4ward Sales Graduate Program",
      period: { ar: "سبتمبر 2026 – حتى الآن", en: "Sep 2026 – Present" },
      desc: {
        ar: "شغلي مع التجار في قسم General Trade: تحليل بيانات الشحن واحتياجاتهم عشان أنزّلهم على خدمات Bosta.",
        en: "Working with merchants in the General Trade department: analyzing their shipping data and needs to onboard them to Bosta's services."
      }
    },
    {
      role: "Data Analysis Intern",
      org: "National Telecommunication Institute (NTI)",
      period: { ar: "نوفمبر 2025 – يناير 2026", en: "Nov 2025 – Jan 2026" },
      desc: {
        ar: "تدريب في تحليل البيانات باستخدام SQL وPython وExcel وPower BI وTableau لتنظيف ومعالجة وتصور البيانات، مع المساعدة في استخراج insights وتقارير تدعم القرارات.",
        en: "Trained in data analysis using SQL, Python, Excel, Power BI and Tableau to clean, process and visualize datasets. Assisted in generating insights and reports to support data-driven decisions."
      }
    },
    {
      role: "Research Member",
      org: "EMAM Research Center",
      period: { ar: "يناير 2025 – نوفمبر 2025", en: "Jan 2025 – Nov 2025" },
      desc: {
        ar: "بحث داعم لأهداف التنمية المستدامة للأمم المتحدة (SDGs)، مع إتمام كورسات DataCamp في Python والإحصاء وMachine Learning.",
        en: "Conducted research supporting the UN Sustainable Development Goals (SDGs). Completed DataCamp courses in Python, statistics and machine learning."
      }
    },
    {
      role: "Power BI Team Member",
      org: "Egyptian Cabinet's IDSC",
      period: { ar: "أغسطس 2025", en: "Aug 2025" },
      desc: {
        ar: "شاركت في بناء داشبوردات مبادرة «أول 1000 يوم من الحياة» الرئاسية، وحوّلت بيانات المؤشرات لرسومات تخدم متخذي القرار.",
        en: "Contributed to dashboards for the \"First 1,000 Golden Days\" presidential initiative, turning indicator data into visuals for decision-makers."
      }
    },
    {
      role: "Business Intelligence Analyst Intern",
      org: "ITI",
      period: { ar: "أغسطس 2025", en: "Aug 2025" },
      desc: {
        ar: "طبّقت تقنيات BI والتحليلات على حالات عمل حقيقية، وصمّمت داشبوردات وتقارير بـ Power BI وSQL تدعم القرار.",
        en: "Applied BI and analytics techniques to real-world business cases. Designed dashboards and reports using Power BI and SQL to support decision-making."
      }
    },
    {
      role: "ESG Research Intern",
      org: "Research Organization",
      period: { ar: "يوليو 2024 – مايو 2025", en: "Jul 2024 – May 2025" },
      desc: {
        ar: "جمعت وحلّلت بيانات أداء ESG لأكتر من 2,000 شركة لدعم تقارير الاستدامة، وطوّرت خطط عمل مخصصة بأدوات تقنية لتتبع البيانات.",
        en: "Collected and analyzed ESG performance data for 2,000+ companies, supporting sustainability reporting. Developed customized action plans using tech tools for data tracking."
      }
    },
    {
      role: "Data Analyst Trainee",
      org: "Digital Egypt Pioneers Initiative",
      period: { ar: "أبريل 2024 – أكتوبر 2024", en: "Apr 2024 – Oct 2024" },
      desc: {
        ar: "اتعلمت Excel وPython وR وSQL وPower BI وTableau، وبنيت داشبوردات تفاعلية قلّلت وقت التقارير بنسبة 30%.",
        en: "Learned Excel, Python, R, SQL, Power BI and Tableau. Built interactive dashboards that reduced reporting time by 30%."
      }
    },
    {
      role: "Research & Development Intern",
      org: "Financial Regulatory Authority",
      period: { ar: "أغسطس 2024", en: "Aug 2024" },
      desc: {
        ar: "حلّلت بيانات الأقسام وصوّرت النتائج لدعم قرارات أسرع.",
        en: "Analyzed departmental data and visualized findings to support faster decision-making."
      }
    }
  ],

  /* Education */
  education: [
    {
      title: "B.Sc. Statistics, Minor: Social Computing Science",
      org: "Cairo University · Faculty of Economics and Political Science",
      period: { ar: "يوليو 2022 – يوليو 2026", en: "Jul 2022 – Jul 2026" },
      badge: "GPA 3.532 / 4.0"
    },
    {
      title: "Data Analytics Bootcamp",
      org: "ITIDA Train to Hire · delivered by Sprints",
      period: { ar: "ديسمبر 2026 – حتى الآن", en: "Dec 2026 – present" }
    }
  ],

  /* Volunteer work */
  volunteer: [
    { role: "Vice Head", arRole: "نائبة رئيس", org: "IEEE Data Science Branch", period: { ar: "ديسمبر 2026 – حتى الآن", en: "Dec 2026 – present" } },
    { role: "Vice President, HR", arRole: "نائبة الرئيس للموارد البشرية", org: "Future Builders Youth Entity", period: { ar: "أغسطس 2023 – مايو 2024", en: "Aug 2023 – May 2024" } },
    { role: "President, Civil Society & Human Rights", arRole: "رئيسة لجنة المجتمع المدني وحقوق الإنسان", org: "ALMUN Model", period: { ar: "ديسمبر 2023 – يونيو 2024", en: "Dec 2023 – Jun 2024" } }
  ],

  /* Certifications — verify links kept from the original site */
  certs: [
    {
      title: "Google Advanced Data Analytics Professional Certificate",
      issuer: "Google via Coursera",
      date: { ar: "سبتمبر 2025", en: "Sep 2025" },
      url: "https://coursera.org/verify/professional-cert/SHZJEBLFZXA5"
    },
    {
      title: "Modern Big Data Analysis with SQL",
      issuer: "Specialization · Cloudera via Coursera",
      date: { ar: "يناير 2026", en: "Jan 2026" },
      url: "https://coursera.org/verify/specialization/9J297XCBUBW7"
    },
    {
      title: "Introduction to Data Analysis Using Excel",
      issuer: "Rice University via Coursera",
      date: { ar: "فبراير 2026", en: "Feb 2026" },
      url: "https://coursera.org/verify/PWU5SIMRQ1JT"
    },
    {
      title: "Basic Data Descriptors, Statistical Distributions, and Application to Business Decisions",
      issuer: "Rice University via Coursera",
      date: { ar: "فبراير 2026", en: "Feb 2026" },
      url: "https://coursera.org/verify/1UVEB5576JPC"
    },
    {
      title: "Business Applications of Hypothesis Testing and Confidence Interval Estimation",
      issuer: "Rice University via Coursera",
      date: { ar: "مارس 2026", en: "Mar 2026" },
      url: "https://coursera.org/verify/XPNEPWBPYD87"
    },
    {
      title: "Apply SPSS Fundamentals for Data Analysis",
      issuer: "EDUCBA via Coursera",
      date: { ar: "يوليو 2026", en: "Jul 2026" },
      url: "https://coursera.org/verify/10TQ033ID752"
    }
  ],

  /* Projects — links and image paths kept from the original site.
     cat: dashboard | python | research   (used by the filters) */
  projects: [
    {
      id: "superstore-profitability", cat: "dashboard", kind: "dashboard · power bi",
      file: "superstore-profitability.pbix", img: "images/dash-superstore-profit.jpg",
      title: "Superstore Profitability",
      desc: {
        ar: "أربع سنوات من طلبات التجزئة في أمريكا، 5,009 طلب. التقرير يبدأ من الربح مش الإيراد: هامش 12.5%، وشوية فئات فرعية بتخسر فلوس وهي بتبيع.",
        en: "Four years of US retail orders, 5,009 of them. The report starts from profit rather than revenue: a 12.5% margin, and a handful of sub-categories that lose money while they sell."
      },
      chips: ["Power BI", "DAX", "Profit analysis"],
      href: "https://hamsa-elasaal.github.io/superstore-nti-dashboard/", action: "dashboard"
    },
    {
      id: "uber-bookings", cat: "dashboard", kind: "dashboard · power bi",
      file: "uber-bookings.pbix", img: "images/dash-uber.jpg",
      title: "Uber Bookings",
      desc: {
        ar: "150,000 حجز رحلة في سنة. 62% منهم بيتحولوا لرحلات، والباقي ملغي أو من غير سائق أو ما اكتملش؛ والصفحة بتوضح تكلفة ده.",
        en: "150,000 ride bookings in one year. 62% become rides, and the rest are cancelled, unmatched or never finished; the page shows what that costs."
      },
      chips: ["Power BI", "DAX", "150,000 rows"],
      href: "https://hamsa-elasaal.github.io/uber-bookings-dashboard/", action: "dashboard"
    },
    {
      id: "tv-shows", cat: "dashboard", kind: "dashboard · power bi",
      file: "tv-shows.pbix", img: "images/dash-tv-shows.jpg",
      title: "TV Shows",
      desc: {
        ar: "كل الـ 250 عنوان في قائمة IMDb Top 250. التقييمات والأصوات والعقود، وبتقيس إيه القائمة لما كلها بين 8.5 و9.5.",
        en: "All 250 titles on the IMDb Top 250. Ratings, votes and decades, and what a ranking actually measures once the whole list sits between 8.5 and 9.5."
      },
      chips: ["Power BI", "DAX", "IMDb"],
      href: "https://hamsa-elasaal.github.io/tv-shows-dashboard/", action: "dashboard"
    },
    {
      id: "adventureworks-sales", cat: "dashboard", kind: "dashboard · power bi",
      file: "adventureworks-sales.pbix", img: "images/dash-advsales.jpg",
      title: "AdventureWorks Sales",
      desc: {
        ar: "31,465 طلب و109.8 مليون مبيعات. الفلوس جاية منين، بالسنة وفئة المنتج والقناة، على قاعدة بيانات مايكروسوفت التجريبية.",
        en: "31,465 orders and 109.8M in sales. Where the money comes from, by year, product category and channel, on Microsoft's own sample database."
      },
      chips: ["Power BI", "DAX", "SQL Server"],
      href: "https://hamsa-elasaal.github.io/advsales-dashboard/", action: "dashboard"
    },
    {
      id: "titanic-survivors", cat: "dashboard", kind: "dashboard · power bi",
      file: "titanic-survivors.pbix", img: "images/dash-titanic.jpg",
      title: "Titanic Survivors",
      desc: {
        ar: "891 مسافر، نجا منهم 342 بنسبة 38.4%. الصفحة بتسأل هل الكلاس أو النوع أو السن أو حجم العيلة هو اللي حدد مين ينجو.",
        en: "891 passengers, 342 of whom survived, 38.4%. The page asks whether class, sex, age or family size decided who did."
      },
      chips: ["Power BI", "DAX", "891 rows"],
      href: "https://hamsa-elasaal.github.io/titanic-survivors-dashboard/", action: "dashboard"
    },
    {
      id: "northwind-trades", cat: "dashboard", kind: "dashboard · power bi",
      file: "northwind-trades.pbix", img: "images/dash-northwind.png",
      title: "Northwind Trades",
      desc: {
        ar: "830 طلب من شركة التجارة الخيالية بتاعة مايكروسوفت. الإيراد حسب المنتج والعميل، وأداء الشحن: 93% من الطلبات في الموعد.",
        en: "830 orders from Microsoft's fictional trading company. Revenue by product and customer, and how well the shipping held up: 93% of orders on time."
      },
      chips: ["Power BI", "DAX", "Shipping"],
      href: "https://hamsa-elasaal.github.io/northwind-trades-dashboard/", action: "dashboard"
    },
    {
      id: "screentime-stress", cat: "dashboard", kind: "dashboard · power bi",
      file: "screentime-stress.pbix", img: "images/dash-techuse.jpg",
      title: "Screentime and Stress",
      desc: {
        ar: "5,000 شخص جاوبوا عن وقت الشاشة والنوم والتوتر والمزاج. التوتر ووقت الشاشة بيتحركوا مع بعض عند r = 0.67، والصفحة بتقسم ده حسب السن والنوع وساعات الجهاز.",
        en: "5,000 respondents with screentime, sleep, stress and mood. Stress and screentime move together at r = 0.67, and the page splits that by age, gender and device hours."
      },
      chips: ["Power BI", "DAX", "Correlation"],
      href: "https://hamsa-elasaal.github.io/tech-use-stress-wellness-dashboard/", action: "dashboard"
    },
    {
      id: "superstore-customers", cat: "dashboard", kind: "dashboard · tableau",
      file: "superstore-customers.twbx", img: "images/dash-superstore-customers.jpg",
      title: "Superstore Customers",
      desc: {
        ar: "793 عميل ورا 5,009 طلب. 98.5% منهم بيرجعوا، فالسؤال بيتحول من كسب عملاء لإن العميل الواحد يساوي كام.",
        en: "793 customers behind 5,009 orders. 98.5% of them come back, so the question moves from winning customers to what each one is worth."
      },
      chips: ["Tableau", "Customer analysis", "Retail"],
      href: "https://hamsa-elasaal.github.io/superstore-tableau-dashboard/", action: "dashboard"
    },
    {
      id: "coffee-and-sleep", cat: "dashboard", kind: "dashboard · tableau",
      file: "coffee-sleep.twbx", img: "images/dash-coffee.jpg",
      title: "Coffee and Sleep",
      desc: {
        ar: "9,774 سجل عن الكافيين والنوم ونبض القلب. الكافيين بيعمل إيه في جودة النوم، مقسوم حسب الدولة والوظيفة والنوع.",
        en: "9,774 records on caffeine, sleep and heart rate. What the intake does to sleep quality, split by country, occupation and gender."
      },
      chips: ["Tableau", "Wellness", "9,774 rows"],
      href: "https://hamsa-elasaal.github.io/coffee-sleep-wellness-dashboard/", action: "dashboard"
    },
    {
      id: "marketing-campaigns", cat: "dashboard", kind: "dashboard · excel",
      file: "marketing-campaigns.xlsx", img: "images/dash-marketing-campaigns.jpg",
      title: "Marketing Campaigns",
      desc: {
        ar: "2,000 سجل على 4 قنوات تسويق، اتعملوا في Excel. صرف 8.16 مليون رجّع 21.22 مليون إيراد، عائد 2.60×، وPaid Ads أقوى قناة عند 2.62×.",
        en: "2,000 records across four marketing channels, worked in Excel. Spend of 8.16M returned 21.22M in revenue, a 2.60× return, with Paid Ads the strongest channel at 2.62×."
      },
      chips: ["Excel", "Chart.js", "ROAS"],
      href: "https://hamsa-elasaal.github.io/marketing-campaign-dashboard/", action: "dashboard"
    },
    {
      id: "hotel-booking-demand", cat: "python", kind: "python · notebook · report",
      file: "hotel-booking-demand.ipynb", img: "images/proj-hotel-booking.jpg",
      title: "Hotel Booking Demand Analysis",
      desc: {
        ar: "تحليل كامل لحوالي 119,000 حجز في فندق Resort وفندق City في البرتغال. جاوبنا على 10 أسئلة عمل لـ 5 أصحاب مصلحة، واكتشفنا إن الحجز المباشر بيلغي أقل وبياخد ADR أعلى من حجز الوكالات، وكتبنا تقرير 8 صفحات بـ 5 توصيات.",
        en: "End-to-end analysis of about 119,000 bookings from a Resort and a City hotel in Portugal. Answered 10 business questions for 5 stakeholders, found that direct bookings cancel less and earn a higher ADR than agency bookings, and wrote an 8-page report with 5 recommendations."
      },
      chips: ["Python", "Pandas", "Seaborn", "EDA"],
      href: "https://github.com/Hamsa-Elasaal/Hotel-Booking-Demand-python", action: "github"
    },
    {
      id: "airline-satisfaction", cat: "python", kind: "python · notebook · machine learning",
      file: "airline-satisfaction.ipynb", img: "images/proj-airline.jpg",
      title: "Airline Passenger Satisfaction",
      desc: {
        ar: "مقارنة 6 مصنفات على 129,880 سجل استبيان مسافرين. Bagging طلع الأول بدقة 96.00% على مجموعة الاختبار، مقابل 94.08% للـ decision tree و75.82% للـ k-nearest neighbours.",
        en: "Six classifiers compared on 129,880 passenger survey records. Bagging came out on top at 96.00% accuracy on the test set, against 94.08% for the decision tree and 75.82% for k-nearest neighbours."
      },
      chips: ["Python", "Scikit-learn", "Classification"],
      href: "https://github.com/Hamsa-Elasaal/Airline-Passenger-Satisfaction", action: "github"
    },
    {
      id: "missing-migrants", cat: "python", kind: "python · notebook · eda",
      file: "missing-migrants.ipynb", img: "images/proj-missing-migrants.jpg",
      title: "Missing Migrants",
      desc: {
        ar: "9,805 حادثة مسجلة من مشروع Missing Migrants التابع لـ IOM بين 2014 و2021. البحر المتوسط فيه 17.6% من الحوادث لكن 50.7% من الـ 45,914 ميت أو مفقود.",
        en: "9,805 recorded incidents from the IOM Missing Migrants Project between 2014 and 2021. The Mediterranean holds 17.6% of the incidents but 50.7% of the 45,914 dead and missing."
      },
      chips: ["Python", "Pandas", "EDA"],
      href: "https://github.com/Hamsa-Elasaal/missing-migrants", action: "github"
    },
    {
      id: "student-performance", cat: "python", kind: "python · notebook · eda",
      file: "student-performance.ipynb", img: "images/proj-student-performance.jpg",
      title: "Student Performance",
      desc: {
        ar: "395 طالب ثانوي برتغالي من بيانات UCI، اتوصفوا واتقارنوا في الدرجات والديموغرافيا وعادات المذاكرة. الدرجة النهائية مرتبطة 0.905 بدرجة الفترة التانية و -0.360 بالرسوب السابق، و32.9% من الطلاب راسبين.",
        en: "395 Portuguese secondary students from the UCI dataset, described and compared across grades, demographics and study habits. Final grade correlates 0.905 with the second-period grade and -0.360 with past failures, and 32.9% of the students fail."
      },
      chips: ["Python", "Pandas", "Matplotlib"],
      href: "https://github.com/Hamsa-Elasaal/student-performance", action: "github"
    },
    {
      id: "trade-network", cat: "python", kind: "python · network analysis",
      file: "trade-network.ipynb", img: "images/proj-social-network.jpg",
      title: "South Asian and Southern African Trade Network",
      desc: {
        ar: "التجارة بين 19 دولة في جنوب آسيا وجنوب أفريقيا كشبكة موجّهة فيها 79 رابط تصدير لسنة 2024. إعادة بناء بـ Python لمشروع Gephi، بـ degree وPageRank وbetweenness ومجتمعات modularity، ومتقارنة بقيم Gephi.",
        en: "Trade between 19 South Asian and Southern African countries as a directed network of 79 export links for 2024. A Python rebuild of the Gephi project, with degree, PageRank, betweenness and modularity communities, checked against the Gephi values."
      },
      chips: ["Python", "NetworkX", "Gephi"],
      href: "https://github.com/Hamsa-Elasaal/social-network-analysis-trade", action: "github"
    },
    {
      id: "perceived-corruption", cat: "research", kind: "research · r · group project",
      file: "perceived-corruption.pdf", img: "images/proj-perceived-corruption.jpg",
      title: "Perceived Corruption and Subjective Well-Being in Egypt",
      desc: {
        ar: "بحث التخرج (تقرير 77 صفحة) على 1,144 شخص مصري من World Values Survey. الانحدار اللوجستي الترتيبي ونموذج bivariate ordered probit في R أظهروا إن الرشوة المتوقعة بتقلل الرضا عن الحياة، وإن الرضا الاقتصادي أقوى محرك للرفاهية.",
        en: "Graduation research (77-page report) on 1,144 Egyptian adults from the World Values Survey. Ordinal logistic regression and a bivariate ordered probit model in R showed that perceived bribery lowers life satisfaction, and that economic satisfaction is the strongest driver of well-being."
      },
      chips: ["R", "VGAM", "Ordinal Regression", "Statistical Modeling"],
      href: "https://github.com/Hamsa-Elasaal/perceived-corruption-subjective-wellbeing-egypt", action: "github"
    },
    {
      id: "china-modernization", cat: "research", kind: "research · r · survey analysis",
      file: "china-modernization.pdf", img: "images/proj-china.jpg",
      title: "Modernization and Social Boundaries in China",
      desc: {
        ar: "2,948 شخص من World Values Survey في الصين، اتحللوا باختبارات chi-square ونموذج لوجستي stepwise. الاهتمام بالتكنولوجيا مستقل عن الاتجاه (chi-square 3.9806)، بينما الاحترام للسلطة والسن بيحركوه.",
        en: "2,948 World Values Survey respondents in China, analysed with chi-square tests and a stepwise logistic model. Emphasis on technology is independent of the attitude (chi-square 3.9806), while respect for authority and age move it."
      },
      chips: ["R", "Logistic Regression", "Survey Analysis"],
      href: "https://github.com/Hamsa-Elasaal/china-modernization-boundaries", action: "github"
    },
    {
      id: "seer-breast-cancer", cat: "research", kind: "research · r · survival analysis",
      file: "seer-survival.pdf", img: "images/proj-seer.jpg",
      title: "Survival Analysis of Breast Cancer Data",
      desc: {
        ar: "منحنيات Kaplan-Meier ونموذج Cox على 4,024 مريضة سرطان ثدي من سجل SEER. أورام Grade IV بتحمل خطر 4.56 ضعف Grade I بعد تعديل العوامل التانية، والنموذج الطبقي النهائي وصل C-index 0.709.",
        en: "Kaplan-Meier curves and a Cox model on 4,024 breast cancer patients from the SEER registry. Grade IV tumours carry 4.56 times the hazard of Grade I once the other factors are adjusted for, and the final stratified model reaches a C-index of 0.709."
      },
      chips: ["R", "Survival Analysis", "Cox Regression"],
      href: "https://github.com/Hamsa-Elasaal/seer-breast-cancer-survival", action: "github"
    },
    {
      id: "red-wine-quality", cat: "research", kind: "research · r · multivariate analysis",
      file: "wine-quality.pdf", img: "images/proj-wine.jpg",
      title: "Red Wine Quality Analysis",
      desc: {
        ar: "1,599 نبيت أحمر و12 متغير كيميائي، من اختبارات الفروض للـ clustering والتحليل التمييزي والعاملي. مجموعات الجودة العالية والمنخفضة بتختلف في الكحول والسلفات والحموضة المتطايرة وحمض الستريك (Hotelling T2 = 598.15، p < 0.001).",
        en: "1,599 red wines and 12 chemical variables, from hypothesis tests through clustering, discriminant and factor analysis. High and low quality groups differ on alcohol, sulphates, volatile acidity and citric acid (Hotelling T2 = 598.15, p < 0.001)."
      },
      chips: ["R", "Multivariate Analysis", "Factor Analysis"],
      href: "https://github.com/Hamsa-Elasaal/wine-quality-analysis", action: "github"
    },
    {
      id: "electric-production", cat: "research", kind: "research · r · time series",
      file: "electric-forecast.pdf", img: "images/proj-electric.jpg",
      title: "Electric Production Forecast",
      desc: {
        ar: "الإنتاج الكهربائي الشهري في أمريكا من 1985 لـ 2017، اتعمل stationary واتعمل له ARIMA مقابل تحليل موسمي كلاسيكي. ARIMA(2,2,1) بيتوقع بـ MAPE 1.259، والمسار العشرين سنة من 102.39 في 2018 لـ 101.10 في 2037.",
        en: "Monthly US electric production from 1985 to 2017, made stationary and fitted with an ARIMA model against a classical decomposition. ARIMA(2,2,1) forecasts with a MAPE of 1.259, and the twenty-year path runs from 102.39 in 2018 to 101.10 in 2037."
      },
      chips: ["R", "ARIMA", "Time Series"],
      href: "https://github.com/Hamsa-Elasaal/electric-production-forecast", action: "github"
    },
    {
      id: "metro-sampling", cat: "research", kind: "research · sampling design · report",
      file: "metro-sampling.pdf", img: "images/proj-metro-sampling.jpg",
      title: "Sampling Design for an Extended Metro Line",
      desc: {
        ar: "تصميم عينة مش تحليل: إزاي نستطلع رأي طلبة جامعة القاهرة في امتداد المترو المقترح، في تقرير 5 صفحات. عينة منتظمة بـ f = 0.2 بتدي مسافة 5 و41,571 طالب من إطار حوالي 207,855، self-weighted وبتبدأ برقم عشوائي واحد.",
        en: "A sampling design rather than an analysis: how to survey Cairo University students about the proposed metro extension, written up as a 5-page report. A systematic sample with f = 0.2 gives an interval of 5 and 41,571 students from a frame of about 207,855, self-weighted and started from one random number."
      },
      chips: ["Sampling Design", "Systematic Sampling", "Survey Design"],
      href: "https://github.com/Hamsa-Elasaal/metro-sampling-design", action: "github"
    },
    {
      id: "car-price-regression", cat: "research", kind: "research · r · regression",
      file: "car-price-regression.pdf", img: "images/proj-car-price-regression.jpg",
      title: "Regression Project: Car Prices",
      desc: {
        ar: "انحدار كلاسيكي واختيار نموذج على 205 عربية، بداية من 13 متغير رقمي ونهاية بأفضل نموذج log-log. النموذج الكامل بيفسّر حوالي 84% من التغير في السعر، والـ log transform بيرفعها لحوالي 86% والمتغيرات المتداخلة تطلع.",
        en: "Classical regression and model selection on 205 cars, starting from thirteen numerical predictors and ending at the log-log model that fits best. The full model explains about 84% of the variation in price, and the log transform lifts that to about 86% while the collinear predictors come out."
      },
      chips: ["R", "Linear Regression", "Model Selection"],
      href: "https://github.com/Hamsa-Elasaal/car-price-regression", action: "github"
    },
    {
      id: "car-price-econometrics", cat: "research", kind: "research · r · econometrics",
      file: "car-price-econometrics.pdf", img: "images/proj-car-price-econometrics.jpg",
      title: "Price Dynamics in the Automobile Market",
      desc: {
        ar: "اختبار فروض econometric على نفس الـ 205 عربيات: نوع الهيكل مقابل الدفع، انكسار عند 150 بوصة مكعبة، والسعر مقابل القدرة الحصانية كمعادلات آنية. التفاعل طلع غير معنوي، والسيدان بياخد حوالي $2,965 أكتر من الهاتشباك مع تثبيت الدفع.",
        en: "Econometric hypothesis testing on the same 205 cars: body type against drive wheel, a break at 150 cubic inches, and price against horsepower as simultaneous equations. The interaction turns out insignificant, and a sedan carries about $2,965 more than a hatchback with drive wheel held constant."
      },
      chips: ["R", "Econometrics", "Hypothesis Testing"],
      href: "https://github.com/Hamsa-Elasaal/car-price-econometrics", action: "github"
    },
    {
      id: "global-knowledge-index", cat: "research", kind: "research · report · slides",
      file: "global-knowledge-index-2023.pdf", img: "images/proj-gki.jpg",
      title: "Global Knowledge Index 2023",
      desc: {
        ar: "تقرير مكتوب وعرض تقديمي عن إزاي 133 دولة بتتقييم على سبعة أركان معرفية، بدون كود في الريبو. مصر 42.55 مقابل متوسط عالمي 47.5، ترتيب 90 من 133 وطلعت 5 مراكز من 2022.",
        en: "A written report and slide deck on how 133 countries score across the seven knowledge pillars, with no code in the repo. Egypt scores 42.55 against a world average of 47.5, ranking 90th of 133 and up five places from 2022."
      },
      chips: ["Index Analysis", "Country Ranking", "Report"],
      href: "https://github.com/Hamsa-Elasaal/global-knowledge-index-2023", action: "github"
    },
    {
      id: "co2-emissions-trading", cat: "research", kind: "research · netlogo · agent-based model",
      file: "co2-emissions-abm.nlogo", img: "images/proj-co2.jpg",
      title: "CO2 Emissions Trading: An Agent-Based Model",
      desc: {
        ar: "نموذج NetLogo لسوق كربون cap-and-trade، شركات بأحجام مختلفة بتتاجر في التصاريح والجولة يا بتكمل يا بتقف. الـ cap multiplier هو المفتاح: فوق 16 معظم الشركات تفضل في حدودها والتداول يقف فورًا، وعند 16 أو أقل السوق يكمل.",
        en: "A NetLogo model of a cap-and-trade carbon market, where firms of different sizes trade permits and the run either keeps going or stops. The cap multiplier is the switch: above 16 most firms stay inside their caps and trading stops almost at once, while at 16 or below the market keeps running."
      },
      chips: ["NetLogo", "Agent-Based Model", "Simulation"],
      href: "https://github.com/Hamsa-Elasaal/co2-emissions-trading-abm", action: "github"
    },
    {
      id: "the-agora", cat: "python", kind: "python · game · fun",
      file: "the-agora.py", img: "images/agora-game.png",
      title: "The AGORA",
      desc: {
        ar: "لعبة كويز بـ Python عن عواصم الدول. مش كل حاجة بعملها تحليل — دي حاجة عملتها للمتعة.",
        en: "A quiz game in Python about world capitals, built for fun between the analysis work."
      },
      chips: ["Python", "Quiz Game"],
      href: "https://hamsa-elasaal.github.io/The-AGORA/", action: "fun"
    }
  ]
};
