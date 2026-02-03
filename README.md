# Accounts form (Vue 3, TypeScript, Pinia)

Реализация формы управления учетными записями.

Запуск проекта локально:

1. Установите зависимости:

```bash
cd /Users/ach/Documents/GitHub/Test
npm install
```

2. Запустить в режиме разработки:

```bash
npm run dev
```

Описание реализации (кратко):
- Vue 3 + Composition API
- Pinia store в `src/stores/accounts.ts` с сохранением в localStorage
- Компонент формы: `src/components/AccountsForm.vue`

Поведение по ТЗ:
- Кнопка + добавляет пустую запись
- При удалении запись полностью удаляется
- Валидация на blur/select change; поля показывают красную рамку при ошибке
- Метки вводятся текстом через `;` и сохраняются как массив объектов { text }
- При выборе LDAP поле пароля скрывается и сохраняется как null

Git:
Созданы начальные файлы. Для публикации в GitHub:

```bash
git init
git add .
git commit -m "Initial: accounts form implementation"
# затем создать репозиторий на GitHub и запушить:
# git remote add origin git@github.com:USERNAME/REPO.git
# git branch -M main
# git push -u origin main
```
