function PrimaryButton({ text }) {
  return (
    <button className="bg-blue-600 hover:bg-blue-700 transition duration-300 px-8 py-4 rounded-full text-white font-semibold shadow-lg shadow-blue-500/30">
      {text}
    </button>
  )
}

export default PrimaryButton