
interface Props{
  title: string;
  description?: string;
}

export const CustomJumbotron = ({title, description}:Props) => {
  return (
    <div className="text-center mb-15">
      <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
        {title}
      </h1>
      {description && <p className="text-gray-600 text-lg">{description}</p>}
    </div>
  )
}
