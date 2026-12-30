# Transfer 478 — Klein S93: the Helly integer bank is a weighted rank-two lattice

Source: [Klein S93](https://github.com/eliottcassidy2000/math/commit/8a44006688413529746398fb75ff9608c7e51fc2). The source's bounded integer Helly statement is correct after gcd reduction. We sharpen it from three enumerated nearest integers to a rank-two determinant lattice, obtaining the entire real-radius profile, not just the yes/no census at 1/14. No Lean execution or new formal verification is claimed here; the source's native_decide/Helly file is read as archived.

## 1. Exact lattice correspondence

Let 0<u<v<w with gcd(u,v,w)=1 (reduce by gcd for the general case, preserving Haar measure). For nearest integers a,b,c, define
    d = u*b-v*a, e = u*c-w*a, f = v*c-w*b.
These satisfy u*f-v*e+w*d=0. Conversely every integer triple (d,e,f) satisfying that relation comes from integer a,b,c: choose Bezout coefficients lambda*u+mu*v+nu*w=1 and set
    a=-mu*d-nu*e, b=lambda*d-nu*f, c=lambda*e+mu*f.
Direct substitution gives all three determinants. The kernel of the integer center map is exactly Z*(u,v,w), because the speeds are primitive. Thus the determinant label is a genuinely bijective center chart modulo whole turns. D=0 is exactly the origin nest, not merely all centers in a chosen box.

## 2. Exact all-radius triple overlap

For 0<r<1/2 each of the three danger intervals associated with a,b,c is of the form ((a-r)/u,(a+r)/u), etc. Their common intersection length is the minimum upper endpoint minus the maximum lower endpoint, clipped at zero. Reading all nine upper-lower differences gives

    ell_r(d,e,f) = max(0, min(
       2r/w,
       [r(u+v)-|d|]/(uv),
       [r(u+w)-|e|]/(uw),
       [r(v+w)-|f|]/(vw))).

The complete triple danger measure is EXACTLY

    sum_{(d,e,f) in Z^3 : u*f-v*e+w*d=0} ell_r(d,e,f).

Only finitely many terms are positive: each |d|<r(u+v), etc. Distinct determinant labels give disjoint intervals on the circle up to endpoints, since r<1/2 uniquely determines each nearest integer for each actual t. A real interval crossing the coordinate seam is counted once as a whole by this lattice formula. The origin length is 2r/w.

This is both the Helly criterion and its exact weighted enhancement. The first nonorigin radius is exactly the shortest nonzero lattice vector in the norm
    max(|d|/(u+v), |e|/(u+w), |f|/(v+w)).
At equality a newly meeting interval has zero measure and only above the radius contributes positive mass. Transfer 476's uniform 1/w lower bound now also follows directly from the lattice: below 1/w all three coordinates are 0,+/-1 and their relation rules out nonzero vectors.

For larger sets, no claim is made that a single triple sharing the same maximum suffices if its gcd differs. Instead every triple nest forces its three nearest rational centers to coincide; taking all triples forces a common center for the entire set, with precisely the full gcd many centers. This corrects the stronger-than-justified monotonicity phrasing in the source without affecting its verified finite theorem.

## 3. A one-congruence exact arithmetic budget

Put g=gcd(u,v). The relation forces g|d, so enumerate d through the bounded range [-(u+v)r,(u+v)r] in steps g. For each such d the allowed e's are exactly
    e=(v/g)^(-1)*(w*d/g) mod u/g,
inside the intersection of the interval |e|<r(u+w) and |v*e-w*d|<r*u*(v+w). Set f=(v*e-w*d)/u. This solves the entire rank-two congruence in one modular inverse, with modulus 1 interpreted trivially. No three-dimensional bounded box scan is needed. The weight ell on each e progression is a minimum of a constant and two absolute-value tents; break at their zero slopes and finitely many crossing points, then sum an arithmetic progression on each affine subinterval. This gives O(u+v) rational/integer arithmetic steps per triple, including exact measure, or an even simpler O(u*v) direct lattice replay.

## 4. Independent exact replay

All 1140 triples u<v<w<=20 were compared to literal integer endpoint intersections after primitive reduction at each of 5 radii. 5700 exact tests, zero mismatches. Number of triple sets admitting nonorigin positive overlap:
| radius | count |
|---|---:|
| 1/14 | 79 |
| 1/10 | 261 |
| 2/17 | 429 |
| 1/5 | 994 |
| 1/3 | 1129 |

Complete reproducibility (all endpoint weights are small integers in this range):
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function lattice(u,v,w,p,q){
 let den=q*u*v*w,total=0,count=0;
 for(let d=-Math.ceil(p*(u+v)/q)+1;d*q<p*(u+v);d++)
 for(let e=-Math.ceil(p*(u+w)/q)+1;e*q<p*(u+w);e++){
  let f=(v*e-w*d)/u;
  if(!Number.isInteger(f)||Math.abs(f)*q>=p*(v+w))continue;
  let len=Math.min(2*p*u*v,(p*(u+v)-q*Math.abs(d))*w,
   (p*(u+w)-q*Math.abs(e))*v,(p*(v+w)-q*Math.abs(f))*u);
  if(len>0){total+=len;count++}
 }
 return [total,den,count]
}
function literal(u,v,w,p,q){
 let den=q*u*v*w;
 function arcs(v){
  let c=den/(q*v),A=[];
  for(let a=0;a<=v;a++){
   let lo=Math.max(0,(q*a-p)*c),hi=Math.min(den,(q*a+p)*c);
   if(hi>lo)A.push([lo,hi])
  }return A
 }
 let I=(A,B)=>{let C=[];for(const a of A)for(const b of B){
  let l=Math.max(a[0],b[0]),h=Math.min(a[1],b[1]);
  if(h>l)C.push([l,h])
 }return C};
 return I(I(arcs(u),arcs(v)),arcs(w)).reduce((t,[l,h])=>t+h-l,0)
}
let count=0,non=[0,0,0,0,0],rr=[[1,14],[1,10],[2,17],[1,5],[1,3]];
for(let u=1;u<=20;u++)for(let v=u+1;v<=20;v++)for(let w=v+1;w<=20;w++){
 let g=gcd(gcd(u,v),w);for(let i=0;i<rr.length;i++){
  let [p,q]=rr[i],a=u/g,b=v/g,c=w/g;
  let [t,den,n]=lattice(a,b,c,p,q);
  if(t!==literal(a,b,c,p,q))throw Error("mismatch");
  count++;if(n>1)non[i]++;
 }
}
if(count!==5700||non.join()!=[79,261,429,994,1129].join())throw Error("counts");
```

The count 79 at 1/14 agrees with the source. This yields a two-dimensional lattice polygon compiler for pinned triple intersections, not a general Lonely Runner or shifted theorem.
