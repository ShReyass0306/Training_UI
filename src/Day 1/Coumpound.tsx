import React, { createContext, useState, useContext, type ReactNode } from "react";
import { CardContent, Typography, Box, Paper } from "@material-ui/core";

type SelectableContextProps = {
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const SelectableContext = createContext<SelectableContextProps | undefined>(undefined);

// Parent Component
type SelectableGroupProps = {
  children: ReactNode;
  defaultValue?: string;
}

function SelectableGroup({ children, defaultValue }: SelectableGroupProps) {
  const [selectedId, setSelectedId] = useState<string | null>(defaultValue || null);
  const onSelect = (id: string) => setSelectedId(id);

  return (
    <SelectableContext.Provider value={{ selectedId, onSelect }}>
      <Box style={{ display: "flex", flexWrap: "wrap" }}>{children}</Box>
    </SelectableContext.Provider>
  );
}

// Child Component
interface ItemProps {
  id: string;
  title: string;
  description: string;
}

export function SelectableItem({ id, title, description }: ItemProps) {
  const context = useContext(SelectableContext);
  
  if (!context) {
    throw new Error("SelectableItem must be used within a SelectableGroup");
  }

  const isSelected = context.selectedId === id;

  return (
    <Paper 
      elevation={isSelected ? 10 : 3} 
      // This 'aria-selected' is what the test looks for
      aria-selected={isSelected} 
      onClick={() => context.onSelect(id)}
      style={{ 
        border: isSelected ? "2px solid #3f51b5" : "2px solid transparent",
        margin: "8px",
        cursor: "pointer"
      }}
    >
      <Box padding={1} width={150}>
        <CardContent>
          <Typography variant="h6">{title}</Typography>
          <Typography variant="body2" color="secondary">
            {description}
          </Typography>
        </CardContent>
      </Box>
    </Paper>
  );
}

SelectableGroup.Item = SelectableItem;
export default SelectableGroup;