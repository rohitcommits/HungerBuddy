import { makeStyles } from "@mui/styles";
import { Button, Grid, TextField } from "@mui/material";
// import { makeStyles } from "@mui/styles";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
// import img1 from "../../assets/fast-food.png";
import { useState } from "react";
// import { getDate, getTime, postData } from "../../services/fetchnodeservices";
import MaterialTable from "@material-table/core";
import { useEffect } from "react";
import { getData } from "../services/fetchnodeservices";
const useStyle = makeStyles(() => ({
    
  root: {
    display: "flex",
    backgroundColor: "#fff ",
    justifyContent: "center",
    width: "100%",
    height: "100%",
    flexDirection:"column"
  },
  box: {
    width: "90%",
    height: "auto",
    border: "0.7px solid hsla(321,41% , 24%,1)",
    borderRadius: "5px",
  },
  heading: {
    height: "100px",
    width: "100%",
    border: "2px solid #000",
    background:
      "linear-gradient(90deg, hsla(321, 41%, 24%, 1) 0%, hsla(330, 53%, 77%, 1) 100%)",


    borderTopLeftRadius: "5px",
    borderTopRightRadius: "5px",
  },
  titleStyle: {
    fontWeight: "bold",
    fontSize: 24,
    color: "#fff",
  },
  subTitleStyle: {
    fontWeight: 700,
    fontSize: 16,
    color: "#fff",
  },
  titleBox: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    width: "30%",
    padding: 5,
  },
  
}));
export default function DisplayAll() {
    const [CategoryList,setCategoryList]=useState([]);

     var classes = useStyle();
     const fetchAllCategory=async()=>{
        var response=await getData('category/fetch_all_category')
       setCategoryList(response.data)
     }
   useEffect(function(){
    fetchAllCategory()


   },[])

  const displayCategory=()=>{
      return (
    <div className={classes.root}>
      <div className={classes.box}>
      
            <div className={classes.heading}>
              <div className={classes.titleBox}>
                <div className={classes.titleStyle}>HungerBuddy</div>
                <div className={classes.subTitleStyle}>New Food Category</div>
              </div>
            </div>
            
  
        <MaterialTable
      title="List of all categorys"
      columns={[
        { title: 'categoryid', field: 'categoryid' },
        { title: 'categoryname', field: 'categoryname' },
        { title: 'Birth categoryicon', field: 'categoryicon', type: 'image' },
        {
          title: 'branchid',
          field: 'branchid',
          lookup: { 34: 'İstanbul', 63: 'Şanlıurfa' },
        },
      ]}

      data={CategoryList   }
    />
  </div>


            </div>
           
          
          )
        }
          return(<div>
            {displayCategory() }
          </div>)
}