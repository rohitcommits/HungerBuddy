import { Button, Grid, TextField } from "@mui/material";
import { makeStyles } from "@mui/styles";
import { useState } from "react";
import { getDate, getTime, postData } from "../../services/fetchnodeservices";
const useStyle = makeStyles(() => ({
  root: {
    display: "flex",
    backgroundColor: "#fff ",
    justifyContent: "center",
    width: "100%",
    height: "100vh",
  },
  box: {
    width: "700px",
    height: "500px",

    border: "0.7px solid hsla(321, 41%, 24%, 1)",

    borderRadius: "5px",
  },
  heading: {
    height: "60px",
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
    // padding: 5,
  },
}));
export default function CategoryInterface() {
  var classes = useStyle();

  const [Address, setAddress] = useState("");
  const [ContactNumber, setContactNumber] = useState("");
  const [Contactperson, setContactperson] = useState("");
  const [Email, setEmail] = useState("");
  const [Latlong, setLatlong] = useState("");
  const [BranchName, setBranchName] = useState("");
  // const [Branchid, setBranchId] = useState("");
  const [city, setcity] = useState("");
  const [state, setstate] = useState("");

const [error,setError]=useState({})
const handleError=(label,message)=>{

  setError((prev)=>({...prev,[label]:message}))

}
const validation=()=>{
  var isError = false
if(BranchName.length==0){
  setError((prev)=>({...prev,'BranchName':'plz Input Branch Name....'}))
  isError=true
}
if(Latlong.length==0){
  setError((prev)=>({...prev,'Latlong':'plz Input Latitude and Longitude ....'}))
  isError=true
}
if(Address.length==0){
  setError((prev)=>({...prev,'Address':'plz Input Address ....'}))
  isError=true
}
if(Contactperson.length==0){
  setError((prev)=>({...prev,'Contactperson':'plz Input Contactperson ....'}))
  isError=true
}
if(ContactNumber.length==0){
  setError((prev)=>({...prev,'ContactNumber':'plz Input ContactNumber ....'}))
  isError=true
}
if(Email.length==0){
  setError((prev)=>({...prev,'Email':'plz Input Email ....'}))
  isError=true
}
return isError
}  


  const handleClick = async () => {
    var  err=validation()
    if(err==false){
    
  var body={Createddata:getDate(),Createdtime:getTime(),userid:1234,BranchName:BranchName,Latlong:Latlong,city:city,state:state,Email:Email,Address:Address,Contactperson:Contactperson,ContactNumber:ContactNumber}

    var response = await postData("category/submit_branch", body);
    alert(response.status);
  };
  }
  return (
    <div className={classes.root}>
      <div className={classes.box}>
        <Grid container spacing={1}>
          <Grid size={12}>
            <div className={classes.heading}>
              <div className={classes.titleBox}>
                <div className={classes.titleStyle}>HungerBuddy</div>
                <div className={classes.subTitleStyle}>New Branch </div>
              </div>
            </div>
          </Grid>

          <Grid size={6}>
            <div style={{ padding: "0px 5px 0px 5px" }}>
              <TextField
                onChange={(e) => setBranchName(e.target.value)}
                label="BranchName "
                fullWidth
                helperText={error?.BranchName}
                onFocus={()=>handleError('BranchName',null)}
                error={error?.BranchName}
              />
            </div>
          </Grid>

          <Grid size={6}>
            <div style={{ padding: "0px 5px 0px 5px" }}>
              <TextField
                onChange={(e) => setLatlong(e.target.value)}
                label="Latlong"
                fullWidth
                helperText={error?.Latlong}
                onFocus={()=>handleError('Latlong',null)}
                error={error?.Latlong}
              />
            </div>
          </Grid>
          <Grid size={12}>
            <div style={{ padding: "0px 5px 0px 5px" }}>
              <TextField
                onChange={(e) => setAddress(e.target.value)}
                label="Address "
                fullWidth
                                helperText={error?.Address}
                onFocus={()=>handleError('Address',null)}
                error={error?.Address}
              />
            </div>
          </Grid>

          <Grid size={6}>
            <div style={{ padding: "0px 5px 0px 5px" }}>
              <TextField
                onChange={(e) => setcity(e.target.value)}
                label="City"
                fullWidth
              />
            </div>
          </Grid>
          <Grid size={6}>
            <div style={{ padding: "0px 5px 0px 5px" }}>
              <TextField
                onChange={(e) => setstate(e.target.value)}
                label="State "
                fullWidth
              />
            </div>
          </Grid>

          <Grid size={6}>
            <div style={{ padding: "0px 5px 0px 5px" }}>
              <TextField
                onChange={(e) => setContactNumber(e.target.value)}
                label="ContactNumber "
                fullWidth
                helperText={error?.ContactNumber}
                onFocus={()=>handleError('ContactNumber',null)}
                error={error?.ContactNumber}
              />
            </div>
          </Grid>
          <Grid size={6}>
            <div style={{ padding: "0px 5px 0px 5px" }}>
              <TextField
                onChange={(e) => setContactperson(e.target.value)}
                label="Contactperson"
                fullWidth
                helperText={error?.Contactperson}
                onFocus={()=>handleError('Contactperson',null)}
                error={error?.Contactperson}
              />
            </div>
          </Grid>
          <Grid size={12}>
            <div style={{ padding: "0px 5px 0px 5px" }}>
              <TextField
                onChange={(e) => setEmail(e.target.value)}
                label="Email... "
                fullWidth
                helperText={error?.Email}
                onFocus={()=>handleError('Email',null)}
                error={error?.Email}
              />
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
