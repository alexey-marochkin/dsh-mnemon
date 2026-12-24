// Проброс хостовой половины форка под ближайшим package.json с именем "dsh-mnemon":
// Loader импортирует этот файл как ESM, а client-modules находит здесь манифест пакета dsh-mnemon.
export { name, inject, provide, Config, apply } from '../lib/index.js'
