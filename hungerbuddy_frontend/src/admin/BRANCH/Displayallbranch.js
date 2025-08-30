import { makeStyles } from "@mui/styles";
import { Button, Grid, TextField } from "@mui/material";
// import { makeStyles } from "@mui/styles";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
// import img1 from "../../assets/fast-food.png";
import { useState } from "react";
 import { getData, getTime, postData } from "../../services/fetchnodeservices";
import MaterialTable from "@material-table/core";
import { useEffect } from "react";
// import { getData } from "../services/fetchnodeservices";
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
    const [BranchList,setBranchList]=useState([]);

     var classes = useStyle();
     const fetchAllBranch=async()=>{
        var response=await getData('category/fetch_all_branch')
       setBranchList(response.data)
     }
   useEffect(function(){
    fetchAllBranch()


   },[])

  const Displayallbranch=()=>{
      return (
    <div className={classes.root}>
      <div className={classes.box}>
      
            <div className={classes.heading}>
              <div className={classes.titleBox}>
                <div className={classes.titleStyle}>HungerBuddy</div>
                <div className={classes.subTitleStyle}>ShowAll </div>
              </div>
            </div>
            
  
        <MaterialTable
      title="List of all Branchs"
      columns={[   
        { title: 'Branchid', field: 'Branchid' },
        { title: 'BranchName', field: 'BranchName' },
        { title: 'Birth address', field: 'address', },
        { title: 'city state', field: 'city/state', },
        { title: 'emailid', field: 'emailid', },
        { title: 'ContactNumber', field: 'ContactNumber', },
        { title: 'Contactperson', field: 'Contactperson', },
        {
          title: 'latlong',
          field: 'latlong',
          lookup: { 34: 'İstanbul', 63: 'Şanlıurfa' },
        },
      ]}

      data={BranchList   }
    />
  </div>


            </div>
           
          
          )
        }
          return(<div>
            {Displayallbranch() }
          </div>)
}