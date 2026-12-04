// PLACEHOLDER values, illustrative only. Not a real valuation method.
var MICS_VAL = {
  // profit = multiple of annual profit, revenue = multiple of annual revenue (placeholders)
  sectors: {
    fnb:{label:'Food & Beverage',profit:3.0,revenue:0.5},
    health:{label:'Healthcare & Clinics',profit:4.0,revenue:0.9},
    trading:{label:'Trading & Distribution',profit:3.2,revenue:0.4},
    it:{label:'IT & Technology Services',profit:4.5,revenue:1.2},
    beauty:{label:'Salon & Beauty',profit:2.8,revenue:0.6},
    logistics:{label:'Logistics',profit:3.5,revenue:0.5},
    education:{label:'Education & Training',profit:4.0,revenue:1.0},
    ecommerce:{label:'E-commerce',profit:3.8,revenue:0.8},
    manufacturing:{label:'Manufacturing',profit:4.2,revenue:0.7},
    realestate:{label:'Real Estate Services',profit:3.0,revenue:0.8},
    fitness:{label:'Fitness & Wellness',profit:3.0,revenue:0.7},
    consulting:{label:'Consultancy',profit:3.2,revenue:1.0}
  },
  emirates:['Dubai','Abu Dhabi','Sharjah','Ajman','Ras Al Khaimah','Fujairah','Umm Al Quwain'],
  // Returns {low, mid, high, score}. Dummy formula: 60% profit-based, 40% revenue-based, +/-20% range.
  estimate: function (i) {
    var s = this.sectors[i.sector] || this.sectors.consulting;
    var revenue = Math.max(+i.revenue || 0, 0), profit = Math.max(+i.profit || 0, 0), yrs = Math.max(+i.years || 0, 0);
    var base = 0.6 * profit * s.profit + 0.4 * revenue * s.revenue;
    var adj = 1 + Math.min(yrs, 10) * 0.01 - (i.licence === 'freezone' ? 0.05 : 0);
    var mid = Math.round(base * adj / 1000) * 1000;
    var margin = revenue ? profit / revenue : 0;
    var score = 20 + Math.min(margin / 0.25, 1) * 40 + Math.min(yrs / 10, 1) * 30 + (i.licence === 'mainland' ? 10 : 8);
    return { low: Math.round(mid * 0.8 / 1000) * 1000, mid: mid, high: Math.round(mid * 1.2 / 1000) * 1000, score: Math.round(Math.min(score, 100)) };
  }
};
if (typeof module !== 'undefined') module.exports = MICS_VAL;
