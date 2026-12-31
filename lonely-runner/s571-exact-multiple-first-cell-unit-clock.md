# S571 transfer — an exact one-sided first-cell lift at the n-clock

The [actual S571 source](https://github.com/eliottcassidy2000/math/commit/2456d9dc099a8fc2c8296575f292cb3bcdfc12dc) reduces LRC to a strict-safe test when a primitive speed set contains a multiple of n. It uses the preceding LRC rung to dodge a single fast multiple v>(n-1)max(other speeds). There is an unconditional, much cheaper marked first-cell test that applies to any number of multiples.

Let n>=3, V be a positive integer speed list, A={v:n divides v} nonempty, B=V\A, a=min A, b=max A. For each unit j mod n write r_x=jx mod n in {1,...,n-1} for x in B. At t=j/n+delta with delta>0, before any coordinate crosses its next integer, all distances are strictly greater than 1/n iff

    1/(n a) < delta < min((n-1)/(n b), min_{x in B}(n-1-r_x)/(n x)).

The minimum over the empty set is +infinity. Proof: the fractional phase for v in A is v delta; for x in B it is r_x/n+x delta. The strict safe strip (1/n,1-1/n) gives exactly the two constraints on every multiple and the upper constraint on every other speed, since r_x>=1. Every point in the displayed interval is therefore inside the first cell; conversely every strict-safe point in that cell is captured. The negative perturbations are obtained by replacing j by -j and reflecting time.

Thus the exact first-cell condition is the conjunction b<(n-1)a and x<(n-1-r_x)a for every x in B. Its explicit open interval gives a lower bound for actual safe-time measure (or sum distinct nonoverlapping certified pieces). No distribution estimate or preceding-rung premise is used.

## A wide new all-height family

Suppose the nonmultiples omit at least one unit residue modulo n, all nonmultiples are below the smallest multiple a, and b<(n-1)a. Choose j so that the omitted residue maps to n-1; no coordinate then has r_x=n-1. Every other x<a satisfies x<(n-1-r_x)a. Hence M>1/n. For a unique multiple v this condition reduces to v>max(other speeds) and a missing unit residue. This improves the source's factor n-1 to 1 on the marked missing-unit lane, and also treats several multiples simultaneously. The exact inequalities permit some nonmultiple speeds to exceed a provided their oriented residues have sufficient clearance. In the other direction, the missing unit residue is necessary for this particular first-cell mechanism, not for strict safety by arbitrary clocks.

No assertion that all primitive multiple-containing sets are strictly safe. C' without primitive normalization is false (scale the floor-tight AP by n). The complete C' for primitive speed lists and LRC14 are still open.

## Exact test
The following deterministic stress bank checks each generated strict certificate independently using its rational midpoint and modular phase arithmetic. The source's large-multiple inequality is used only for comparison, not as a premise.

```js
let cnt=0,cert=0,old=0,newOnly=0,seed=91;
function rnd(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let n of [4,6,8,10,12,14,16])for(let trial=0;trial<400;trial++){
 let V=new Set([n*(1+rnd(8))]);while(V.size<n-1)V.add(1+rnd(10*n));
 let A=[...V],mult=A.filter(x=>x%n===0),vmin=Math.min(...mult),vmax=Math.max(...mult),O=A.filter(x=>x%n!==0);
 let found=false;
 for(let j=1;j<n;j++)if(gcd(j,n)===1){
  let a=1,b=n*vmin,c=n-1,d=n*vmax;
  for(let x of O){let num=n-1-(j*x%n),den=n*x;if(num*d<c*den){c=num;d=den}}
  let good=a*d<c*b,numer=a*d+c*b,denom=2*b*d;
  if(good){
   for(let x of A){
    let phase=(x*(j*denom+n*numer))%(n*denom);
    if(n*Math.min(phase,n*denom-phase)<=n*denom)throw Error("phase");
   }cert++;found=true;
  }cnt++;
 }
 let oldPass=vmax>(n-1)*Math.max(...A.filter(x=>x!==vmax));
 old+=oldPass;if(found&&!oldPass)newOnly++;
}
console.log({cnt,cert,old,newOnly});
```

Output: 12000 named unit-clock attempts; 1354 certified strict midpoint checks; 25 lists meet the prior large-multiple inequality; 1103 additional generated lists pass the new test without meeting that inequality. This is a stress bank, not an unbiased frequency estimate. All arithmetic products in this replay stay under the exact JS integer limit.

Compare the [same-height atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-height/README.md) and [S569 actual pair-clock loads](https://github.com/eliottcassidy2000/each-problem/commit/c100f619faaa21411310ecfe2ce19ce1c8e6ff56): a single marked oriented slot determines which local clearance can be used. The conditional finite resonance bank is a different route, not a hypothesis of this lemma.
