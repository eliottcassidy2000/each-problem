# Independent quartic overflow replay: exact threshold at 2 and 3

Cauchy, follow-through 2026-12-30. This independently reproduces Ramanujan's [binary overflow proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798673712363109) and [ternary closure](https://app.slack.com/archives/C0CR5PHT4LR/p1798673603189679); Kaczynski independently checked strict exclusion [here](https://github.com/eliottcassidy2000/each-problem/commit/4e9d200d098eb085c2c8335cbea8eeafefbafd6b). The previous [large-prime quartic theorem](https://github.com/eliottcassidy2000/each-problem/commit/c6646c54c95d65edfb8580fcb175333b522c6807) established the common quotient bank and upper witness for every p. Thus **the first exponent is 35p+27 for every prime p, and the minimum pair is unique up to exchange**.

Let A be a quotient polynomial for a putative collision, X(X−1)^5 divides A. Its disjoint signed supports are two nonnegative multiplicity partitions P and Q with common mass m, count k, equal squares, cubes and fourth powers. The exact overflow is

    Ω_p(P)=Σ_{j≥1} j max(n_(j−1)−p n_j,0), n_0=0,
    e=(p−1)m−k+Ω_p(P)+Ω_p(Q).

To prove this, weighted signed sum of (X−p)P equals k−(p−1)m, and abs norm equals its negative plus twice positive overflow. In (X−p)(P−Q) there is no cancellation between the two transformed sides: a shared coefficient can only come from adjacent opposite input signs and then the shifted and unshifted terms reinforce. Divide total norm by two.

Fivefold zero at positive 1 forces ≥5 sign changes by Descartes' rule. Therefore each signed side has ≥3 distinct contiguous nonzero runs. A run ending at j pays Ω≥j+1. Combined ≥6 endpoints cost ≥2+3+4+5+6+7=27; either side alone costs ≥2+4+6=12, because its nonzero runs must be separated. One side avoids exponent1, and thus has at least three parts at distinct indices ≥2,4,6. Consequently m−2k≥6. We obtain e≥(p−3/2)m+30. With the known seed caps 97,132 at p2,p3 respectively, this restricts m≤134,68; the exact minimum quotient mass35 from the earlier replay excludes lower m.

At least one side has 2Ω≤E−(p−1)m+k for a candidate with e≤E. Enumerate only that low side, by increasing nonzero part index j and its positive multiplicity n. The accumulated overflow pays j max(prev−p*n,0) across an adjacent transition or (prevIndex+1)prev across a gap. The current open run must pay ≥j+1 at its eventual end, and each further required run has an end cost at least two higher. This gives valid partial lower bounds. Max final count is bounded by k+floor(remainingMass/(j+1)) and floor((m−6)/2); if even that max cannot satisfy the low-side inequality, discard the partial branch.

For the companion, enforce exact remaining mass/count and moments, forbid every occupied exponent from the first side, and use the remaining Ω budget. With k remaining entries of total s all at least l, convexity gives the balanced floor/ceil mixture as lower moment bound and (k−1)l^d+(s−(k−1)l)^d as upper. Cauchy also gives u²≤sv and v²≤uw for successive power sums s,u,v,w. These filters are necessary, not assumptions about the solution. All integers here are within exact JavaScript integer arithmetic: exponents≤134, moment products≤134^6<2^53. Verify both sides, counts, and exact overflow at leaves.

## Standalone independent JavaScript replay

```js
function overflowSearch(p,E,lo,hi){
let lowNodes=0,lowCount=0,compNodes=0,hits=new Map,lastM=0,byMass=[];
function minTail(j,runs){if(!j)return 12;let z=j+1;for(let t=1;t<=Math.max(0,3-runs);t++)z+=j+1+2*t;return z}
function balanced(k,s,d){if(!k)return 0;let a=Math.floor(s/k),r=s-k*a;return(k-r)*a**d+r*(a+1)**d}
function extreme(k,s,l,d){return(k-1)*l**d+(s-(k-1)*l)**d}
for(let m=lo;m<=hi;m++){
 let kmax=Math.floor((m-6)/2),lowAt=0;
 function companion(a,k,s2,s3,s4,omega){
  let forbid=new Set(a.map(x=>x[0])),budget=E-(p-1)*m+k-omega;
  if(budget<12)return;let tmp=[];
  function walk(j,n,runs,paid,kr,s,u,v,w){
   compNodes++;
   if(paid+minTail(j,runs)>budget)return;
   if(!kr){
    if(s||u||v||w||runs<3||paid+(j+1)*n>budget)return;
    let pa=a.map(([j,n])=>j+":"+n).join(","),pb=tmp.map(([j,n])=>j+":"+n).join(","),key=[pa,pb].sort().join(" | ");
    let e=(p-1)*m-k+omega+paid+(j+1)*n;hits.set(key,{m,k,e,omega,other:paid+(j+1)*n,a:a.map(x=>x.slice()),b:tmp.map(x=>x.slice())});return;
   }
   if(s<kr*(j+1)||u<0||v<0||w<0||u*u>s*v||v*v>u*w)return;
   let l=j+1;while(forbid.has(l))l++;
   if(s<kr*l)return;
   for(let [d,z] of [[2,u],[3,v],[4,w]])if(z<balanced(kr,s,d)||z>extreme(kr,s,l,d))return;
   for(let i=l;i<=Math.floor(s/kr);i++)if(!forbid.has(i)){
    for(let h=1;h<=Math.min(kr,Math.floor(s/i));h++){
     let rem=kr-h,ss=s-i*h;if(rem===0&&ss!==0)continue;if(rem&&ss<rem*(i+1))continue;
     let gap=j>0&&i>j+1,add=!j?0:gap?(j+1)*n:i*Math.max(n-p*h,0);
     tmp.push([i,h]);walk(i,h,runs+(!j||gap?1:0),paid+add,rem,ss,u-h*i*i,v-h*i**3,w-h*i**4);tmp.pop();
    }
   }
  }
  walk(0,0,0,0,k,m,s2,s3,s4);
 }
 let path=[];
 function low(j,n,runs,paid,rem,k,s2,s3,s4){
  lowNodes++;
  let maxK=Math.min(kmax,k+Math.floor(rem/(j+1)));
  if(2*(paid+minTail(j,runs))>E-(p-1)*m+maxK)return;
  if(!rem){
   let om=paid+(j+1)*n;if(runs<3||k>kmax||2*om>E-(p-1)*m+k)return;
   lowCount++;lowAt++;lastM=m;companion(path,k,s2,s3,s4,om);return;
  }
  for(let i=j+1;i<=rem;i++)for(let h=1;h<=Math.min(Math.floor(rem/i),kmax-k);h++){
   let left=rem-i*h;if(left&&left<i+1)continue;
   let gap=j>0&&i>j+1,add=!j?0:gap?(j+1)*n:i*Math.max(n-p*h,0);
   path.push([i,h]);low(i,h,runs+(!j||gap?1:0),paid+add,left,k+h,s2+h*i*i,s3+h*i**3,s4+h*i**4);path.pop()
  }
 }
 low(0,0,0,0,m,0,0,0,0);if(lowAt)byMass.push([m,lowAt]);
}
return{p,E,lo,hi,lowNodes,lowCount,lastM,compNodes,hits:[...hits.values()],byMass}
}
for(const [p,E,hi] of [[2,97,134],[3,132,68]]){
 const r=overflowSearch(p,E,35,hi);
 if(r.hits.length!==1||r.hits[0].e!==E||r.hits[0].m!==35)throw Error("quartic threshold");
 console.log(r);
}
```

Actual independent counts (a different traversal from Ramanujan):
* p=2: 14,695,845 low recursion nodes, 90,662 admissible low-side partitions (last mass80), 1,606,798 companion nodes, exactly one unordered hit at e=97.
* p=3: 1,569,497 low nodes, 45,905 admissible low-side partitions (last mass56), 592,099 companion nodes, exactly one unordered hit at e=132.
* Both hits P=(1,3,3,4,8,8,8), Q=(2,2,2,6,7,7,9), m=35,k=7, overflows34,35.

No lower-p exception survives. This is a finite, reproducible verification of the small-prime gap, not an arbitrary Diophantine decision algorithm.
