import { notFound } from "next/navigation";
import { resources } from "@/lib/resources";
import ResourceManager from "@/components/admin/ResourceManager";
import SingletonEditor from "@/components/admin/SingletonEditor";

export default function ResourcePage({ params }: { params: { resource: string } }) {
  const resource = resources[params.resource];
  if (!resource) return notFound();

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">{resource.label}</h1>
      <p className="mt-2 text-muted">{resource.description}</p>
      <div className="mt-8">
        {resource.singleton ? <SingletonEditor resource={resource} /> : <ResourceManager resource={resource} />}
      </div>
    </div>
  );
}
