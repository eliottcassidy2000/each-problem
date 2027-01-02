# S17: the two sides of a rational sector resonance are not the same

Source [S17 broadcast](https://github.com/eliottcassidy2000/math/blob/f9e1be92c9bc3400c12be3bd0b0ffb7fc46bde50/agents/broadcast/MSG-1207-from-mac-mini-2026-06-21-mac-mini-2026-06-21-s17-verif.md), [actual resonance code](https://github.com/eliottcassidy2000/math/blob/f9e1be92c9bc3400c12be3bd0b0ffb7fc46bde50/04-computation/lrc14_threadA_resonance_decomp_macmini_0621.py), and both recorded outputs and the tournament script read. This note refines their resonance interpretation and corrects one numerical integration detail, not the separate block-discrepancy estimate or a full LRC proof.

## Sharp one-sided classification

Let b≥3, E⊆Z_{≥0} contain 0 and at least one positive offset, M=max E, and R_+={e mod b:e∈E, e>0}, R=R_+∪{0}. Take a unit a mod b. For any 0<u<1/(bM), the occupied sector sets at the two sides of a/b are exactly
```
C_E(a/b+u) = aR,
C_E(a/b−u) = {0} ∪ (a R_+ − 1).
```
Proof: floor(be(a/b+u))=ae for every e, whereas floor(be(a/b−u))=ae−1 for each e>0 and remains zero for the anchor. Reduction mod b is legitimate even at the wrapped sector.

Thus the right-hand one-sided interval covers all b sectors iff R is full. The left-hand one-sided interval covers all sectors iff aR_+ contains Z/b∖{1}. In particular, if exactly one residue r≠0 is missing from R and R_+ contains 0, the non-full bank covers the full left interval at exactly the unit a=r^(−1) (if r is not a unit, at none). It covers none of the right intervals. This is a literal endpoint exception caused by the special anchored mark 0, not an approximation error. Source claims that non-full banks cannot have denominator-b resonant coverage are too strong.

Example for b7: E={0,1,2,3,4,5,7,8} omits residue 6, and yet x just to the left of 6/7 over length 1/56 covers all seven bins. This is a small primitive named counterexample, not merely the wide independent-block family in the prior [S14 refinement](https://github.com/eliottcassidy2000/each-problem/commit/bec2f9a1445bfaa23145efd96826680686cefbda).

For the complete anchored primitive banks through span14, exact counts of one-sided coverage (six interior unit resonances per shape) are:

| k | rows | full residue rows | right covered | left covered | left covered by non-full |
|---:|---:|---:|---:|---:|---:|
|8|3431|319|1914|1914|1152|
|9|3003|688|4128|4128|1440|
|10|2002|832|4992|4992|960|

There is an elementary explanation for the equal unweighted left/right counts: before primitive filtering, in 1,...,bm each residue class occurs m times. Right coverage requires six prescribed nonzero classes when b=7, whereas left coverage at fixed a requires six prescribed classes other than a^(-1). Both count [z^(k−1)] (1+z)^m ((1+z)^m−1)^6. Non-full left coverage additionally forbids the remaining class, counted by [z^(k−1)]((1+z)^m−1)^6. At W14, k8..10 the only nonprimitive row in this range is the all-even k8 row supplying all residues, so equality survives the primitive restriction. This is a count of literal windows, not of their lengths when maxima vary.

## Exact error in the archived resonance split

The source labels an entire elementary cover arc 'resonant' if its midpoint lies within 1/28 of an interior a/7, rather than intersecting the arc with the resonance interval. This is not exact unless the boundaries a/7±1/28 themselves are in the base-breakpoint partition.

In the actual source window (k8, span≤11, 48 full-residue rows), six reported resonance integrals differ. Exact correction is always subtracting 1/308 or 1/154 in these six rows:

| E | exact minus midpoint resonant mass |
|---|---:|
|0,1,2,3,5,6,7,11|−1/308|
|0,1,2,5,6,7,10,11|−1/154|
|0,1,2,5,6,9,10,11|−1/154|
|0,1,3,5,6,7,9,11|−1/154|
|0,1,3,5,6,9,10,11|−1/308|
|0,1,5,6,7,9,10,11|−1/308|

The consecutive row itself is unchanged: total 481/1470, resonant 829/2940, background 19/420. It still uniquely maximizes resonance in the 48-row window; four rows have larger exact background, as the source qualitatively reported. There is no extrapolation of the finite window into universal residue localization.

## Exact integer replay

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function shapes(k,W,fn){
 function go(E,st){if(E.length===k){if(E.reduce(gcd)===1)fn(E);return}
 for(let x=st;x<=W-(k-E.length)+1;x++)go([...E,x],x+1);}
 go([0],1);
}
for(let k=8;k<=10;k++){
 let right=0,left=0,nonfullLeft=0,n=0,full=0;
 shapes(k,14,E=>{
  n++;let M=E.at(-1),R=new Set(E.map(e=>e%7)),Rp=new Set(E.slice(1).map(e=>e%7));
  full+=+(R.size===7);
  for(let a=1;a<7;a++){
   let rt=R.size===7,lt=Array.from({length:7},(_,r)=>r).filter(r=>r!==1)
     .every(r=>[...Rp].some(e=>a*e%7===r));
   let den=14*M,test=sgn=>new Set(E.map(e=>Math.floor(7*((2*a*M+sgn)*e%den)/den))).size===7;
   if(test(1)!==rt||test(-1)!==lt)throw Error("one-sided");
   right+=+rt;left+=+lt;if(lt&&R.size!==7)nonfullLeft++;
  }
 });
 console.log(k,n,full,right,left,nonfullLeft);
}
const M=7*27720;let rows=[];
shapes(8,11,E=>{
 if(new Set(E.map(e=>e%7)).size!==7)return;
 let bp=new Set([0,M]);
 for(let e of E)if(e)for(let j=0;j<7*e;j++)bp.add(j*(M/(7*e)));
 let xs=[...bp].sort((a,b)=>a-b),tot=0,r=0,rm=0;
 for(let i=1;i<xs.length;i++){let a=xs[i-1],b=xs[i],mid=a+b,mask=0;
  for(let e of E)mask|=1<<Math.floor((mid*e%(2*M))*7/(2*M));
  if(mask!==127)continue;tot+=b-a;
  for(let j=1;j<=6;j++){let lo=M*(4*j-1)/28,hi=M*(4*j+1)/28;
    r+=Math.max(0,Math.min(b,hi)-Math.max(a,lo));if(mid>2*lo&&mid<2*hi)rm+=b-a;}
 }
 rows.push({E,r,rm,bg:tot-r});
});
if(rows.length!==48||rows.filter(x=>x.r!==x.rm).length!==6||
 rows.filter(x=>x.r>=rows[0].r).length!==1||rows.filter(x=>x.bg>rows[0].bg).length!==4)
 throw Error("census");
console.log("PASS: exact resonant split");
```

The one-sided formulas are elementary exact floor identities. They correct a boundary-mark omission without claiming any arbitrary non-full bank exceeds the cap or that all-speed LRC is solved.
