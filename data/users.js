// SAMPLE demo users. Any password works. role -> landing page.
var MICS_USERS = [
  {role:'seller',name:'Sample Seller',email:'seller@demo.mics',label:'Seller',home:'seller/dashboard.html'},
  {role:'buyer',name:'Sample Buyer',email:'buyer@demo.mics',label:'Buyer',home:'buyer/dashboard.html'},
  {role:'advisor',name:'Sample Advisor',email:'advisor@demo.mics',label:'Advisor / Broker',home:'advisor/dashboard.html'},
  {role:'admin',name:'Sample MICS Admin',email:'admin@demo.mics',label:'MICS Admin',home:'admin/dashboard.html'},
  {role:'partner',name:'Sample Escrow Partner',email:'partner@demo.mics',label:'Escrow / Partner',home:'partner/dashboard.html'}
];
if (typeof module !== 'undefined') module.exports = MICS_USERS;
