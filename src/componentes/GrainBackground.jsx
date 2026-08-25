const GrainBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">

      {/* Blue → white gradient */}
      <div className="absolute inset-0 bg-linear-to-b from-[#51E2F5] via-[#9BEAF2] to-white" />

      {/* Grain texture */}
      <div className="absolute inset-0 opacity-100 grain" />

    </div>
  )
}

export default GrainBackground