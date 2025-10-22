function FAQDetails({ data, isExpanded, onToggle }) {
  return (
    <div onClick={onToggle} style={{ cursor: 'pointer' }}>
      <p>{isExpanded ? "Zwinięte" : "Rozwinięte"} {data.question}</p>
      <p hidden={!isExpanded}>{data.answer}</p>
    </div>
  )
}

export default FAQDetails