import { notFound } from 'next/navigation'
import { getPortfolioData } from '@/lib/store'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ProjectForm } from '@/components/admin/project-form'

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const { projects } = await getPortfolioData()
  const project = projects.find((p) => p.id === id)
  if (!project) notFound()

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <p className="eyebrow text-accent">EDIT</p>
        <h1 className="mt-2 font-heading text-3xl font-bold">{project.title}</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Project Details</CardTitle>
        </CardHeader>
        <CardContent>
          <ProjectForm project={project} />
        </CardContent>
      </Card>
    </div>
  )
}
