function PageBanner({ title, image }) {
  return (
    <section
      className="relative h-[70vh] flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${image})` }}
    >

      <div className="absolute inset-0 bg-slate-950/70"></div>

      <div className="relative z-10 text-center px-6">

        <h1 className="text-5xl md:text-7xl font-bold">
          {title}
        </h1>

      </div>

    </section>
  )
}

export default PageBanner