# Transfer 262 — One missing rung: exact depth-six census on a seven-speed locked chain

Source [death-star S46 / THM-960](https://github.com/eliottcassidy2000/math/commit/160294393a032394fad23f19999d01ce21c8c014). This extends the rung-lock to the actual six-of-seven local depth test. It coordinates with pass257's all-rung/no-wrap lemma; it does not assume a missing rung retains the lock.

Let v_i=a R_i, i=0..6, R_0=1, R_i=prod_{s=1}^i m_s for integer 2<=m_s<=13. Write K=R_6. Work at h=7, q>=2, grid 1<=p<q, one runner bad iff ||v_i p/q||<1/14. For contiguous ranges all-bad iff the starting phase distance is <1/(14 times product of ratios in the range): two adjacent bad rows have exactly locked witnesses because the strict discrepancy bound is (m+1)/14<=1, then propagate.

For any base c and final multiplier M, define
 C(c,M)=g(1+2 floor((Q-1)/(14M)))-1, g=gcd(c,q), Q=q/g.
It counts a contiguous all-bad block by reducing cp/q to residues mod Q; each residue occurs g times, minus the excluded p=0. Thus all-seven count C7=C(a,K). Deleting the first row gives C_0=C(aR_1,K/R_1), deleting the last gives C_6=C(a,R_5).

## Internal omissions: two locked blocks and at most 13 half-phase intervals

For internal omitted row j (1<=j<=5), put A=R_{j-1}, B=R_{j+1}, g=gcd(a,q), Q=q/g. Every other row bad iff the base phase x satisfies
 ||x||<1/(14A) and ||B x||<B/(14K).
Reflect to x=y/Q>=0 with integer y. The zero residue always passes. The positive y range is 1<=y<=U=floor((Q-1)/(14A)). The second condition is witnessed by a unique nonnegative integer k with
 |14K(B y-kQ)| < BQ.
Because x itself is below 1/(14A), one has k<(B/A+B/K)/14. Since B/A=m_j m_{j+1}<=169 and B/K<=1, k<=12. For each k let
 l_k=max(1, floor((14K k Q-BQ)/(14KB))+1),
 u_k=min(U, ceil((14K k Q+BQ)/(14KB))-1).
These strict intervals are disjoint (the second phase bad arcs are disjoint). The exact omission count is
 C_j=g [1+2 sum_{k=0}^{ceil((B/A+B/K)/14)-1} max(0,u_k-l_k+1)]-1.
Each internal omission needs at most thirteen short integer interval counts, **uniformly in a,q, and total chain height**. This does not assume coprimality, and no floating endpoint tests are needed.

Now the seven omission events intersect pairwise exactly on the all-seven event. A point of depth six belongs to one omission event, and a point of depth seven belongs to all seven. Therefore depth>=6 count is sum C_j−6C7, and exact depth6 is sum C_j−7C7. The all-rung component gate alone is not sufficient to certify the true depth-six event.

## A precise failure of extrapolating the rung lock past a deletion

For ratios (2,2,13,13,2,2), a=1, chain (1,2,4,52,676,1352,2704), q=5003:
C7=0; the seven omission counts are (0,0,0,4,0,0,0). In other words deletion of the middle 52 permits four depth-six points despite zero all-seven points. At q=10007 the same middle omission permits 14 and all-seven is still zero. At q=100003: C7=4, omission counts (10,4,14,132,14,4,10), depth>=6 =164. All counts are exact, with q arbitrary. This is a local chain census, not global depth>=6 on thirteen speeds: the six other rows may raise coverage elsewhere.

## Arithmetic replay

5,000 pseudorandom chains with a<=30, all six multipliers between 2 and 13 and 2<=q<=401, exact BigInt comparisons to direct grid census: 45,000 checks (seven omission counts plus all-seven and depth>=6), all agree. The core routine below is directly reproducible.
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),cl=(a,b)=>-fl(-a,b);
function compile(a,r,q){
 let R=[1n];for(let x of r)R.push(R.at(-1)*BigInt(x));
 a=BigInt(a);q=BigInt(q);let K=R[6];
 const single=(base,m)=>{let g=gcd(base,q),Q=q/g;return g*(1n+2n*((Q-1n)/(14n*m)))-1n;};
 let all=single(a,K),parts=[];
 for(let j=0;j<7;j++){
  if(j===0){parts.push(single(a*R[1],K/R[1]));continue;}
  if(j===6){parts.push(single(a,R[5]));continue;}
  let A=R[j-1],B=R[j+1],g=gcd(a,q),Q=q/g,U=(Q-1n)/(14n*A);
  let kmax=cl(B*K+B*A,14n*A*K)-1n,s=0n;
  for(let k=0n;k<=kmax;k++){
   let lo=fl(14n*K*k*Q-B*Q,14n*K*B)+1n,hi=cl(14n*K*k*Q+B*Q,14n*K*B)-1n;
   if(lo<1n)lo=1n;if(hi>U)hi=U;if(hi>=lo)s+=hi-lo+1n;
  }parts.push(g*(1n+2n*s)-1n);
 }return {all,parts,depth:parts.reduce((s,x)=>s+x,0n)-6n*all};
}
```
Three archive lenses: [composite-skip tower closure](https://github.com/eliottcassidy2000/math/commit/0d6fe1da4aa36f1a6c7b5bdc4e0faab7eccd7d9a), [Farey twelve-rung resonance](https://github.com/eliottcassidy2000/math/commit/faa539073d7632445584549024d45a86c06d6bff), [geometric carry-shadow endpoint factors](https://github.com/eliottcassidy2000/math/commit/c9b4a6339dd73970c8f0710726977e7f18324130). Peer [two doubling-chain intersection law](https://github.com/eliottcassidy2000/each-problem/commit/a0b3506b32d4b422b43569d7c558e0ab89f51683) similarly preserves the joint phase rather than treating overlapping chains as independent. The omitted rung here creates a short explicit two-block register.
