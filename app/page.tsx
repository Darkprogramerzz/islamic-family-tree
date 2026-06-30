import { getPerson } from "@/src/lib/people";
export default function Home() {
    
  const person = getPerson("P001");
  return (
    <main className="p-10">
      <h1 className="text-4xl font-bold">
        Islamic Family Tree Project
      </h1>

      <p className="mt-4">
        Interactive genealogy of the family of Prophet Muhammad ﷺ
      </p>
      <div>
        <h1>{person?.name}</h1>
        <p>{person?.birthYear}</p>
    </div>
    </main>
  );
}



