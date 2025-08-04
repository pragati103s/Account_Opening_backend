// const { Client } = require('pg');
require('dotenv').config();
const { v4: uuidv4 } = require('uuid');


const Pool = require('pg').Pool;



const pool = new Pool({

  host: process.env.PG_HOST,
    port: process.env.PG_PORT,
    user: process.env.PG_USER,
    password: process.env.PG_PASSWORD,
    database: process.env.PG_DATABASE, 
  // host: 'localhost',
  // port: 5432,   
  // user: 'postgres', 
  // password: 'postgres',
  // database: 'cipdm_account_opening', 
  // ssl: false,
});
// await client.connect();

// get all division
const getuser = (req, res) =>{
  pool.query('SELECT * FROM division',(error, results) =>{
    if(error){
      throw error
    }
    res.json(results.rows)
  });
 
}

// insert into division
const getdivision_insert = (req, res) =>{
  const {division_id,  division_name, division_head} = req.body

  console.log(req.body)
  pool.query('Insert into division(division_id, division_name, division_head) values( $1, $2,$3)',[division_id,  division_name, division_head], (error, result) =>{
    if(error){
      console.log(error)
      throw error
    }
    // console.log(result.row)
    res.send(`added: ${result.division_id}`)
  });
 
}

// login 
const getLogin = (req, res) =>{
  pool.query('SELECT distinct(category) FROM login',(error, results) =>{
    if(error){
      throw error
    }
    res.json(results.rows)
  });
 
}
const getLoginCheck = (req, res) =>{
  const { user_name, password, category} = req.body; 
  pool.query('SELECT * FROM login WHERE user_name =  $1 and password = $2 and category = $3', [user_name, password, category],(error, results) =>{
    if(error){
      throw error
    }
    if (results.rows.length === 0) {
      return res.status(401).json({ success: false, message: 'User not found or Incorrect username or password' });
    }
    if(password !== results.rows[0].password )
    {
      return res.status(401).json({ success: false, message: 'Incorrect username or password' });
    }
    res.json(results.rows) 
    console.log(results.rows[0].user_name) 
    console.log(results.rows[0].password)
    // return res.status(200).json({ message: 'Login successful' }); 


  });
 
}
// end login 
// registration
const registration_insert = (req, res) =>{
  const {user_name, password, category, name, designation} = req.body 

  console.log(req.body)
  pool.query('Insert into login (user_name, password, category, name, designation) values( $1, $2, $3, $4, $5)',[user_name, password, category, name, designation], (error, result) =>{
    if(error){
      console.log(error)
      throw error
    }
    // console.log(result.row)
    res.send(`added: ${result.division_id}`)
  });
 
}
// registration end


// for fetch from table account_request
const selectaccount_request_projectId = (req, res) =>{
  const id=parseInt(req.params.project_id)
  pool.query('SELECT * FROM account_request WHERE sid=$1',[id],(error, results) => {
    if(error){
      throw error
    }
    res.json(results.rows)
  });
 
}

const getaccount_request_select = (req, res) =>{
  pool.query('SELECT * FROM account_request',(error, results) =>{
    if(error){
      throw error
    }
    res.json(results.rows)
  });
 
}

// for insert in table account_request
let formCounter = 1;

const getaccount_request_insert = (req, res) =>{
  const {  requester_name, designation,project_id,division_id,datestartDate, dateendDate,diskquota ,facility_required} = req.body
   // Generate a unique reference number
  
   const currentDate = new Date().toISOString().slice(0, 10).replace(/-/g, '');
   const referenceNumber = `${currentDate}${formCounter}`;
 
   // Increment the counter for the next form submission
   formCounter++;
   console.log(referenceNumber)
   // Save form data and reference number to PostgreSQL
   // (Implement database logic here)    
 
   // Return the reference number to the client     
  
  console.log(req.body)
  pool.query('Insert into account_request( requester_name, req_designation,project_id,division_id,opening_date,expiry_date,disk_quota_required,facility_required, sid) values( $1, $2,$3,$4,$5,$6,$7,$8, $9)',[ requester_name, designation,project_id,division_id,datestartDate, dateendDate,diskquota,facility_required, referenceNumber],
  (error, result) => {
    if (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal Server Error' });
    } else {
      console.log(result.rows);
      res.json({ referenceNumber: referenceNumber });
    }
  });   
  
}

// account_request.director_approval

// select query for systemadmin
const systemadmin = (req, res) =>{
  pool.query(`select account_request.sid,  account_request.requester_name, account_request.req_designation,project.project_name, division.division_name,account_request.opening_date, account_request.expiry_date,
  account_request.disk_quota_required, account_request.facility_required,project.project_manager,  account_request.pm_approval, division.division_head, account_request.head_approval, account_request.director_approval
  from account_request left join project 
  on project.project_id = account_request.project_id 
  join division on division.division_id = account_request.division_id  and pm_approval = 'Accept' and head_approval = 'Accept' `,(error, results) =>{
    if(error){
      throw error
    }
    res.json(results.rows)
  });
}
// select query for systemadmin



// select query for direct
const acc_req_director = (req, res) =>{
  pool.query(`select account_request.sid,  account_request.requester_name, account_request.req_designation,project.project_name, division.division_name,account_request.opening_date, account_request.expiry_date,
  account_request.disk_quota_required, account_request.facility_required,project.project_manager,  account_request.pm_approval, division.division_head, account_request.head_approval
  from account_request left join project 
  on project.project_id = account_request.project_id 
  join division on division.division_id = account_request.division_id  and pm_approval = 'Accept' and head_approval = 'Accept' `,(error, results) =>{
    if(error){
      throw error
    }
    res.json(results.rows)
  });
}
// select query for direct

// update approvals director
const udate_director_approval = (req,  res) =>{ 
  const id = parseInt(req.params.id)
  const {director_approval} = req.body

  console.log(req.body)
  pool.query('update account_request set director_approval = $1 where sid =$2',[director_approval,  id], (error, result) =>{
    if(error){
      console.log(error)
      throw error
    }
    // console.log(result.row)
    res.send(`Update: ${id}`)
  });
 
}

//  account_request.head_approval

// select query for head
const acc_req_head = (req, res) =>{
  const { user_name} = req.body; 
  pool.query(`select account_request.sid, account_request.requester_name, account_request.req_designation, project.project_name,  division.division_name,
  account_request.opening_date, account_request.expiry_date, account_request.disk_quota_required, account_request.facility_required,
 project.project_manager,  account_request.pm_approval,   division.division_head
  from account_request left join project  on project.project_id = account_request.project_id   join division on division.division_id = account_request.division_id   
where division.user_name = $1 and pm_approval = 'Accept'`, [user_name],(error, results) =>{
    if(error){
      throw error
    }
    res.json(results.rows)
  });
}
// select query for head

// update approvals head
const udate_head_approval = (req,  res) =>{ 
  const id = parseInt(req.params.id)
  const {head_approval} = req.body

  console.log(req.body)
  pool.query('update account_request set head_approval = $1 where sid =$2',[head_approval,  id], (error, result) =>{
    if(error){
      console.log(error)
      throw error
    }
    // console.log(result.row)
    res.send(`Update: ${id}`)
  });
}
// account_request.pm_approval

// select query for pm
const acc_req_pm = (req, res) =>{  
  const { user_name} = req.body; 
  // const user_name= req.params.user_name
  pool.query(`select account_request.sid,  account_request.requester_name, account_request.req_designation, project.project_name,  project.project_manager,
  division.division_name, division.division_head,
         account_request.opening_date, account_request.expiry_date,  account_request.disk_quota_required, account_request.facility_required
       
            from  account_request left join project   on project.project_id = account_request.project_id  
        join division on division.division_id = account_request.division_id   
    where project.user_name =$1 `, [user_name],(error, results) =>{
    if(error){
      throw error
    }
    res.json(results.rows)
  });
}
// select query for pm
// update approvals pm
const udate_pm_approval = (req,  res) =>{ 
  const id = parseInt(req.params.id)
  const {pm_approval} = req.body

  console.log(req.body)
  pool.query('update account_request set pm_approval = $1 where sid =$2',[pm_approval,  id], (error, result) =>{
    if(error){
      console.log(error)
      throw error
    }
    // console.log(result.row)
    res.send(`Update: ${id}`)
  });
}

// update ki query
const udateuser_update = (req, res) =>{
  const id = parseInt(req.params.id)
  const {division_id,  division_name, division_head} = req.body
  
  console.log(req.body)
  pool.query('UPDATE division SET division_id = $1,division_name= $2,division_head=$3 WHERE division_id = $4;',[division_id,  division_name, division_head ,id], (error, result) =>{
    if(error){
      console.log(error)
      throw error
    }
    // console.log(result.row)
    res.send(`Update: ${division_id}`)
  });
 
}

// delete ki query
const deleteuser = (req, res) =>{
  const id = parseInt(req.params.id)
  // const {division_id,  division_name, division_head} = req.body

  console.log(req.body)
  pool.query('Delete from division WHERE division_id = $1;',[id], (error, result) =>{
    if(error){
      console.log(error)
      throw error
    }
    // console.log(result.row)
    res.send(`Delete: ${id}`)
  });
 
}





// for insert in table account_request



// CRETAE user and password for account requester 
const createUsernamePassword = (req,  res) =>{ 
  const id = parseInt(req.params.id)
  const {user_name, password} = req.body

  console.log(req.body)
  pool.query('update account_request set user_name =  $1 , password = $2 where sid =$3',[user_name, password,  id], (error, result) =>{
    if(error){
      console.log(error)
      throw error
    }
    // console.log(result.row)
    res.send(`Update: ${id}`)
  });
 
}

// end CRETAE user and password for account requester 

// Check status of Acount request

const checkStatus  =(req, res) =>{
  const sid = parseInt(req.params.referenceNumber)

  pool.query('select pm_approval, head_approval, director_approval, user_name, password  from account_request where sid = $1', [sid], (error, result) =>{
    if(error){
      console.log(error)
      throw error
    }
    res.json(result.rows)
  })
}
// Check status of Acount request



// insert data into print form table

let printformCounter = 1;

const print_form_insert = (req, res) =>{
  const {  requester_name, designation,project , division_id, PrintDetail, datestartDate, pageSize } = req.body
   // Generate a unique reference number

   const currentDate = new Date().toISOString().slice(0, 10).replace(/-/g, '');
   const referenceNumber = `${currentDate}${printformCounter}`;
 
   // Increment the counter for the next form submission
   printformCounter++;
   console.log(referenceNumber)
 
  pool.query(`Insert into print_form( sid, requester_name, req_designation, project_id, division_id , description, date, print_size ) 
    values( 
      $1, $2, $3, $4, $5, $6, $7, $8
    )`,[referenceNumber, requester_name, designation, project, division_id, PrintDetail, datestartDate, pageSize ],
  (error, result) => {
    if (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal Server Error' });
    } else {
      console.log(result.rows);
      res.json({ referenceNumber: referenceNumber });
    }
  });   
  
}

// pm approval for print

const print_pm = (req, res) =>{  
  const { user_name} = req.body; 
  // const user_name= req.params.user_name
  pool.query(`Select print_form.sid,  print_form.requester_name, print_form.req_designation, project.project_name,  project.project_manager,
  division.division_name, division.division_head,
         print_form.date, print_form.description,  print_form.print_size ,   division.division_head
  from print_form left join project  on project.project_id = print_form.project_id   join division on division.division_id = print_form.division_id   
where project.user_name =$1`, [user_name],(error, results) =>{
    if(error){
      throw error
    }
    res.json(results.rows)
  });
}


// select query for head
const print_head = (req, res) =>{
  const { user_name} = req.body; 
  pool.query(`	select print_form.sid,  print_form.requester_name, print_form.req_designation, project.project_name,  project.project_manager,
  division.division_name, division.division_head,
         print_form.date, print_form.description,  print_form.print_size , print_form.pm_approval,   division.division_head
  from print_form left join project  on project.project_id = print_form.project_id   join division on division.division_id = print_form.division_id   
where division.user_name = $1 and print_form.pm_approval = 'Accept'`, [user_name],(error, results) =>{
    if(error){
      throw error
    }
    res.json(results.rows)
  });
}


// select query for systemadmin
const systemadminprint = (req, res) =>{
  pool.query(`select print_form.sid,  print_form.requester_name, print_form.req_designation, project.project_name,  project.project_manager,
  division.division_name, division.division_head,  print_form.date, print_form.description,  print_form.print_size , print_form.pm_approval,   division.division_head,
print_form.head_approval from print_form left join project   on project.project_id = print_form.project_id 
  join division on division.division_id = print_form.division_id  and pm_approval = 'Accept' and head_approval = 'Accept'  `,(error, results) =>{
    if(error){
      throw error
    }
    res.json(results.rows)
  });
}

// update  
const update_systemadmin = (req,  res) =>{ 
  const id = parseInt(req.params.id)
  const {sys_admin_approval} = req.body

  console.log(req.body)
  console.log(req.params.id)
  pool.query('update print_form set sys_admin_approval = $1 where sid =$2  ',[sys_admin_approval,  id], (error, result) =>{
    if(error){
      console.log(error)
      throw error
    } 
    // console.log(result.row)
    res.send(`Update: ${id}`)
  });
 
}
const udate_pm_approval_print = (req,  res) =>{ 
  const id = parseInt(req.params.id)
  const {pm_approval} = req.body

  console.log(req.body)
  pool.query('update print_form set pm_approval = $1 where sid =$2',[pm_approval,  id], (error, result) =>{
    if(error){
      console.log(error)
      throw error
    }
    console.log(result)
    res.send(`Update: ${id}`)
  });
}

// update approvals head
const udate_head_approval_print = (req,  res) =>{ 
  const id = parseInt(req.params.id)
  const {head_approval} = req.body

  console.log(req.body)
  pool.query('update print_form set head_approval = $1 where sid =$2',[head_approval,  id], (error, result) =>{
    if(error){
      console.log(error)
      throw error
    }
    // console.log(result.row)
    res.send(`Update: ${id}`)
  });
}

const checkStatusprint  =(req, res) =>{
  const sid = parseInt(req.params.referenceNumber)

  pool.query('select pm_approval, head_approval, sys_admin_approval  from print_form where sid = $1', [sid], (error, result) =>{
    if(error){
      console.log(error)
      throw error
    }
    res.json(result.rows)
  })
}


module.exports = {
  getuser,
  getdivision_insert,
  registration_insert,
  getLogin, 
  getLoginCheck,
  systemadmin,
  acc_req_director,
  udate_director_approval ,
  acc_req_head,
  udate_head_approval ,
  acc_req_pm,
  udate_pm_approval ,
  udateuser_update,
  deleteuser,
  getaccount_request_insert,
  getaccount_request_select,
  selectaccount_request_projectId,

  createUsernamePassword,
  checkStatus,
  print_form_insert,
  print_pm,
  print_head,
  systemadminprint,
  update_systemadmin,
  udate_pm_approval_print,
  udate_head_approval_print,
  checkStatusprint
} 