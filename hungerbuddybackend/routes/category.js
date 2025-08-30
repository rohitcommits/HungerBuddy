var express = require("express");
var router = express.Router();
var upload = require("./multer");
var pool = require("./pool");

/* GET home page. */
router.post(
  "/submit_category",
  upload.single("CategoryIcon"),
  function (req, res, next) {
    
    try {
      pool.query(
        "insert into foodcategory(categoryname, categoryicon, createdate, createtime, userid, branchid) values(?,?,?,?,?,?)",
        [
          req.body.categoryname,
          req.file.filename   ,
          req.body.Createddata,
          req.body.Createdtime,
          req.body.userid,
          req.body.branchid,
        ]
      ),
        function (error, result) {
          if (error) {
            console.log(error);
            res.status(500).json({
              status: false,
              message: "database Error please contect backendteam",
            });
          } else {
            res.status(200).json({
              status: true,
              message: "Category Submitted successfully...",
            });
          }
        };
    } catch (e) {
      console.log(e);
      res.status(500).json({
        status: false,
        message: "database  Error please contect backendteam",
      });
    }
  }
);
router.post("/submit_branch",function (req, res, next) {
    console.log(req.body)
    try {
      pool.query(
        "insert into branch(BranchName, address, latlong, city, state, emailid, ContactNumber, Contactperson, createddate, createdtime, userid) values(?,?,?,?,?,?,?,?,?,?,?)",
        [
          
          req.body.BranchName,
          req.body.Address,
          req.body.Latlong,
          req.body.city,
          req.body.state,
          req.body.Email,
          req.body.ContactNumber,
          req.body.Contactperson,
          req.body.Createddata,
          req.body.Createdtime,
          req.body.userid,
          
        ] ),
        function (error, result) {
          if (error) {
            console.log(res.body);
            res.status(500).json({
              status: false,
              message: "database Error please contect backendteam",
            });
          } else {
            res.status(200).json({
              status: true,
              message: "Category Submitted successfully...",
            });
          }
        };
    } catch (e) {
      console.log(e);
      res.status(500).json({
        status: false,
        message: "database  Error please contect backendteam",
      });
    }
  }
);

router.get("/fetch_all_category",function (req, res, next) {
    console.log(req.body)
    try {
       pool.query("SELECT * FROM hungersbuddy.foodcategory", function (error, result) {
          if (error) {
            console.log(res.body);
            res.status(500).json({
              status: false,
              message: "database Error please contect backendteam",
            });
          } else {
            res.status(200).json({ status: true, message: "success", data: result });
            
          }
        }
      );
    } catch (e) {
      console.log(e);
      res.status(500).json({
        status: false,
        message: "database  Error please contect backendteam",
      });
    }
  }
);
router.get("/fetch_all_branch",function (req, res, next) {
    console.log(req.body)
    try {
       pool.query("SELECT * FROM hungersbuddy.branch", function (error, result) {
          if (error) {
            console.log(res.body);
            res.status(500).json({
              status: false,
              message: "database Error please contect backendteam",
            });
          } else {
            res.status(200).json({ status: true, message: "success", data: result });
            
          }
        }
      );
    } catch (e) {
      console.log(e);
      res.status(500).json({
        status: false,
        message: "database  Error please contect backendteam",
      });
    }
  }
);

module.exports = router;
