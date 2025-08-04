// Requiring module
const express = require('express');
const db = require("./connect")
// Creating express object
const app = express();
// cors enableing library
const cors = require('cors');

const dotenv=require("dotenv");

const { v4: uuidv4 } = require('uuid');
const bodyParser = require('body-parser');
dotenv.config();
const PORT=5000;

// cors origin enabling
const corsOptions = {
    origin: '*',
    
}


app.use(cors(corsOptions));
app.use(bodyParser.json());
     
app.use(express.json());  
 
app.get("/",(req,res)=>{ 
	res.send("hello from express")
});
 
// APIs  
app.get("/division", cors(corsOptions), db.getuser)                // Select (get data ) query for division
app.post("/division",cors(corsOptions), db.getdivision_insert)     //  Insert query for division
app.put("/division_update/:id",cors(corsOptions), db.udateuser_update)   //  Update  query for division
app.delete("/division_delete/:id",cors(corsOptions), db.deleteuser)      // delete query for division
//api for account_request
app.get("/getLogin",cors(corsOptions), db.getLogin)    
app.post("/login",cors(corsOptions), db.getLoginCheck)   
app.post("/registration",cors(corsOptions), db.registration_insert)   
app.post("/account_request",cors(corsOptions), db.getaccount_request_insert)    //  Insert query for Account opening request
app.get("/account_request_select",cors(corsOptions), db.getaccount_request_select)  // Get all data of  account request
app.get("/selectaccount_request_projectId/:project_id",cors(corsOptions), db.selectaccount_request_projectId)  // Get all data of  account request by project id 
app.get("/acc_req_director",cors(corsOptions), db.acc_req_director)  // Get all data of  account request by project id 
app.get("/systemadmin",cors(corsOptions), db.systemadmin)  // Get all data of  account request by project id 
app.post("/acc_req_head/",cors(corsOptions), db.acc_req_head)  // Get all data of  account request by project id 
 

// app.get("/acc_req_pm/:user_name",cors(corsOptions), db.acc_req_pm)  // G et all data of  account request by project id 
app.post("/acc_req_pm/",cors(corsOptions), db.acc_req_pm)  // Get all data of  account request by project id 


app.put("/udate_director_approval/:id",cors(corsOptions), db.udate_director_approval)  // Get all data of  account request by project id 
app.put("/udate_head_approval/:id",cors(corsOptions), db.udate_head_approval)  // Get all data of  account request by project id 
app.put("/udate_pm_approval/:id",cors(corsOptions), db.udate_pm_approval)  // Get all data of  account request by project id 
app.put("/createUsernamePassword/:id",cors(corsOptions), db.createUsernamePassword)  // Get all data of  account request by project id 
app.post("/checkStatus/:referenceNumber",cors(corsOptions), db.checkStatus)  // Get all data of  account request by project id 

//----------------------------print form -----------------------------------------------------------
app.post("/printform",cors(corsOptions), db.print_form_insert)  // Get all data of  account request by project id 
app.post("/print_pm/",cors(corsOptions), db.print_pm)  // Get all data of  account request by project id 
app.post("/print_head/",cors(corsOptions), db.print_head)  // Get all data of  account request by project id 
app.get("/systemadminprint/",cors(corsOptions), db.systemadminprint)  // Get all data of  account request by project id 
app.put("/update_systemadmin/:id",cors(corsOptions), db.update_systemadmin) 
app.put("/udate_pm_approval_print/:id",cors(corsOptions), db.udate_pm_approval_print) 
app.put("/udate_head_approval_print/:id",cors(corsOptions), db.udate_head_approval_print) 
app.post("/checkStatusprint/:referenceNumber",cors(corsOptions), db.checkStatusprint)  
 
  
// Server creation 
app.listen(PORT,()=>console.log(`server is running on ${PORT}`)); 


