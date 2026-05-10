"use client";

import React, { useMemo, useState } from "react";
import {
  Sparkles,
  Wand2,
  ImagePlus,
  Brush,
  Building2,
  Sofa,
  Copy,
  Check,
  ArrowRight,
  BadgeCheck,
  Upload,
  ShieldCheck,
} from "lucide-react";

type PromptGroup = "generation" | "edit";

type PromptCard = {
  id: string;
  group: PromptGroup;
  title: string;
  subtitle: string;
  badge: string;
  icon: React.ReactNode;
  prompt: string;
};

const CUSTOM_GPT_URL =
  "https://chatgpt.com/g/g-6a005c89ee88819183b9f35ab1184bf7-richhouse-ai-photo-studio";

const QUICK_EDIT_HINTS = [
  "Сделай интерьер дороже: больше мягкой подсветки, натурального камня и дизайнерского света.",
  "Замени чёрный мрамор на светлый белый мрамор с серыми прожилками.",
  "Сделай свет теплее и интерьер более вечерним, мебель не трогай.",
  "Сделай стены бордовыми, мебель не меняй.",
  "Сохрани мебель и композицию. Измени только цвет стен на бордовый. Не меняй форму мебели, фасады, ручки, ножки, цвет и материал мебельного модуля. Сохрани реалистичные тени, свет, перспективу и премиальный интерьерный стиль.",
  "Сохрани мебель и композицию. Сделай освещение более тёплым, мягким и вечерним. Добавь ощущение премиального luxury-интерьера: скрытая LED-подсветка, мягкие тени, дорогая атмосфера. Мебель не меняй.",
  "Сохрани мебельный модуль максимально точно. Сделай интерьер более дорогим и премиальным: натуральный камень, дерево, дизайнерский свет, мягкие шторы, тёплая подсветка, чистая композиция. Не добавляй текст и логотипы.",
];

const PROMPTS: PromptCard[] = [
  {
    id: "module-in-luxury-interior",
    group: "generation",
    title: "Модуль в премиальном интерьере",
    subtitle:
      "Загрузите фото шкафа, кровати, тумбы или модуля — AI встроит его в дорогой интерьер.",
    badge: "Luxury interior",
    icon: <Building2 className="h-5 w-5" />,
    prompt:
      "Используй загруженное фото мебельного модуля как главный объект. Сохрани его форму, цвет, материал, пропорции, фасады, ручки, ножки и все ключевые детали максимально точно. Создай вокруг него премиальный интерьер высокого уровня, вдохновлённый luxury Italian interior design, Minotti, Poliform, Molteni&C, B&B Italia, Flexform, Armani/Casa, Kelly Wearstler, Vincent Van Duysen, Jean-Louis Deniot и Patricia Urquiola. Не копируй конкретный интерьер один в один, используй только стиль и атмосферу: дорогие материалы, натуральный камень, дерево, мягкий свет, дизайнерскую композицию, спокойную премиальную палитру. Вставь модуль в интерьер реалистично: правильная перспектива, масштаб, тени, контакт с полом или стеной, отражения и освещение. Результат должен выглядеть как профессиональная фотореалистичная интерьерная съёмка для премиального мебельного бренда, в высоком качестве, без текста, без логотипов и без водяных знаков.",
  },
  {
    id: "living-room-luxury",
    group: "generation",
    title: "Модуль в премиальной гостиной",
    subtitle: "Для ТВ-тумб, витрин, комодов, стеллажей, зеркал и декора.",
    badge: "Гостиная",
    icon: <Sofa className="h-5 w-5" />,
    prompt:
      "Используй загруженный мебельный модуль как главный объект. Встрой его в премиальную гостиную высокого уровня. Сохрани модуль максимально точно: форма, цвет, материал, пропорции, фасады, ручки, ножки и декоративные элементы не должны измениться. Интерьер должен быть вдохновлён luxury Italian interior design, Minotti, Poliform, Molteni&C, B&B Italia, Flexform, Armani/Casa, Kelly Wearstler, Vincent Van Duysen и Jean-Louis Deniot. Используй дорогие материалы, натуральный камень, дерево, мягкий свет, дизайнерскую мебель и спокойную премиальную палитру. Сделай реалистичные тени, правильный масштаб, перспективу, контакт с полом и естественное освещение. Результат должен выглядеть как профессиональная интерьерная фотосъёмка для сайта мебельного бренда, без текста, логотипов и водяных знаков.",
  },
  {
    id: "bedroom-luxury",
    group: "generation",
    title: "Модуль в премиальной спальне",
    subtitle: "Для кроватей, шкафов, тумб, комодов и спальных гарнитуров.",
    badge: "Спальня",
    icon: <Sparkles className="h-5 w-5" />,
    prompt:
      "Используй загруженный мебельный модуль как главный объект. Встрой его в премиальную спальню высокого уровня. Сохрани модуль максимально точно: форма, цвет, материал, пропорции, фасады, ручки, ножки и декоративные элементы не должны измениться. Интерьер должен быть вдохновлён luxury Italian interior design, Minotti, Poliform, Molteni&C, B&B Italia, Flexform, Armani/Casa, Kelly Wearstler и Vincent Van Duysen. Не копируй конкретный дизайн один в один. Создай дорогую атмосферу: мягкий свет, натуральный камень, дерево, текстиль, спокойная палитра, дизайнерские светильники, премиальная композиция. Модуль должен стоять реалистично: правильная перспектива, масштаб, тени, контакт с полом и стеной. Фотореализм, высокое качество, коммерческая интерьерная съёмка, без текста, логотипов и водяных знаков.",
  },
  {
    id: "bright-premium-interior",
    group: "generation",
    title: "Светлый премиальный интерьер",
    subtitle:
      "Кремовая палитра, светлый камень, мягкий дневной свет и дорогая атмосфера.",
    badge: "Светлый стиль",
    icon: <Sparkles className="h-5 w-5" />,
    prompt:
      "Создай светлый премиальный интерьер для загруженного мебельного модуля. Сохрани модуль максимально точно: форму, цвет, материал, пропорции, фасады, ручки, ножки и декоративные элементы. Интерьер должен быть в спокойной luxury-палитре: кремовые стены, светлый натуральный камень, дерево, мягкие шторы, большой диван, дизайнерский свет, чистая архитектура и дорогая атмосфера. Используй мягкое дневное освещение, реалистичные тени, правильный масштаб и перспективу. Модуль должен выглядеть естественно встроенным в интерьер. Фотореализм, высокое качество, профессиональная интерьерная съёмка, без текста, логотипов и водяных знаков.",
  },
  {
    id: "dark-luxury-interior",
    group: "generation",
    title: "Тёмный luxury-интерьер",
    subtitle:
      "Графит, чёрный мрамор, тёплая подсветка и дорогая вечерняя атмосфера.",
    badge: "Dark luxury",
    icon: <Building2 className="h-5 w-5" />,
    prompt:
      "Встрой загруженный мебельный модуль в тёмный премиальный интерьер высокого уровня. Сохрани модуль максимально точно: форма, цвет, материал, пропорции, фасады, ручки, ножки и декоративные элементы не должны измениться. Интерьер должен быть дорогим и атмосферным: графитовые стены, чёрный или тёмный мрамор, деревянные панели, мягкая тёплая LED-подсветка, дизайнерская люстра, премиальные шторы, глубокие тени, дорогой диван и аккуратная композиция. Сделай реалистичный масштаб, перспективу, контакт с полом или стеной, естественные отражения и мягкий свет. Результат — фотореалистичная интерьерная съёмка премиального мебельного бренда, без текста и логотипов.",
  },
  {
    id: "open-space-kitchen-living",
    group: "generation",
    title: "Кухня-гостиная open space",
    subtitle:
      "Современная гостиная с кухней на фоне, диваном, камнем, деревом и мягким светом.",
    badge: "Open space",
    icon: <Building2 className="h-5 w-5" />,
    prompt:
      "Используй загруженное фото мебельного модуля как главный объект и создай вокруг него премиальную кухню-гостиную open space. Сохрани модуль максимально точно: форма, цвет, материал, пропорции, фасады, ручки, ножки и детали не должны измениться. Интерьер должен быть современным и дорогим: светлая кухня на фоне, большой мягкий диван, натуральный камень, дерево, мраморная поверхность, мягкие шторы, скрытая подсветка, дизайнерские светильники, спокойная премиальная палитра. Сделай правильную перспективу, масштаб, реалистичные тени, контакт с полом и естественное освещение. Фотореалистичная интерьерная съёмка высокого качества, без текста, логотипов и водяных знаков.",
  },
  {
    id: "premium-tv-wall-scene",
    group: "generation",
    title: "Премиальная ТВ-зона",
    subtitle:
      "Каменная стена, панели, подсветка, диван и дорогая рекламная композиция.",
    badge: "TV zone",
    icon: <Sofa className="h-5 w-5" />,
    prompt:
      "Создай премиальную ТВ-зону или рекламную интерьерную сцену с загруженным мебельным модулем. Модуль должен быть главным объектом и должен остаться максимально точным: форма, цвет, материал, пропорции, фасады, ручки, ножки и ключевые детали без изменений. Интерьер: мраморная или каменная акцентная стена, деревянные рейки или панели, мягкая скрытая подсветка, большой диван, журнальный столик, дизайнерская люстра, премиальные шторы, дорогие материалы и спокойная luxury-палитра. Сделай реалистичный масштаб, перспективу, тени, отражения и контакт с полом/стеной. Результат должен выглядеть как профессиональная рекламная интерьерная съёмка для сайта мебельного бренда, без текста, логотипов и водяных знаков.",
  },
  {
    id: "luxury-showroom",
    group: "generation",
    title: "Модуль в luxury-шоуруме",
    subtitle: "Подача как в дорогом мебельном салоне или бутике.",
    badge: "Showroom",
    icon: <Building2 className="h-5 w-5" />,
    prompt:
      "Используй загруженный мебельный модуль как главный объект. Создай вокруг него премиальный мебельный шоурум высокого уровня. Сохрани товар максимально точно: форма, цвет, материал, пропорции, фасады, ручки, ножки, декоративные элементы и конструкция должны остаться без искажений. Атмосфера: дорогой салон мебели, мягкий выставочный свет, натуральный камень, дерево, панорамное пространство, чистая композиция, премиальная архитектура. Вдохновение: luxury Italian furniture showroom, Minotti, Poliform, Molteni&C, B&B Italia, Flexform, Armani/Casa. Не копируй конкретный интерьер один в один. Сделай реалистичную перспективу, контакт с полом, тени и отражения. Высокое качество, фотореализм, без текста, логотипов и водяных знаков.",
  },
  {
    id: "module-reference-interior",
    group: "generation",
    title: "Модуль + интерьер-референс",
    subtitle:
      "Для случая, когда пользователь загружает 2 фото: модуль и интерьер-пример.",
    badge: "2 фото",
    icon: <ImagePlus className="h-5 w-5" />,
    prompt:
      "Я загружу два изображения. Используй первое изображение как мебельный модуль, который нужно сохранить максимально точно: форма, цвет, материал, пропорции, фасады, ручки, ножки и декоративные элементы не должны измениться. Используй второе изображение как интерьерный референс по атмосфере, свету, материалам, цветовой палитре и композиции. Не копируй интерьер один в один, а создай новый премиальный интерьер похожего уровня. Реалистично встрои модуль из первого изображения в интерьер: правильная перспектива, масштаб, тени, контакт с полом или стеной, отражения и освещение. Результат должен выглядеть как профессиональная фотореалистичная интерьерная съёмка премиального мебельного бренда, в высоком качестве, без текста, логотипов и водяных знаков.",
  },
  {
    id: "premium-product",
    group: "generation",
    title: "Премиальная карточка товара",
    subtitle:
      "Для мебели, декора, шкафов, кроватей, тумб и интерьерных предметов.",
    badge: "Товарное фото",
    icon: <Sofa className="h-5 w-5" />,
    prompt:
      "Преобразуй загруженное фото товара в премиальное рекламное изображение для мебельного бренда. Сохрани форму, пропорции, цвет, материал и ключевые детали товара. Улучши свет, резкость, тени, фон и общую дорогую атмосферу. Не искажай товар, не меняй конструкцию и не добавляй лишние элементы. Сделай результат подходящим для сайта, Instagram, каталога и рекламного баннера.",
  },
  {
    id: "premium-interior",
    group: "generation",
    title: "Премиальный интерьер",
    subtitle: "Сделать фото более дорогим, уютным и дизайнерским.",
    badge: "Интерьер",
    icon: <Building2 className="h-5 w-5" />,
    prompt:
      "Улучши загруженное фото интерьера и сделай его премиальным, уютным и дизайнерским. Сохрани основную планировку, мебель и пропорции комнаты. Улучши освещение, цветокоррекцию, материалы, глубину, тени и детализацию. Добавь ощущение дорогого современного интерьера, но без перегруза и без искажения реальных объектов.",
  },
  {
    id: "background-replace",
    group: "generation",
    title: "Заменить фон",
    subtitle: "Для фото товара, чтобы получить чистую дорогую подачу.",
    badge: "Фон",
    icon: <ImagePlus className="h-5 w-5" />,
    prompt:
      "Замени фон на загруженном фото на чистый, премиальный и визуально дорогой фон для рекламной карточки товара. Основной объект оставь без изменений: сохрани его форму, цвет, материал, пропорции и детали. Сделай реалистичные тени, мягкий студийный свет и аккуратную композицию. Результат должен выглядеть как профессиональная коммерческая фотография.",
  },
  {
    id: "instagram-cover",
    group: "generation",
    title: "Обложка для Instagram",
    subtitle: "Яркая рекламная картинка для Reels, поста или сторис.",
    badge: "SMM",
    icon: <Brush className="h-5 w-5" />,
    prompt:
      "Создай из загруженного фото яркую премиальную обложку для Instagram. Сохрани главный объект, сделай изображение более выразительным, дорогим и продающим. Улучши свет, контраст, фон и композицию. Оставь место для заголовка и рекламного текста. Стиль: премиальный мебельный бренд, современный дизайн, чистая композиция, высокая детализация.",
  },
  {
    id: "luxury-ad",
    group: "generation",
    title: "Рекламный баннер",
    subtitle: "Для сайта, акции, распродажи или презентации коллекции.",
    badge: "Реклама",
    icon: <Wand2 className="h-5 w-5" />,
    prompt:
      "На основе загруженного фото создай премиальный рекламный баннер для мебельного бренда. Сохрани основной товар без искажений. Сделай дорогой фон, выразительный свет, аккуратные тени и рекламную композицию. Добавь ощущение люкса, качества и высокой стоимости. Не добавляй лишний текст, если я отдельно не попрошу.",
  },
  {
    id: "quality-upscale",
    group: "generation",
    title: "Улучшить качество",
    subtitle: "Сделать фото чище, четче, светлее и профессиональнее.",
    badge: "Качество",
    icon: <Sparkles className="h-5 w-5" />,
    prompt:
      "Улучши качество загруженного изображения. Сделай фото более четким, чистым, светлым и профессиональным. Убери шум, грязные оттенки, лишнюю желтизну и мутность. Сохрани реальные цвета, форму объектов и детали. Результат должен выглядеть как качественная фотография для сайта и рекламы.",
  },

  {
    id: "edit-luxury-upgrade-short",
    group: "edit",
    title: "Сделай интерьер дороже",
    subtitle: "Короткая правка для усиления luxury-эффекта интерьера.",
    badge: "Правка",
    icon: <Sparkles className="h-5 w-5" />,
    prompt:
      "Сделай интерьер дороже: больше мягкой подсветки, натурального камня и дизайнерского света.",
  },
  {
    id: "edit-replace-black-marble",
    group: "edit",
    title: "Заменить чёрный мрамор",
    subtitle: "Отдельная правка для замены тёмного мрамора на светлый.",
    badge: "Материалы",
    icon: <Brush className="h-5 w-5" />,
    prompt: "Замени чёрный мрамор на светлый белый мрамор с серыми прожилками.",
  },
  {
    id: "edit-warmer-evening-light-short",
    group: "edit",
    title: "Сделай свет теплее",
    subtitle: "Короткая правка для более тёплой и вечерней атмосферы.",
    badge: "Свет",
    icon: <Sparkles className="h-5 w-5" />,
    prompt: "Сделай свет теплее и интерьер более вечерним, мебель не трогай.",
  },
  {
    id: "edit-burgundy-walls-short",
    group: "edit",
    title: "Сделай стены бордовыми",
    subtitle: "Быстрая правка цвета стен без изменения мебели.",
    badge: "Цвет стен",
    icon: <Brush className="h-5 w-5" />,
    prompt: "Сделай стены бордовыми, мебель не меняй.",
  },
  {
    id: "edit-burgundy-walls-detailed",
    group: "edit",
    title: "Бордовые стены — подробно",
    subtitle:
      "Подробный промпт, чтобы GPT менял только стены и сохранял мебель.",
    badge: "Детально",
    icon: <Building2 className="h-5 w-5" />,
    prompt:
      "Сохрани мебель и композицию. Измени только цвет стен на бордовый. Не меняй форму мебели, фасады, ручки, ножки, цвет и материал мебельного модуля. Сохрани реалистичные тени, свет, перспективу и премиальный интерьерный стиль.",
  },
  {
    id: "edit-evening-light-detailed",
    group: "edit",
    title: "Тёплый вечерний свет — подробно",
    subtitle:
      "Подробный промпт для мягкого вечернего света и luxury-атмосферы.",
    badge: "Освещение",
    icon: <Sparkles className="h-5 w-5" />,
    prompt:
      "Сохрани мебель и композицию. Сделай освещение более тёплым, мягким и вечерним. Добавь ощущение премиального luxury-интерьера: скрытая LED-подсветка, мягкие тени, дорогая атмосфера. Мебель не меняй.",
  },
  {
    id: "edit-premium-upgrade-detailed",
    group: "edit",
    title: "Сделай интерьер дороже — подробно",
    subtitle:
      "Подробный промпт для усиления премиальности без изменения товара.",
    badge: "Luxury boost",
    icon: <Wand2 className="h-5 w-5" />,
    prompt:
      "Сохрани мебельный модуль максимально точно. Сделай интерьер более дорогим и премиальным: натуральный камень, дерево, дизайнерский свет, мягкие шторы, тёплая подсветка, чистая композиция. Не добавляй текст и логотипы.",
  },
];

const GENERATION_PROMPTS = PROMPTS.filter(
  (item) => item.group === "generation",
);
const EDIT_PROMPTS = PROMPTS.filter((item) => item.group === "edit");

export default function AIStudioClient() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedHint, setCopiedHint] = useState<string | null>(null);

  const featuredPrompt = useMemo(() => GENERATION_PROMPTS[0], []);

  async function copyPromptAndOpen(card: PromptCard) {
    try {
      await navigator.clipboard.writeText(card.prompt);
      setCopiedId(card.id);

      window.open(CUSTOM_GPT_URL, "_blank", "noopener,noreferrer");

      setTimeout(() => {
        setCopiedId(null);
      }, 2500);
    } catch {
      window.open(CUSTOM_GPT_URL, "_blank", "noopener,noreferrer");
    }
  }

  async function copyOnly(card: PromptCard) {
    try {
      await navigator.clipboard.writeText(card.prompt);
      setCopiedId(card.id);

      setTimeout(() => {
        setCopiedId(null);
      }, 2500);
    } catch {
      setCopiedId(null);
    }
  }

  async function copyHintOnly(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedHint(text);

      setTimeout(() => {
        setCopiedHint(null);
      }, 2200);
    } catch {
      setCopiedHint(null);
    }
  }

  function renderCards(cards: PromptCard[]) {
    return (
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
          const isCopied = copiedId === card.id;

          return (
            <article
              key={card.id}
              className="group rounded-[1.7rem] border border-white/10 bg-white/[0.055] p-5 transition hover:border-[#d6b37a]/35 hover:bg-white/[0.08]"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#d6b37a]/20 bg-[#d6b37a]/10 px-3 py-1.5 text-xs font-medium text-[#f4d39a]">
                  {card.badge}
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#d6b37a] transition group-hover:bg-[#d6b37a]/15">
                  {card.icon}
                </div>
              </div>

              <h3 className="text-xl font-semibold tracking-[-0.02em]">
                {card.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-white/58">
                {card.subtitle}
              </p>

              <div className="mt-5 min-h-[178px] rounded-2xl border border-white/10 bg-black/18 p-4">
                <p className="line-clamp-7 text-sm leading-6 text-white/62">
                  {card.prompt}
                </p>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto]">
                <button
                  type="button"
                  onClick={() => copyPromptAndOpen(card)}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#d6b37a] px-4 py-3 text-sm font-semibold text-[#1b1209] transition hover:bg-[#e6c98d]"
                >
                  {isCopied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Скопировано
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Скопировать и открыть
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => copyOnly(card)}
                  className="inline-flex items-center justify-center rounded-2xl border border-white/12 bg-white/8 px-4 py-3 text-sm font-semibold text-white/75 transition hover:bg-white/12"
                >
                  Только копировать
                </button>
              </div>
            </article>
          );
        })}
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#0c0907] text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(199,151,89,0.28),transparent_34%),radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_28%),linear-gradient(180deg,#15100c_0%,#0c0907_58%,#0c0907_100%)]" />
        <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#c79759]/10 blur-3xl" />

        <div className="relative mx-auto flex max-w-7xl flex-col gap-12 px-5 py-10 sm:px-8 lg:px-10 lg:py-16">
          <header className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#d6b37a]/30 bg-white/10 shadow-lg shadow-black/20 backdrop-blur">
                <Sparkles className="h-5 w-5 text-[#d6b37a]" />
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.32em] text-[#d6b37a]">
                  Rich Visual Studio
                </p>
                <p className="text-xs text-white/55">Premium image workflows</p>
              </div>
            </div>

            <a
              href={CUSTOM_GPT_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-medium text-white/85 transition hover:border-[#d6b37a]/50 hover:bg-[#d6b37a]/15 sm:inline-flex"
            >
              Открыть AI Studio
            </a>
          </header>

          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d6b37a]/25 bg-[#d6b37a]/10 px-4 py-2 text-sm text-[#f4d39a]">
                <BadgeCheck className="h-4 w-4" />
                Готовые AI-сценарии для фото, интерьеров и рекламы
              </div>

              <h1 className="text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl lg:text-7xl">
                Встройте вашу мебель в премиальные интерьеры
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/68 sm:text-lg">
                Выберите сценарий, скопируйте профессиональный промпт и откройте
                AI Studio. Далее загрузите фото модуля, шкафа, кровати или
                интерьера и получите готовый визуал для сайта, Instagram,
                рекламы или каталога. После генерации можно отдельно выбрать
                правки: цвет стен, свет, мрамор, материалы и общую атмосферу.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => copyPromptAndOpen(featuredPrompt)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d6b37a] px-6 py-3.5 text-sm font-semibold text-[#1b1209] shadow-xl shadow-[#d6b37a]/20 transition hover:bg-[#e6c98d]"
                >
                  Скопировать промпт и открыть AI Studio
                  <ArrowRight className="h-4 w-4" />
                </button>

                <a
                  href="#generation-prompts"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white/85 transition hover:border-white/30 hover:bg-white/15"
                >
                  Смотреть сценарии
                </a>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <Upload className="mb-3 h-5 w-5 text-[#d6b37a]" />
                  <p className="text-sm font-semibold">Загрузите фото</p>
                  <p className="mt-1 text-xs leading-5 text-white/55">
                    Модуль, товар, интерьер, комната или референс.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <Copy className="mb-3 h-5 w-5 text-[#d6b37a]" />
                  <p className="text-sm font-semibold">Скопируйте промпт</p>
                  <p className="mt-1 text-xs leading-5 text-white/55">
                    Готовая инструкция уже собрана под нужный результат.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <ShieldCheck className="mb-3 h-5 w-5 text-[#d6b37a]" />
                  <p className="text-sm font-semibold">Правьте результат</p>
                  <p className="mt-1 text-xs leading-5 text-white/55">
                    Меняйте цвет стен, свет, мрамор и атмосферу отдельными
                    промптами.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-[#d6b37a]/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.07] p-5 shadow-2xl shadow-black/30 backdrop-blur-xl">
                <div className="rounded-[1.5rem] border border-white/10 bg-[#100c09] p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-[#d6b37a]">
                        Selected workflow
                      </p>
                      <h2 className="mt-2 text-2xl font-semibold">
                        {featuredPrompt.title}
                      </h2>
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d6b37a]/15 text-[#d6b37a]">
                      {featuredPrompt.icon}
                    </div>
                  </div>

                  <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                    <p className="text-sm leading-7 text-white/70">
                      {featuredPrompt.prompt}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => copyPromptAndOpen(featuredPrompt)}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-sm font-semibold text-[#15100c] transition hover:bg-[#f1eadf]"
                  >
                    {copiedId === featuredPrompt.id ? (
                      <>
                        <Check className="h-4 w-4" />
                        Промпт скопирован
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Скопировать и открыть
                      </>
                    )}
                  </button>

                  <p className="mt-4 text-center text-xs leading-5 text-white/45">
                    После открытия AI Studio вставьте промпт, загрузите фото и
                    отправьте сообщение.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.055] p-6 sm:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#d6b37a]">
                Quick edit hints
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                Подсказки для быстрых правок
              </h2>
            </div>

            <p className="max-w-2xl text-sm leading-7 text-white/55">
              Эти подсказки можно копировать отдельно после генерации, если
              нужно быстро изменить цвет стен, свет, мрамор или сделать интерьер
              дороже.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {QUICK_EDIT_HINTS.map((hint) => {
              const isCopied = copiedHint === hint;

              return (
                <button
                  key={hint}
                  type="button"
                  onClick={() => copyHintOnly(hint)}
                  className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/12 bg-black/20 px-4 py-3 text-left text-sm leading-6 text-white/78 transition hover:border-[#d6b37a]/35 hover:bg-white/10"
                >
                  {isCopied ? (
                    <Check className="h-4 w-4 shrink-0 text-[#d6b37a]" />
                  ) : (
                    <Copy className="h-4 w-4 shrink-0 text-[#d6b37a]" />
                  )}
                  <span className="whitespace-normal">{hint}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="generation-prompts"
        className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#d6b37a]">
              Generation workflows
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Сценарии генерации интерьеров и визуалов
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-7 text-white/55">
            Сначала пользователь выбирает один из этих сценариев генерации,
            копирует промпт, открывает AI Studio и создаёт базовый результат.
          </p>
        </div>

        {renderCards(GENERATION_PROMPTS)}
      </section>

      <section
        id="edit-prompts"
        className="mx-auto max-w-7xl px-5 py-2 sm:px-8 lg:px-10 lg:py-6"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#d6b37a]">
              Edit workflows
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Отдельные промпты для изменений и правок
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-7 text-white/55">
            После генерации можно использовать эти отдельные промпты для правок:
            стены, свет, мрамор, атмосфера, премиальность и общая подача.
          </p>
        </div>

        {renderCards(EDIT_PROMPTS)}
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.055] p-6 sm:p-8">
          <h2 className="text-2xl font-semibold tracking-[-0.03em]">
            Как пользоваться
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-5">
            {[
              "Выберите сценарий генерации",
              "Нажмите «Скопировать и открыть»",
              "В AI Studio загрузите фото",
              "Вставьте промпт и получите базовый результат",
              "Для правок выберите отдельный промпт изменения и отправьте его в том же чате",
            ].map((text, index) => (
              <div
                key={text}
                className="rounded-2xl border border-white/10 bg-black/16 p-4"
              >
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#d6b37a] text-sm font-bold text-[#1b1209]">
                  {index + 1}
                </div>

                <p className="text-sm font-medium leading-6 text-white/78">
                  {text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-[#d6b37a]/15 bg-[#d6b37a]/8 p-4 text-sm leading-7 text-white/70">
            Пример логики для пользователя: сначала он выбирает{" "}
            <span className="font-semibold text-white">
              «Модуль в премиальном интерьере»
            </span>
            , генерирует базовую сцену, а потом отдельно копирует один из
            промптов правки, например{" "}
            <span className="font-semibold text-white">
              «Сделай стены бордовыми»
            </span>{" "}
            или{" "}
            <span className="font-semibold text-white">
              «Сделай свет теплее»
            </span>
            .
          </div>
        </div>
      </section>
    </main>
  );
}
