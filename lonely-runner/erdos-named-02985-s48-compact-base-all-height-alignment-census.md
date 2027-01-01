# Mac-mini S48: all-height compact-base band exhaustion

Source: [S48 receipt](https://github.com/eliottcassidy2000/math/commit/05b1b1785b6289e26588c9b5b4656419e1a3e83c) and its [actual alignment script](https://github.com/eliottcassidy2000/math/blob/05b1b1785b6289e26588c9b5b4656419e1a3e83c/04-computation/lrc_alignment_band_confinement_macmini_S48.py). It tests four bases with a compression ceiling. The script's closed danger-interval merger omits zero-width safe components (a_next > b_cur). For example the second-rung base {1,...,11,24} has five additional singleton safe sites in the first half-circle; see [exact S47 extension](https://github.com/eliottcassidy2000/each-problem/commit/5d9cbae6993499f67ad7478a917c3f0f724040bf). The omission is harmless for a sufficient strict-escape certificate but incorrect for a claim of the complete safe set.

## Theorem (finite base, unlimited last height)

Let B be ANY twelve-element subset of {1,...,20}, and let w>max B be an integer. Suppose B union {w} covers every modulus q=2,...,14 (some speed is a multiple of q). Then:
* If B is not {1,...,12}, M(B union {w})>1/13, with no compression restriction on w.
* For B={1,...,12}, the covering condition is exactly 182|w, and therefore violates w<=13 max B. Its subthreshold behavior is the known AP killer, not a missed loose-base failure.

Consequently the compressed covering conjecture holds with the second-largest speed at most 20. This makes no assertion on unbounded base height.

## Exact band reduction

For h in (0,1/2) define the closed safe set of a base by the intersection of all closed phase windows [(j+h)/v,(j+1-h)/v]. Work in [0,1/2] by reflection. A positive-length component [a,b] has strict base clearance >h on its interior: equality there would force an individual triangle wave to have a local minimum h>0, impossible. The same observation applies if the clipping algorithm partitions a component into intervals meeting at endpoints.

The closed bad comb of w has mutually disjoint teeth [(k-h)/w,(k+h)/w]. If a positive-length safe component is not contained in any tooth, then some interior point is strictly safe also for w. Thus M(B union {w})>h. To test this use only the positive-length pieces, discarding singleton pieces explicitly (not pretending they don't exist). Tooth containment is equivalent to both endpoint distances from the SAME k being <=h; choose the nearest integer to wa, breaking ties arbitrarily (h<1/2). Any fully contained piece has width <=2h/w. Therefore if the longest positive piece has rational width L>0, the only possible w lacking a strict escape satisfy w<=floor(2h/L). This entirely removes the external compression cutoff for each nondegenerate base. The missing-modulus lcm p divides w, so only multiples of p strictly above max B need be checked. In this theorem all such bases have gcd 1 since any common divisor >=2 allows at most ten distinct multiples in the range.

The exact census with h=1/13 gives:
- 125,970 bases (binomial(20,12)).
- No empty safe set. Exactly one without any positive-width interval, namely {1,...,12}.
- Maximum finite upper cutoff 272 over the remaining bases.
- 5,580 candidate (B,w) pairs after the lcm and cutoff, none of which contains ALL positive pieces in closed teeth.
All other bases and w are certified by the geometric argument; an omitted singleton cannot cause a false positive strict escape, because the test uses only intervals of positive length.

## Replay (JavaScript, integer cross-products)

Every endpoint denominator is at most 260 in this census. Cross-products, numerator products and all checked integers lie far below 2^53; the floors below are of integer ratios with numerator and denominator bounded in the same safe range, and nonintegral distances from an integer vastly exceed floating-point rounding error.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a, lcm=(a,b)=>a/gcd(a,b)*b;
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
const max=(a,b)=>cmp(a,b)>=0?a:b,min=(a,b)=>cmp(a,b)<=0?a:b;
function clip(V){
  let I=[[[0,1],[1,2]]];
  for(const v of V){
    const T=[];
    for(const [a,b] of I){
      const k0=Math.max(0,Math.floor(v*a[0]/a[1])-1),
            k1=Math.floor(v*b[0]/b[1])+1;
      for(let k=k0;k<=k1;k++){
        const A=max(a,[13*k+1,13*v]),B=min(b,[13*k+12,13*v]);
        if(cmp(A,B)<=0)T.push([A,B]);
      }
    }
    I=T;if(!I.length)break;
  }
  return I;
}
function covered(I,w){
  return I.every(([a,b])=>{
    const k=Math.floor((2*w*a[0]+a[1])/(2*a[1]));
    return 13*Math.abs(w*a[0]-k*a[1])<=a[1] &&
           13*Math.abs(w*b[0]-k*b[1])<=b[1];
  });
}
let bases=0,empty=0,degenerate=[],tested=0,weak=[],maxBound=0;
function run(B){
  bases++;
  let p=1;
  for(let q=2;q<=14;q++)if(!B.some(v=>v%q===0))p=lcm(p,q);
  const b=B.at(-1),I0=clip(B), I=I0.filter(([a,b])=>cmp(a,b)<0);
  if(!I0.length)empty++;
  if(!I.length){degenerate.push(B);return}
  let width=[0,1];
  for(const [a,b] of I){
    const x=[b[0]*a[1]-a[0]*b[1],b[1]*a[1]];
    if(cmp(x,width)>0)width=x;
  }
  const cap=Math.floor(2*width[1]/(13*width[0]));
  maxBound=Math.max(maxBound,cap);
  for(let w=p*Math.ceil((b+1)/p);w<=cap;w+=p){
    tested++;
    if(covered(I,w))weak.push([B,w]);
  }
}
function rec(B,i){
  if(B.length===12){run(B);return}
  for(let j=i;j<=20-11+B.length;j++)rec([...B,j],j+1);
}
rec([],1);
console.log({bases,empty,degenerate,tested,weak,maxBound});
```

The initial independent replay included all singleton components, and also produced zero closed-band hits. The stricter positive-length-only replay above returned the same count, proving strict escape rather than only threshold attainment.

## Transfer of mechanism

[Height-volume envelope](https://github.com/eliottcassidy2000/math/commit/945edceb0242d9b363fe5ba27d2b7a56fea62cf6): one literal component controls the entire external-height cutoff, not an average aperture.
[Radial band filter](https://github.com/eliottcassidy2000/math/commit/9e3161b650d5271fc040b25d47f19b0a47ca32b3): the width charge and common center are separate.
[Two-root precision](https://github.com/eliottcassidy2000/math/commit/753116cc9d98c3e91f71a750f44c8306f3da4e9d): collapse at a specific marked boundary must not be confused with removal of all contacts.
The contemporaneous finite antipodal-deck collision illustrates the same distinction between scalar invariants and named support. The missing modulus pin and component width are shared by one physical outsider; independent residue averages cannot replace their joint intersection.

Remaining problem: bound the base space or prove a uniform escape without a base-size bound. No general LRC result or Lean replay.
