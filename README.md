# 🌱 Game of Life
Данный репозиторий содержит реализацию клеточного автомата **"Игра Жизнь" (Conway's Game of Life)** на чистом JavaScript, а также результаты и анализ симуляций автомата.

## ▶️ Демонстрация

- 🧩 [Conway](https://andrewsalmin.github.io/game-of-life/visualization/conway)<br>
- 🌗 [Day & Night](https://andrewsalmin.github.io/game-of-life/visualization/day-night)

## 🕹️ Версии проекта
В проекте представлены две версии игры:

| Версия | Описание | Скриншот |
|:------:|:---------|:---------|
| **[Conway](visualization/conway)** | Классическая "Жизнь" — исходные правила Конвея | <a href="visualization/conway/screenshot.png" target="_blank"><img src="visualization/conway/screenshot.png" alt="conway preview" width="400"></a> |
| **[Day & Night](visualization/day-night)** | День и Ночь — вариация с иными правилами выживания и рождения клеток | <a href="visualization/day-night/screenshot.png" target="_blank"><img src="visualization/day-night/screenshot.png" alt="day&night preview" width="400"></a> |

Кроме этого, в обеих реализациях каждая клетка имеет возраст:
- Более молодые клетки отображаются зелёным цветом 🟩.
- По мере старения их цвет постепенно переходит в оранжевый 🟧.

## ⚙️ Правила игры
### 🧩 Классическая версия (Conway’s Game of Life)
Каждая клетка на игровом поле может находиться в одном из двух состояний: живая (заполненная) или мёртвая (пустая).

На каждом шаге поколения состояние клеток обновляется по следующим правилам:
- Рождение: мёртвая клетка с ровно тремя живыми соседями становится живой.
- Выживание: живая клетка с двумя или тремя живыми соседями остаётся живой.
- Смерть: во всех остальных случаях клетка умирает (или остаётся мёртвой).

Игровое поле является замкнутым: левая граница "склеена" с правой, верхняя граница "склеена" с нижней, т.е. поле фактически представляет из себя тор (поверхность бублика).

### 🌗 Версия Day & Night
В этой версии изменён набор правил для рождения и выживания клеток:
- Рождение: если у мёртвой клетки 3, 6, 7 или 8 соседей, она оживает.
- Выживание: если у живой клетки 3, 4, 6, 7 или 8 соседей, она остаётся живой.

Эта модификация называется "День и Ночь", потому что инвертирование живых и мёртвых клеток (переключение "день ↔ ночь") даёт эквивалентную картину развития.

## 🌈 Возраст клеток и цветовая индикация
При каждой итерации новорождённые клетки имеют минимальный возраст и окрашены в зелёный; с каждым новым поколением их цвет постепенно меняется к оранжевому, подчёркивая "старение".
Это визуально помогает отслеживать, где появляются новые формы и какие структуры существуют дольше других.

## 📊 Анализ симуляций

### 🔬 Результаты симуляций
В каталоге [data](analysis/data) находятся CSV‑файлы с результатами:

- `conway-100k-simulations.csv` — 100 000 симуляций классической версии.  
- `day-night-100k-simulations.csv` — 100 000 симуляций версии Day & Night.

Каждая запись файлов содержит:
- initial_alive_frac — коэффициент начальной плотности заполнения поля,
- status — состояние поля при достижении исхода,
- steps — число шагов до исхода,
- n_alive — число живых клеток в момент достижения исхода,
- period — период для исхода *cycle*.

### 🌐 Онлайн‑просмотр
[![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/andrewsalmin/game-of-life/blob/main/analysis/game-of-life-analysis.ipynb)

[![View in nbviewer](https://img.shields.io/badge/Open%20in-nbviewer-blue?logo=jupyter)](https://nbviewer.org/github/andrewsalmin/game-of-life/blob/main/analysis/game-of-life-analysis.ipynb)

[![Launch Binder](https://mybinder.org/badge_logo.svg)](https://mybinder.org/v2/gh/andrewsalmin/game-of-life/HEAD?labpath=analysis%2Fgame-of-life-analysis.ipynb)

## 📁 Структура проекта
```bash
    .
    |
    ├── visualization/
    |   │
    |   ├── conway/                        # Визуализация классической версии
    |   │   ├── index.html
    |   │   ├── style.css
    |   │   ├── main.js                    # только правила рождения/выживания
    |   │   └── screenshot.png
    |   │
    |   ├── day-night/                     # Визуализация версии Day & Night
    |   |   ├── index.html
    |   |   ├── style.css
    |   |   ├── main.js                    # только правила рождения/выживания
    |   |   └── screenshot.png
    |   │
    |   └── shared/
    |       └── game-of-life.js            # общий движок симуляции и отрисовки
    |
    ├── analysis/
    |   │
    |   ├── data/                          # Результаты симуляций
    |   |   ├── conway-100k-simulations.csv
    |   |   └── day-night-100k-simulations.csv
    |   │
    |   ├── images/                        # Вспомогательные изображения
    |   |   └── states.png
    |   |
    |   └── game-of-life-analysis.ipynb    # Ноутбук с аналитикой
    |
    └── README.md
```

## 🧠 Идеи для развития
- Добавить редактор (возможность рисовать фигуры вручную).
- Реализовать сохранение состояния в localStorage.
- Добавить другие правила клеточных автоматов для экспериментов.

## 🚀 Как запустить локально
```bash
    # Клонировать репозиторий:
    git clone https://github.com/andrewsalmin/game-of-life.git
    
    # Перейти в папку проекта:
    cd game-of-life

    # Запустить визуализацию
    cd visualization
    cd conway  # или cd day-night
    start index.html                               # Windows
    open index.html                                # macOS
    
    # ИЛИ
    
    # Запустить ноутбук с анализом
    cd analysis
    python -m venv venv                           # создать виртуальное окружение (один раз)
    source venv/bin/activate                      # активировать окружение (Linux / macOS)
    venv\Scripts\activate                         # активировать окружение (Windows)
    pip install -r requirements.txt               # установить зависимости в это окружение (один раз)
    jupyter notebook game-of-life-analysis.ipynb  # запустить ноутбук
```

## 📜 Лицензия

Этот проект распространяется по лицензии [MIT](https://opensource.org/licenses/MIT).