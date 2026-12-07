/* HSP Company Profile web app data. Edit prices and contacts here only.
   Source: HSP price list confirmed by TJey, 2026-11-28 (IDR, per court per hour). [regular, promo] */
window.HSP_DATA={
  whatsapp:"6281121211150",
  courts:{
    weekday:[
      {time:"06:00 – 07:00",c13:[100000,100000],cc:[100000,100000]},
      {time:"07:00 – 18:00",c13:[245000,175000],cc:[245000,195000]},
      {time:"18:00 – 23:00",c13:[345000,245000],cc:[375000,275000]},
      {time:"23:00 – 24:00",c13:[100000,100000],cc:[100000,100000]}
    ],
    weekend:[
      {time:"All day",c13:[345000,245000],cc:[375000,275000]}
    ],
    note:"Crossed-out figures are regular rates. Grand Opening promo end date will be announced. Public holiday rates, tax and service charge, and equipment rental are confirmed when booking."
  },
  mahjong:{weekday:50000,weekend:70000,note:"Per table per hour. Food and drinks are charged separately."},
  gallery:[
    {src:"cover_bright.jpg",floor:"Outside",cap:"Club building"},
    {src:"ext.jpg",floor:"Outside",cap:"Front entrance"},
    {src:"p_centre.jpg",floor:"1F",cap:"Centre Court from above"},
    {src:"r_lobby.jpg",floor:"1F",cap:"Your First Score entrance"},
    {src:"r_1f_lobby.jpg",floor:"1F",cap:"Arrival lobby"},
    {src:"r_1f_seating.jpg",floor:"1F",cap:"Courtside seating"},
    {src:"p_junior.jpg",floor:"1F",cap:"Junior Court"},
    {src:"p_resto.jpg",floor:"2F",cap:"Restaurant"},
    {src:"dining.jpg",floor:"2F",cap:"Dining area"},
    {src:"lounge.jpg",floor:"2F",cap:"Sofa lounge"},
    {src:"r_2f_view.jpg",floor:"2F",cap:"View down to the lobby"},
    {src:"r_2f_lockers.jpg",floor:"2F",cap:"Changing area"},
    {src:"p_court.jpg",floor:"3F",cap:"Regular court"},
    {src:"r_3f_court.jpg",floor:"3F",cap:"Court 1–3 level"}
  ]
};

/* Packages & promos. Source: HSP brochure v2 (2026-12-04) + TJey decisions 2026-12-04/07.
   All prices include PBJT 10% (TJey 2026-12-07). F&B 7% service charge stays separate where noted. */
window.HSP_DATA.taxNote="All prices are in IDR and include PBJT 10% (local tax). Public holidays are charged at weekend prices for all products. Promotions cannot be combined unless stated.";
window.HSP_DATA.packages=[
  {id:"bundle",tag:"December promo",name:"Member Bundle",from:"From 125K",unit:"per court hour · Platinum, Courts 1–3, weekdays 07:00–18:00",
   lines:["Buy court hours in advance at member rates: Silver 8h, Gold 16h or Platinum 24h.","Weekdays only, in the time window and court type you buy. Equipment, coaching and F&B are separate."],
   table:{head:["Time & court","Silver<br><small>8h · 30 days</small>","Gold<br><small>16h · 60 days</small>","Platinum<br><small>24h · 90 days</small>"],
     rows:[["07:00–18:00 · Courts 1–3",[145,8],[135,16],[125,24]],["07:00–18:00 · Centre Court",[165,8],[155,16],[145,24]],["18:00–23:00 · Courts 1–3",[235,8],[225,16],[215,24]],["18:00–23:00 · Centre Court",[265,8],[255,16],[245,24]]],
     note:"Hourly rate, with the bundle total below it. Validity starts on the purchase date."},
   terms:[["Hours & days","Weekdays only, in the time window and court type purchased. Weekends and public holidays excluded."],["Payment","100% at purchase. Book each session in advance."],["Changes","Change or cancel at least 24 hours before play without losing hours. Later cancellations and no-shows use the booked hours."],["Transfer","Bundles may be transferred or resold. Remaining hours and the original expiry carry over; tell HSP the new holder."],["Validity","Silver 30 days, Gold 60 days, Platinum 90 days. Unused hours expire."],["If HSP cancels","Hours are restored or refunded."]],
   msg:"Hi HSP, I'd like to buy a Member Bundle. Tier: … Court & time: …"},
  {id:"lunch",tag:"Weekday lunch",name:"Lunch Rally",from:"80K",unit:"per person · 4 players 320K",
   lines:["One court for one hour for a group of four.","One designated food or drink each, up to 50K.","Shower access included. Weekdays 12:00–15:00, last start 14:00."],
   terms:[["Hours & days","Weekdays 12:00–15:00, last start 14:00. Not available on public holidays."],["Payment","Advance booking: full payment. Walk-in: pay on site when a court is free."],["Changes","At least 24 hours before, up to three times, used within 30 days of the original date."],["No-show","Under 24 hours or no-show: the session is used."],["Transfer","Others may play in the booker's place; HSP checks the booker's name and number at check-in."],["Included","Tax and F&B service charge included. Rackets and balls separate. Designated menu may change."]],
   msg:"Hi HSP, I'd like to book a Lunch Rally for 4. Date & time: …"},
  {id:"mahjong",tag:"Mahjong",name:"Mahjong & Dining",from:"240K",unit:"per table · weekday · weekend 280K",
   lines:["Two hours of mahjong for up to 4 people.","One designated food or drink each, up to 50K.","Daily 10:00–22:00, last start 20:00. Social play only."],
   terms:[["Hours & days","Daily 10:00–22:00, last package start 20:00. 2 hours per table, up to 4 people."],["Payment","Advance booking: full payment. Walk-in: pay on site when a table is free."],["Changes","At least 24 hours before, up to three times, used within 30 days of the original date."],["No-show","Under 24 hours or no-show: the session is used."],["Public holidays","Available at the weekend price (280K)."],["Service charge","A 7% service charge applies to the 140K F&B portion (9.8K)."],["House rule","Social play only; no cash or prize betting."]],
   msg:"Hi HSP, I'd like to book Mahjong & Dining. Date & time: …"},
  {id:"dineplay",tag:"Walk-in",name:"Dine & Play",from:"160K",unit:"minimum F&B order per table · up to 4 people",
   lines:["Order a meal, pick a board game and play as long as you like.","Daily 10:00–22:00. Walk-in only, first come, first served."],
   terms:[["Hours & days","Daily 10:00–22:00, including public holidays."],["Booking","No table reservations; walk-in only."],["Payment","Pay on site after your visit. 7% service charge added at checkout."],["Other","Board games free during opening hours. Subject to table availability and private bookings."]],
   msg:"Hi HSP, I have a question about Dine & Play."},
  {id:"afterschool",tag:"For clusters & parent groups",name:"After-School Group Class",from:"From 67K",unit:"per student per session · 12 students, weekdays 12:00–16:00",
   lines:["Weekly 1-hour class, 4 sessions a month, for 4–12 students (elementary, junior and senior high).","Coach, lesson rackets and balls included. An assistant coach joins groups of 11–12 at no extra charge.","All sessions finish by 18:00."],
   table:{head:["Students","Group / session<br><small>Weekday 12–16</small>","Per student / month<br><small>Weekday 12–16</small>","Group / session<br><small>Weekday 16–18 · weekend</small>","Per student / month<br><small>Weekday 16–18 · weekend</small>"],
     rows:[[4,400,400,435,435],[6,500,333.33,535,356.67],[8,600,300,635,317.5],[10,700,280,735,294],[12,800,266.67,835,278.33]],
     note:"In thousands of rupiah. Price per session = coaching (300K for the first 4 students + 50K per extra student) + court at member rate (100K weekday 12:00–16:00, 135K weekday 16:00–18:00 and weekends until 18:00)."},
   terms:[["Payment","Monthly programme of 4 weekly sessions, paid in full in advance by the group."],["Changes","The group may reschedule one session a month with 24 hours' notice. Individual absences are not refunded or made up."],["No-show","Group cancellation under 24 hours or no-show: the session is used."],["Validity","5 weeks from the first session."],["Public holidays","Weekend court rate (135K) applies, or reschedule."],["If HSP cancels","Make-up session or refund for that session, your choice. Introductory programme through January 2027."]],
   msg:"Hi HSP, I'd like to start an after-school padel group. Number of students: … Preferred day & time: …"},
  {id:"bts",tag:"9 Dec 2026 – 10 Jan 2027",name:"Back to School Lesson",from:"From 400K",unit:"per group session · 1 hour",
   lines:["Holiday lessons with a coach for adults (13+, 1–2 people) or kids (12 and under, 2–4 kids).","Weekdays 07:00–12:00 430K, 12:00–16:00 400K, per group session.","Coach, court, lesson rackets and balls included. Public holidays excluded."],
   terms:[["Period","9 December 2026 – 10 January 2027."],["Hours & days","Weekdays 07:00–12:00 and 12:00–16:00. Public holidays excluded."],["Price","Per group session, not per person."]],
   msg:"Hi HSP, I'd like to book a Back to School lesson. Adults or kids: … Number of people: … Preferred day & time: …"}
];
