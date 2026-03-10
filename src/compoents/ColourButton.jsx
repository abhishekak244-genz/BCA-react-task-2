function ColourButton({ color, setColor }) {
  return (
    <button
      className="btn text-white"
      style={{
        backgroundColor: color,
        minWidth: "100px"
      }}
      onClick={() => setColor(color)}
    >
      {color}
    </button>
  )
}

export default ColourButton