// SAMPLE deals at different stages. Dummy data.
var MICS_STAGES = ['Offer / LOI','Due diligence','Sale agreement','Escrow funded','Government approval','Licence updated','Funds released'];
var MICS_DEALS = [
  {id:'D-1001',listing:'Specialty café, Dubai Marina',seller:'Sample Seller',buyer:'Sample Buyer',price:1750000,stage:1,escrow:'Awaiting funding'},
  {id:'D-1002',listing:'Managed IT services provider, Abu Dhabi',seller:'Sample Seller',buyer:'Sample Buyer',price:6500000,stage:3,escrow:'Funds held'},
  {id:'D-1003',listing:'Language & tutoring centre, Abu Dhabi',seller:'Sample Seller',buyer:'Sample Buyer',price:2500000,stage:6,escrow:'Released'}
];
if (typeof module !== 'undefined') module.exports = MICS_DEALS;
