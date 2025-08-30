import { Button, Grid, TextField } from "@mui/material";
import { makeStyles } from "@mui/styles";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import img1 from "../../assets/fast-food.png";
import { useState } from "react";
import { getDate, getTime, postData } from "../../services/fetchnodeservices";

const useStyle = makeStyles(() => ({
  root: {
    display: "flex",
    backgroundColor: "#fff ",
    justifyContent: "center",
    width: "100%",
    height: "100%",
  },
  box: {
    width: "500px",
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
export default function CategoryInterface() {
  var classes = useStyle();
  const [Branchid, setBranchId] = useState("");
  const [categoryName, setCategoryName] = useState("");
  const [CategoryIcon, setCategoryIcon] = useState({
    bytes: "",
    fileName: img1,
  });
const validation=()=>{
    
  var iserror=false
  if(categoryName.length==0){
      
setError((prev)=>({...prev,'categoryname':'pls Input category Name....'}))
iserror=true
  }
  if(CategoryIcon.bytes.length==0){
    setError((prev)=>({...prev,'fileError':'pls upload category icon....'}))
iserror=true
  }
  return iserror
}

  const [error,setError]=useState({fileError:null})
  const handleError=(label,message)=>{
   setError((prev)=>({...prev,[label]:message}))

  }
  const handleClick = async () => {
     var err=validation()
    if(err==false){

    const formData = new FormData();
    formData.append("branchid", Branchid);
    formData.append("categoryname", categoryName);
    formData.append("CategoryIcon", CategoryIcon.bytes);
    formData.append("Createddata", getDate());
    formData.append("Createdtime", getTime());
    formData.append("userid", "xxxxxx");
    //   var body={categoryName:categoryName,categoryid:CategoryIcon}
    var response = await postData("category/submit_category", formData);
    alert(response.status);
  };
};

  const handleChange = (e) => {
    setCategoryIcon({
      bytes: e.target.files[0],
      fileName: URL.createObjectURL(e.target.files[0]),
    });
    setError((prev)=>({...prev,'fileError':null}))
  
  };

  return (
    <div className={classes.root}>
      <div className={classes.box}>
        <Grid container spacing={1}>
<Grid size={12}>
            <div className={classes.heading}>
              <div className={classes.titleBox}>
                <div className={classes.titleStyle}>HungerBuddy</div>
                <div className={classes.subTitleStyle}>New Food Category</div>
              </div>
            </div>
          </Grid>
          <Grid size={12}>
            <div style={{ padding: "0px 5px 0px 5px" }}>
              <TextField
                onChange={(e) => setBranchId(e.target.value)}
                label="Branch Name"
                fullWidth

                
              />
            </div>
          </Grid>
          <Grid size={12}>
            <div style={{ padding: "0px 5px 0px 5px" }}>
              <TextField
                onChange={(e) => setCategoryName(e.target.value)}
                label="CategoryName "
                fullWidth
                error={error.categoryname}
                helperText={error?.categoryname}

             onFocus={()=>handleError('categoryname','')}
              />
            </div>
          </Grid>
          <Grid size={6}>
            <div style={{ padding: "0px 5px" }}>
              <Button
                endIcon={<CloudUploadIcon />}
                component="label"
                fullWidth
                variant="contained"
                                style={{ background: "hsla(321, 32%, 37%, 1.00)" }}
              >
                Category Icon
                <input type="file" onChange={handleChange} hidden multiple />
              </Button>
            </div>
          </Grid>

          <Grid size={6}  style={{ display: "flex", alignItems:'center',  flexDirection:'column' }}>
            <div style={{ padding: "0px 5px 0px 5px" }}>
              <img src={CategoryIcon.fileName} width={40} height={40} alt="" />
            </div>
              <div style={{color:'#d32f2f',fontFamily: "Roboto,Helvetica,Arial,sans-serif",fontWeight:400,fontSize:'0.75rem',lineHeight:'1.66rem'}}>
              {error?.fileError==null?'':error.fileError}
                                      </div>

          </Grid>

          <Grid size={6}>
            <div style={{ padding: "0px 5px 0px 5px" }}>
              <Button
                onClick={handleClick}
                variant="contained"
                                style={{ background: "hsla(321, 32%, 37%, 1.00)" }}
                fullWidth
              >
                Save
              </Button>
            </div>
          </Grid>
          <Grid size={6}>
            <div style={{ padding: "0px 5px 0px 5px" }}>
              <Button
                onClick={handleClick}
                variant="contained"
                                style={{ background: "hsla(321, 32%, 37%, 1.00)" }}
                fullWidth
              >
                Clear
              </Button>
            </div>
          </Grid>
        </Grid>
      </div>
    </div>
  );
}
