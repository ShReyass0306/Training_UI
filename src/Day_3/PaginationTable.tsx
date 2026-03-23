import React, { useEffect, useState } from "react";
import { type Product } from "../types/Products";
import { 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Paper, Typography, TablePagination, TextField, Button, 
  Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Tooltip 
} from "@mui/material";
import { Edit as EditIcon, Delete as DeleteIcon, Add as AddIcon } from "@mui/icons-material";
import { makeStyles } from "@mui/styles";

const useStyles = makeStyles({
  tableContainer: { marginTop: "5px", boxShadow: "0px 4px 20px rgba(0,0,0,0.1)" },
  headerCell: { backgroundColor: "#113962ff", color: "#ffffff !important", fontWeight: "bold !important" },
  row: { "&:nth-of-type(even)": { backgroundColor: "#f5f5f5" } },
  titleSection: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px" },
  headerActions: { display: "flex", alignItems: "center", gap: "15px" }
});

function PaginationTable() {
  const classes = useStyles();
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  
  // Dialog States
  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  
  // Data States
  const [newProduct, setNewProduct] = useState<Partial<Product>>({ name: "", description: "", price: 0 });
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/products");
      const data = await res.json();
      if (Array.isArray(data)) setProducts(data);
    } catch (err) { console.error("Fetch error:", err); }
  };

  const handleAddProduct = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProduct),
      });
      if (res.ok) {
        fetchProducts();
        setOpenAdd(false);
        setNewProduct({ name: "", description: "", price: 0 });
      }
    } catch (err) { console.error(err); }
  };

  // --- EDIT LOGIC START ---
  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product);
    setOpenEdit(true);
  };

  const handleUpdateProduct = async () => {
    if (!editingProduct) return;
    try {
      const res = await fetch(`http://localhost:3000/api/products/${editingProduct.id}`, {
        method: "PUT", // or "PATCH" depending on your API
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingProduct),
      });
      if (res.ok) {
        fetchProducts();
        setOpenEdit(false);
        setEditingProduct(null);
      }
    } catch (err) { console.error("Update error:", err); }
  };
  // --- EDIT LOGIC END ---

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        const res = await fetch(`http://localhost:3000/api/products/${id}`, { method: "DELETE" });
        if (res.ok) fetchProducts();
      } catch (err) { console.error("Delete failed:", err); }
    }
  };

  const filteredProducts = products.filter((p) => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const visibleRows = filteredProducts.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Paper className={classes.tableContainer}>
      <div className={classes.titleSection}>
        <Typography variant="h6">Product Management</Typography>
        <div className={classes.headerActions}>
          <TextField 
            size="small" 
            placeholder="Search..." 
            value={searchTerm} 
            onChange={(e) => { setSearchTerm(e.target.value); setPage(0); }}
          />
          <Button variant="contained" color="success" startIcon={<AddIcon />} onClick={() => setOpenAdd(true)}>
            Add Product
          </Button>
        </div>
      </div>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell className={classes.headerCell}>ID</TableCell>
              <TableCell className={classes.headerCell}>Name</TableCell>
              <TableCell className={classes.headerCell}>Description</TableCell>
              <TableCell className={classes.headerCell} align="right">Price</TableCell>
              <TableCell className={classes.headerCell} align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {visibleRows.map((row) => (
              <TableRow key={row.id} className={classes.row}>
                <TableCell>{row.id}</TableCell>
                <TableCell><strong>{row.name}</strong></TableCell>
                <TableCell>{row.description}</TableCell>
                <TableCell align="right">₹{Number(row.price).toFixed(2)}</TableCell>
                <TableCell align="center">
                  <Tooltip title="Edit">
                    <IconButton color="primary" aria-label={`edit-${row.id}`} onClick={() => handleOpenEdit(row)}>
                      <EditIcon />
                    </IconButton>
                  </Tooltip>
                  <IconButton color="error" aria-label={`delete-${row.id}`} onClick={() => handleDelete(row.id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

 <TablePagination
  rowsPerPageOptions={[5, 10]} 
  component="div"
  count={filteredProducts.length}
  rowsPerPage={rowsPerPage}
  page={page}
  onPageChange={(_, newPage) => setPage(newPage)}
  onRowsPerPageChange={(e) => {
    setRowsPerPage(parseInt(e.target.value, 10));
    setPage(0); // Reset to first page when changing view limit
  }}
/>

      {/* ADD DIALOG */}
      <Dialog open={openAdd} onClose={() => setOpenAdd(false)} fullWidth maxWidth="sm">
        <DialogTitle>Add New Product</DialogTitle>
        <DialogContent>
          <TextField fullWidth label="Name" margin="normal" 
            onChange={(e) => setNewProduct({...newProduct, name: e.target.value})} />
          <TextField fullWidth label="Description" margin="normal" multiline rows={3}
            onChange={(e) => setNewProduct({...newProduct, description: e.target.value})} />
          <TextField fullWidth label="Price" margin="normal" type="number" 
            onChange={(e) => setNewProduct({...newProduct, price: parseFloat(e.target.value)})} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAdd(false)}>Cancel</Button>
          <Button onClick={handleAddProduct} variant="contained" color="success">Create</Button>
        </DialogActions>
      </Dialog>

      {/* EDIT DIALOG */}
      <Dialog open={openEdit} onClose={() => setOpenEdit(false)} fullWidth maxWidth="sm">
        <DialogTitle>Edit Product</DialogTitle>
        <DialogContent>
          {editingProduct && (
            <>
              <TextField fullWidth label="Name" margin="normal" value={editingProduct.name}
                onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})} />
              <TextField fullWidth label="Description" margin="normal" multiline rows={3} value={editingProduct.description}
                onChange={(e) => setEditingProduct({...editingProduct, description: e.target.value})} />
              <TextField fullWidth label="Price" margin="normal" type="number" value={editingProduct.price}
                onChange={(e) => setEditingProduct({...editingProduct, price: parseFloat(e.target.value)})} />
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEdit(false)}>Cancel</Button>
          <Button onClick={handleUpdateProduct} variant="contained" color="primary">Update</Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
}

export default PaginationTable;