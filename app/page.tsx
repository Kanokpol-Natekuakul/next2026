import Card from "@/components/Card";
import Image from "next/image";
import { supabase } from "@/libs/supabase";

const items = [
  { imgUrl: "/images/image.png", title: "Captain", description: "So Smart" },
  // { imgUrl: "/images/card-image.jpg", title: "Iron Man", description: "Genius Billionaire" },
  // { imgUrl: "/images/card-image.jpg", title: "Thor", description: "God of Thunder" },
];

export default async function Home() {
  const { data, error } = await supabase.from('albums').select('*')
  console.log('data:', data, 'error:', error)
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Hello world!</h1>
      <Image
        src="/images/image.png"
        alt="Hero Image"
        width={204}
        height={146}
        className="rounded-lg mb-6"
      />
      <div className="flex flex-wrap gap-4">
        {items.map((item) => (
          <Card key={item.title} {...item} />
        ))}
      </div>
    </div>
  );
}
