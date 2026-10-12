var express = require('express');
var router = express.Router();
var pool=require("./pool")
var upload=require("./multer")

/* GET users listing. */
router.post('/submit_new_company',upload.single("icon"), function(req, res, next) {
  try
  {
    console.log(req.body)
    console.log(req.file)
  pool.query("insert into company(companyname, contactperson, emailaddress, mobileno, gst,  gsttype, icon) values(?,?,?,?,?,?,?)",[req.body.companyname, req.body.contactperson, req.body.emailaddress, req.body.mobileno, req.body.gst, req.body.gsttype, req.file.filename],function(error,result){
    if(error)
    {
      console.log("MySQL Error:", error);
      res.status(500).json({status:false,message:"Please contact database administrator"})
    }
    else
    {
      res.status(200).json({status:true,message:"Company submitted successfully"})
    }
  })
  }
  catch(e)
  {
 console.log("Catch Error:", e);
    res.status(500).json({status:false,message:"Server Error"})
  }

});
router.get("/display_all_company",function(req,res){
  try{
  pool.query("select * from company",function(error,result){
    if(error)
    {
      console.log(error) 
        res.status(500).json({status:false,message:"Please contact database administrator"})
    
    }
    else
    {
      res.status(200).json({data:result,status:true,message:"Successful"})
    
    }
  })
  }
  catch(e)
  {
      res.status(500).json({status:false,message:"Please contact database administrator"})
  }

})

router.post('/edit_new_company', function(req, res, next) {
  try
  {
  console.log(req.body)
  pool.query("update  company set companyname=?, contactperson=?, emailaddress=?, mobileno=?, gst=?,  gsttype=? where companyid=?",[req.body.companyname, req.body.contactperson, req.body.emailaddress, req.body.mobileno, req.body.gst, req.body.gsttype, req.body.companyid],function(error,result){
    if(error)
    {

      res.status(500).json({status:false,message:"Please contact database administrator"})
    }
    else
    {
      res.status(200).json({status:true,message:"Company Edited successfully"})
    }
  })
  }
  catch(e)
  {

    res.status(500).json({status:false,message:"Server Error"})
  }

});

router.post('/delete_new_company', function(req, res, next) {
  try
  {
  console.log(req.body)
  pool.query("delete from company  where companyid=?",[req.body.companyid],function(error,result){
    if(error)
    {

      res.status(500).json({status:false,message:"Please contact database administrator"})
    }
    else
    {
      res.status(200).json({status:true,message:"Company deleted successfully"})
    }
  })
  }
  catch(e)
  {

    res.status(500).json({status:false,message:"Server Error"})
  }
})

router.post('/edit_company_icon',upload.single("icon"), function(req, res, next) {
  try
  {
  console.log(req.body)
  pool.query("update company set icon=? where companyid=?",[req.file.filename, req.body.companyid],function(error,result){
    if(error)
    {

      res.status(500).json({status:false,message:"Please contact database administrator"})
    }
    else
    {
      res.status(200).json({status:true,message:"Icon Edited successfully"})
    }
  })
  }
  catch(e)
  {

    res.status(500).json({status:false,message:"Server Error"})
  }
})

module.exports = router;
