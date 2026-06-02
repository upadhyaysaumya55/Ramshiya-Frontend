function SectionHeading({ subtitle, title }) {
  return (
    <div className="text-center mb-20">

      <p className="text-blue-400 uppercase tracking-[5px] mb-4">
        {subtitle}
      </p>

      <h2 className="text-4xl md:text-6xl font-bold leading-tight">
        {title}
      </h2>

    </div>
  )
}

export default SectionHeading