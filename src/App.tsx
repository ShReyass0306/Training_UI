import React from 'react'
import SelectableGroup from './Day 1/Coumpound'
import ProductTable from "./Day_2/ProductTable"
import PaginationTable from "./Day_3/PaginationTable"
function App() {
  return (
    <div>
       {/* <SelectableGroup/> */}
       {/* <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Choose a Plan
      </Typography>

      <SelectableGroup defaultValue="pro">
        <SelectableGroup.Item id="basic" title="Basic" description="Perfect for individuals." />
        <SelectableGroup.Item id="pro" title="Pro" description="Best for small teams." />
        <SelectableGroup.Item id="enterprise" title="Enterprise" description="Custom solutions." />
      </SelectableGroup>
    </Box> */}
       <PaginationTable/>
    </div>
  )
}

export default App