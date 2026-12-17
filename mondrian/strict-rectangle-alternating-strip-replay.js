// Exact finite replay for the rational 24-piece alternating strip ladder.
// Structural all-step proof is in the accompanying Markdown note.
const seed=[[1,0,0,768,11550],[2,768,0,1280,6930],[3,2048,0,14080,630],[4,2048,630,1408,6300],[5,3456,630,12672,700],[6,3456,1330,1584,5600],[7,5040,1330,11088,800],[8,5040,2130,1848,4800],[9,6888,2130,7700,1152],[10,14588,2130,1540,5760],[11,6888,3282,5775,1536],[12,12663,3282,1925,4608],[13,6888,4818,4200,2112],[14,11088,4818,1575,5632],[15,768,6930,1920,4620],[16,2688,6930,6720,1320],[17,9408,6930,1680,5280],[18,12663,7890,3465,2560],[19,2688,8250,2688,3300],[20,5376,8250,1792,4950],[21,7168,8250,2240,3960],[22,11088,10450,5040,1760],[23,0,11550,5376,1650],[24,7168,12210,8960,990]];
const A=8870400n;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const reduce=(a,b)=>{const g=gcd(a,b);return [a/g,b/g]};
const add=([a,b],[c,d])=>reduce(a*d+b*c,b*d);
const strip=([a,b])=>reduce(A*b,a);
const cmp=([a,b],[c,d])=>a*d-c*b;
const seen=new Set();
function tile(w,h){
 if(w[0]*h[0]!==A*w[1]*h[1])throw Error("area");
 if(!cmp(w,h))throw Error("square tile");
 const z=(cmp(w,h)>0n?w:h).join("/");
 if(seen.has(z))throw Error("congruent tile");
 seen.add(z);
}
for(const [,, ,w,h] of seed)tile([BigInt(w),1n],[BigInt(h),1n]);
let w=[16128n,1n],h=[13200n,1n];
for(let j=0;j<200;j++){
 if(j%2===0){const t=strip(h);tile(t,h);w=add(w,t);}
 else{const t=strip(w);tile(w,t);h=add(h,t);}
 if(cmp(w,h)<=0n)throw Error("nonstrict canvas");
 if(w[0]*h[0]!==BigInt(25+j)*A*w[1]*h[1])throw Error("canvas area");
}
if(seen.size!==224)throw Error("tile count");
console.log("24–224 pieces passed exact shape and area checks.");
