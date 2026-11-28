type SectionHeaderProps = {
  title: string
}

const SectionHeader = ({ title }: SectionHeaderProps) => (
  <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-gray-100">{title}</h2>
)

export default SectionHeader
