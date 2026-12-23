import type { I18nProvider } from "@refinedev/core";

/**
 * Русский словарь для системных строк Refine / @refinedev/antd.
 *
 * Ключи совпадают с теми, что используют встроенные кнопки и уведомления:
 * `buttons.*`, `actions.*`, `notifications.*`, `warnWhenUnsavedChanges`.
 * Если ключа нет в словаре, `translate` возвращает `defaultMessage`
 * (или строку из `options`), поэтому английские фолбэки не «залипают».
 */
const ru = {
  buttons: {
    create: "Создать",
    edit: "Редактировать",
    show: "Просмотр",
    list: "Список",
    delete: "Удалить",
    cancel: "Отмена",
    confirm: "Вы уверены?",
    save: "Сохранить",
    refresh: "Обновить",
    logout: "Выйти",
    filter: "Фильтр",
    clear: "Очистить",
    submit: "Отправить",
    back: "Назад",
    undo: "Отменить",
    redo: "Повторить",
    clone: "Клонировать",
    import: "Импорт",
    export: "Экспорт",
    notAccessTitle: "Доступ запрещён",
  },
  actions: {
    list: "Список",
    create: "Создание",
    edit: "Редактирование",
    show: "Просмотр",
    delete: "Удаление",
  },
  notifications: {
    success: "Успешно",
    error: "Ошибка",
    createSuccess: "Запись успешно создана",
    createError: "Не удалось создать запись",
    editSuccess: "Изменения сохранены",
    editError: "Не удалось сохранить изменения",
    deleteSuccess: "Запись удалена",
    deleteError: "Не удалось удалить запись",
    undoable: "Запись удалена. Отменить действие?",
    importProgress: "Идёт импорт…",
  },
  warnWhenUnsavedChanges:
    "Вы уверены, что хотите уйти? У вас есть несохранённые изменения.",
  pages: {
    error: {
      backHome: "На главную",
      info: "Что-то пошло не так, попробуйте ещё раз.",
    },
  },
} as const;

function resolve(dictionary: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((current, segment) => {
    if (current && typeof current === "object" && segment in current) {
      return (current as Record<string, unknown>)[segment];
    }

    return undefined;
  }, dictionary);
}

export const i18nProvider: I18nProvider = {
  translate: (key, options, defaultMessage) => {
    const value = resolve(ru, key);

    if (typeof value === "string") {
      return value;
    }

    if (typeof defaultMessage === "string") {
      return defaultMessage;
    }

    return typeof options === "string" ? options : key;
  },
  changeLocale: () => Promise.resolve(),
  getLocale: () => "ru",
};
