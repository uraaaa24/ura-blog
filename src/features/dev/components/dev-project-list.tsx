'use client'

import { devProjects } from '../constants/dev-projects'
import { markDevProjectAsRead, useReadDevProjectKeys } from '../stores/read-dev-projects'
import List from '@/components/ui/list'
import ListItem from '@/components/ui/list-item'

const DevProjectList = () => {
  const readProjectKeys = useReadDevProjectKeys()

  if (devProjects.length === 0) {
    return <p className="text-gray-600 dark:text-gray-400">No projects yet.</p>
  }

  return (
    <List>
      {devProjects.map((project) => (
        <li key={project.id}>
          <ListItem
            href={project.href}
            title={project.title}
            headingLevel="h2"
            thumbnail={project.thumbnail}
            thumbnailFit="cover"
            isRead={readProjectKeys.has(project.id)}
            onClick={() => markDevProjectAsRead(project.id)}
            meta={<p>{project.description}</p>}
          />
        </li>
      ))}
    </List>
  )
}

export default DevProjectList
