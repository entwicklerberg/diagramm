# diagramm Documentation Website - Setup Guide

## Что было создано

Полнофункциональный многоязычный веб-сайт документации для библиотеки диаграмм **diagramm**.

### Структура папки website/

```
website/
├── index.html       (33 KB) - Главная документация на 7 языках
├── demo.html        (11 KB) - Интерактивные примеры и примеры кода
├── serve.sh         (1.6 KB) - Скрипт для запуска локального сервера
├── README.md        (4.1 KB) - Инструкции по использованию сайта
└── SETUP.md         (этот файл) - Руководство по настройке
```

## Поддерживаемые языки

Сайт полностью поддерживает 7 языков с переключением по одному клику:

| Флаг | Язык | Код |
|------|------|-----|
| 🇩🇪 | Deutsch | de |
| 🇬🇧 | English | en |
| 🇷🇺 | Русский | ru |
| 🇫🇷 | Français | fr |
| 🇵🇹 | Português | pt |
| 🇪🇸 | Español | es |
| 🇬🇷 | Ελληνικά | el |

## Быстрый старт

### Вариант 1: Использование скрипта (Рекомендуется)

```bash
cd website/
./serve.sh
# Браузер автоматически откроет http://localhost:8000
```

### Вариант 2: Python

```bash
cd website/
python3 -m http.server 8000
# Откройте http://localhost:8000 в браузере
```

### Вариант 3: Node.js

```bash
cd website/
npx http-server -p 8000
# Откройте http://localhost:8000 в браузере
```

### Вариант 4: Просто откройте файл

```bash
cd website/
open index.html  # На macOS
# Или дважды кликните на файл index.html
```

## Особенности сайта

### index.html - Главная документация

- **Полная документация** на 7 языках
- **Интерактивное переключение языков** с сохранением выбора
- **Красивый дизайн с градиентом** для привлекательного внешнего вида
- **Примеры кода** для каждого раздела
- **Адаптивный дизайн** для мобильных устройств

### demo.html - Примеры кода

- **9 примеров кода** с полным описанием
- **Feature list** всех возможностей библиотеки
- **Configuration reference** со всеми опциями
- **Quick start раздел** для новичков

### Ключевые возможности

1. **LocalStorage** - выбранный язык сохраняется в браузере
2. **SEO Friendly** - правильные meta tags и структура
3. **Mobile Responsive** - красиво выглядит на всех устройствах
4. **Fast Loading** - один файл, нет внешних зависимостей
5. **Easy to Deploy** - просто скопируйте HTML файлы на сервер

## Развертывание на продакшене

### GitHub Pages

```bash
# 1. Создайте ветку gh-pages
git checkout --orphan gh-pages

# 2. Скопируйте содержимое website/ в корень
cp website/index.html .
cp website/demo.html .
cp website/README.md .

# 3. Commit и push
git add .
git commit -m "Add documentation website"
git push -u origin gh-pages

# 4. Сайт будет доступен по адресу:
# https://yourusername.github.io/diagramm
```

### Обычный веб-сервер

```bash
# 1. Подключитесь к серверу
ssh user@server.com

# 2. Создайте директорию
mkdir -p /var/www/diagramm-docs

# 3. Скопируйте файлы
scp website/*.html user@server.com:/var/www/diagramm-docs/

# 4. Настройте веб-сервер (nginx/apache)
# Укажите корневую директорию на /var/www/diagramm-docs
```

### Docker

```dockerfile
FROM nginx:latest
COPY website/ /usr/share/nginx/html/
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## Редактирование содержания

### Добавить перевод на новый язык

1. Откройте `index.html` в текстовом редакторе
2. Найдите `<section id="el">` (последняя секция)
3. Скопируйте всю секцию
4. Вставьте новую копию и измените:
   - `id="el"` на новый код языка (например, `id="ja"`)
   - Весь текст на новом языке
5. Добавьте кнопку переключения:
   ```html
   <button class="language-btn" onclick="switchLanguage('ja')">🇯🇵 日本語</button>
   ```
6. Добавьте перевод в объект `translations`:
   ```javascript
   ja: { subtitle: 'ご説明' }
   ```

### Обновить примеры кода

1. Откройте нужный HTML файл
2. Найдите нужное место
3. Обновите содержание
4. Сохраните файл

## Производительность

- **Размер index.html**: 33 KB
- **Размер demo.html**: 11 KB
- **Время загрузки**: менее 100ms на быстром интернете
- **SEO Optimized**: Все примеры в статическом HTML
- **No external dependencies**: Работает без интернета

## Поддерживаемые браузеры

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Любой современный браузер с поддержкой ES6

## Лицензия

MIT License - используйте этот сайт свободно в своих проектах.

## Контакты и поддержка

- GitHub: https://github.com/yourusername/diagramm
- npm: https://npmjs.com/package/diagramm
- Issues: https://github.com/yourusername/diagramm/issues

---

**Создано**: 25 июня 2024  
**Версия сайта**: 1.0  
**Поддерживаемых языков**: 7
