import FAQDetails from "./FAQDetails"
import { useState } from 'react'

function SekcjaFAQ({data}) {

     const [expandedId, setExpandedId] = useState(null)

  return (
    <div>
      {data.map(row => (
        <FAQDetails
          key={row.id}
          data={row}
          isExpanded={expandedId === row.id}
          onToggle={() => setExpandedId(expandedId === row.id ? null : row.id)}
        />
      ))}
    </div>
  )
}

export default SekcjaFAQ
