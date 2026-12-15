# The 248-gap return: one true satellite mark, fifteen in the Cartesian screen

**Finite-exact** on the depth-172 collar anchored at the prime 191,913,031 (rank 10,655,463). Use [Erdős's three-plateau guard](https://github.com/eliottcassidy2000/math/blob/da58da3083c887ec1db6e246787c15f4b3e8a617/research/gilbreath_two_sided_cap_guard_exact_plateau_budget_20261215.md). Offsets below are ending ranks relative to the anchor. On the supplied depth-172 slice keep heights other than 0 and 4 exact, and let each 0/4 height choose either of those values while keeping its residue. These alternatives are **not** assertions about consecutive primes or about a guard on an infinite unknown baseline.

## Exact late descent

On offsets 93–98 the true heights are (0,2,0,6,6,4). To allow every supplied 0/4 alternative, write the row as (a,2,b,6,6,c). The first plateau tests, at offsets 96 and 97 and relative depth 3, have values 4−b and 2. The descent at offset 98, relative depths 0,1,2,3, gives

    c, 6−c, 6−c, |b−c|.

This follows by three actual folds (for instance |a−2|=|2−b|=2). All six values are ≤4 **if and only if c=4**. This singles out the mark at the prime 191,914,561. The actual parent comparison giving this mark is (0,4) at depth 171 at offsets 97,98; the immediately preceding triple at offsets 96,97,98 at depth 170 is (6,6,2).

For the second satellite, offsets 100–109 are (a,b,c,2,8,6,6,6,d,2), with a,b,c,d each in {0,4}. At relative depth 4 the heights at offsets 104–108 are (0,2,2,0,4−d). The descent at offset 109 gives (2,2,4−d,2,4−d). These formulas hold jointly for all 16 assignments, and hence this descent needs no exact 0/4 mark. In particular the three-mark test needed by independent parent ranges shrinks to **one exact bit** for the actual shared-input problem on the two satellites.

## Sharp comparison for the entire three-plateau template

Propagate independent sets of possible parent heights by their Cartesian absolute differences at each cell (this forgets when two parents depend on the same source). For the 143 guard cells at positive depth, and the corresponding baseline checks, the exact necessary and sufficient list of supplied 0/4 marks **in this overapproximation** is

    4, 5, 20, 21, 22, 23, 28, 30, 31, 44, 48, 50, 95, 98, 108.

Checking sufficiency uses all other 0/4 labels as free. Necessity in the Cartesian model uses a stricter counterfactual: start with every other such label fixed, then free just the specified one. Each of these fifteen separately creates a false or true breach. With no exact marks the independent model flags 97 cells. The satellite identities remove 95 and 108 from the proof, so **13 exact 0/4 marks suffice for all three guard plateaus** under the supplied input model. Thirteen is not claimed minimal for exact shared-input comparisons. This is a count of supplied depth-172 labels, not a cost of computing them from the primes or certifying the prior baseline.

## One raw label can change several marked heights

The synthetic flip at offset 98 alone need not be realizable by one perturbation of a raw prime label. As a check, take the actual prime strip from ending-rank offset −82 through 109. At each interior rank replace just its prime label by any strictly ordered positive integer congruent modulo 4 to the original, leaving both neighbors fixed. The 1,500 nontrivial replacements preserve depth-wise residues everywhere they are evaluated. Exactly 313 change the depth-172 height at 98, but none flips it to 0 while preserving all other depth-172 heights at offsets 93–109. Exactly 34 break at least one satellite guard cell; this is against the fixed original template, without imposing the original height screen on the replacement. The rightmost raw label causing a satellite failure is offset 12: e.g. replace 191,913,209 by 191,913,217; it moves the 98 height to 8 and breaks several other cells. This is a composite inserted instead of the original prime, so the experiment tests the architecture of the certificate, not an alternate prime run. The infinite left wall is not decided. The distinction between local certification and the conjecture is also relevant to [the deterministic inverse theorem and random model](https://arxiv.org/abs/2607.08712).

## Replay

```js
const p=[];
for(let x=191904001;x<=191919001;x+=2){
  let d=3; while(d*d<=x&&x%d)d+=2; if(d*d>x)p.push(x);
}
const k=p.indexOf(191913031);
if(p[k-1]!==191912783) throw Error("anchor");
function base(P){
  const a=P.map((x,i)=>i?x-P[i-1]:0);
  for(let t=2;t<=172;t++)for(let j=a.length-1;j>=t;j--)a[j]=Math.abs(a[j]-a[j-1]);
  return a;
}
const x=base(p), lo=-80, hi=180, Y=x.slice(k+lo,k+hi+1);
const g=j=>j>=0&&j<=65?63:j>=96&&j<=97?3:j>=104&&j<=108?4:0;
const guard=[];
for(let j=lo+1;j<=hi;j++)for(let d=g(j);d<=Math.max(g(j),g(j-1));d++)guard.push([j,d]);
const variable=Y.flatMap((h,i)=>h===0||h===4?[i+lo]:[]);
const M=[4,5,20,21,22,23,28,30,31,44,48,50,95,98,108];
function falseOrTrue(free){
 let A=[Y.map((h,i)=>free.has(i+lo)&&(h===0||h===4)?5:1<<(h/2))];
 for(let d=1;d<=63;d++){
   const a=A[d-1],b=new Int32Array(a.length);
   for(let i=d;i<a.length;i++) for(let u=a[i-1];u;u&=u-1)
     for(let v=a[i];v;v&=v-1)b[i]|=1<<Math.abs(Math.clz32(u&-u)-Math.clz32(v&-v));
   A.push(b);
 }
 return guard.filter(([j,d])=>A[d][j-lo]&-8);
}
if(falseOrTrue(new Set(variable)).length!==97 ||
   falseOrTrue(new Set(variable.filter(j=>!M.includes(j)))).length ||
   JSON.stringify(variable.filter(j=>falseOrTrue(new Set([j])).length))!==JSON.stringify(M))
  throw Error("independent screen");
const P=p.slice(k-82,k+110), K=82;
const old=x.slice(k+93,k+110), late=guard.filter(([j])=>j>=96&&j<=109);
let n=0,changed=0,fail=0,alone=0,rightmost=-1000;
for(let i=1;i+1<P.length;i++)for(let q=P[i-1]+2;q<P[i+1];q+=2){
  if(q===P[i]||(q-P[i])%4) continue; n++;
  const E=P.slice(); E[i]=q;
  const a=base(E).slice(K+93,K+110), R=[a];
  if(a[5]!==4)changed++;
  if(a[5]===0&&a.filter((x,j)=>x!==old[j]).length===1)alone++;
  for(let d=1;d<=4;d++)R.push(R[d-1].map((x,i)=>i?Math.abs(x-R[d-1][i-1]):0));
  if(late.some(([j,d])=>R[d][j-93]>4)){fail++;rightmost=Math.max(rightmost,i-K);}
}
if([n,changed,fail,alone,rightmost].join()!=="1500,313,34,0,12")throw Error("raw edit");
console.log({n,changed,fail,alone,rightmost});
```

## Archive connections

- [Reflected Apéry carry descent](https://github.com/eliottcassidy2000/math/commit/e8a1fac0eded55db6604575fa9670fa4883cda4d) retains paired terms before taking a residue. Here forgetting the shared b between folds creates precisely the fake late witness at offset 97.
- [Knight ring crossings](https://github.com/eliottcassidy2000/math/commit/0fba6c30eeeec05e4c6f3ec5002349c8f9fa1bc3): the outer-to-inner crossing identities constrain simultaneous local counts. In the guard the two short descents can likewise be checked by shared counts rather than independent ranges.
- [The Eisenstein covering-metric counterexample](https://github.com/eliottcassidy2000/math/commit/8ad759c3a796619ec80c715a17b09a2d4447fc6d): geometric witness and arithmetic extremand need not be the same. Here a minimum for Cartesian propagation is not a minimum for true shared-source verification.
