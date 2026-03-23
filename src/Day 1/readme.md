 Compound Component 
 A compound comnponent is a pattern where multiple components work together under a parent component.
 The parent manages shared state usiing React context and child component consume state.
 -It is a pattern in which component work together , they are dependent on each other through shared state.
 -it gives freedom or access to control behaviour of nested component.
 - Using this , user can change strucutre of component 

# SelectableGroup Component

A simple React component that provides a "context-based selection mechanism" for grouping items.  
It uses React Context to manage the currently selected item and allows child components to access and update the selection state.

---

##  Features
- Context-based state management for selected items.
- Easy-to-use parent (`SelectableGroup`) and child (`SelectableItem`) components.
- Flexible layout using Material-UI components (`Box`, `Paper`, `CardContent`, `Typography`).
- Supports default selected value.

