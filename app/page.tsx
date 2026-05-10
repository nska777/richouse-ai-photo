import AIStudioClient from "./ai-studio/AIStudioClient";

export const metadata = {
  title: "RichHouse AI Photo Studio — премиальная обработка фото",
  description:
    "AI-студия для генерации и обработки премиальных изображений мебели, интерьеров и рекламных креативов.",
};

export default function Home() {
  return <AIStudioClient />;
}
