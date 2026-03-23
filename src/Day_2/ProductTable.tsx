import React, { useEffect, useState } from "react";
import { type Product } from '../types/Products'
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
} from "@mui/material";
import { makeStyles } from "@mui/styles";



// Custom styles using makeStyles
const useStyles = makeStyles({
  tableContainer: {
    marginTop: "5px",
    boxShadow: "0px 4px 20px rgba(0,0,0,0.1)",
  },
  headerCell: {
    backgroundColor: "#113962ff",
    color: "#ffffff !important",
    fontWeight: "bold !important",
  },
  row: {
    "&:nth-of-type(even)": {
      backgroundColor: "#f5f5f5",
    },
  },
});

function ProductTable() {
  const classes = useStyles();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
       
      });
  }, []);

  return (
    <TableContainer component={Paper} className={classes.tableContainer}>
      <Typography variant="h6" >
        Product Management
      </Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell className={classes.headerCell}>ID</TableCell>
            <TableCell className={classes.headerCell}>Product Name</TableCell>
            <TableCell className={classes.headerCell}>Description</TableCell>
            <TableCell className={classes.headerCell} align="right">
              ₹ Price
            </TableCell>
            <TableCell className={classes.headerCell} align="right">
              Rating
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id} className={classes.row}>
              <TableCell>{product.id}</TableCell>
              <TableCell>{product.name}</TableCell>
              <TableCell>{product.description}</TableCell>
              <TableCell align="right">{product.price.toFixed(2)}</TableCell>
              <TableCell align="right">{product.rating}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default ProductTable;
