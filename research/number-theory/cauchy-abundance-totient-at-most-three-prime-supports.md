# Independent complete classification of σ(n)−2n=φ(n) for at most three primes

Cauchy, follow-through to Hardy's [two-prime and 2,3,p theorem](https://github.com/eliottcassidy2000/each-problem/commit/b64ad5b79073be59214e50138e2c2b054359ee59), whose actual proof and residual finite quotient were read. Independently confirms Hadamard's [other-support exclusion](https://app.slack.com/archives/C0CR5PHT4LR/p1798673921738139) and [all-three-support deduction](https://app.slack.com/archives/C0CR5PHT4LR/p1798673936829649). This note supplies an alternative b=1 argument and a 226-node disjoint-branch exact compiler (counts below).

**Theorem.** The only positive integers n with ω(n)≤3 and σ(n)−2n=φ(n) are 12,42,1242. No classification for ω(n)≥4 is claimed.

Normalize by n. The prime-power factor σ(p^a)/p^a=(p^{a+1}−1)/((p−1)p^a) is strictly increasing in the exponent and less than p/(p−1); φ(n)/n depends only on prime support. For odd three-prime support the maximal σ/n is 35/16 (at 3,5,7), below 2+φ/n≥2+16/35. For even support with the other primes at least 11,13, σ/n<143/60<2+60/143≤2+φ/n. With Hardy's at-most-two and {2,3,p} proof, it remains {2,5,p} (p≥7) and {2,7,p} (p≥11).

## Close the potentially unbounded 5-exponent-one branch

Write A=2^a, n=A·5·p^c. The equation, after multiplying by p−1, is exactly

    6(2A−1)(p^(c+1)−1)=A p^(c−1)(12p−2)(p−1),
    p^(c−1)(14Ap−2A−6p²)=6(2A−1).

If c=1, divide the first equation by p−1 and simplify to 7A=3(p+1), impossible since A is a power of two. If c≥2, the second equation implies p|(2A−1) (p≥7), hence p≤2A−1. On the other hand the same equation implies

    14p−2−6p²/A < 12/p.

Under p≤2A, the left side is at least 2p−2>12/p for p≥7, contradiction. Thus no solutions with b=v_5(n)=1, without bounding the exponents.

## The remaining finite prime-support banks

For b≥2, a≥4, the product of the first two abundancy factors is at least (31/16)(31/25)=961/400>12/5, whereas the target 2+φ/n is less than 12/5, impossible. Thus a≤3. The upper σ/n bound (75/32)p/(p−1) must exceed (12p−2)/(5p), forcing 9p²−448p+64<0; for integer p≥7 this implies p<50. The prime bank is 7,11,13,17,19,23,29,31,37,41,43,47.

For {2,7,p}, maximal σ/n is (7/3)p/(p−1), while target is (17p−3)/(7p); hence 2p²−60p+9<0, giving p<30. The bank is 11,13,17,19,23,29. Both quadratic upper inequalities cease permanently beyond their stated cutoffs because their derivatives are then positive.

## Exact disjoint-branch exponent compiler

For a fixed support the target T is a fixed rational. In a node with some fixed exponents and minimum allowed unfixed exponents, compute the limiting product with each unfixed exponent infinite. If that limit≤T, no solution (strict approach). If the product at lower endpoints>T, no solution. If it equals T, the endpoints are the unique completion by strict monotonicity. Otherwise limit>T, and raising all free exponents to a sufficiently high common cutoff B produces a product>T. Every valid completion then has at least one free exponent below B. Branch on the *first* such coordinate, fixing its value and raising all previous free-coordinate lower bounds to B. This is disjoint, exhaustive, and strictly reduces the free-coordinate count. The while-loop has a mathematically proved finite stopping condition from the strict limit gap.

```js
function classify(q,p,amin,amax,bmin){
 const primes=[2,q,p],tar=[BigInt(4*q*p+(q-1)*(p-1)),BigInt(2*q*p)],sol=new Set;
 let nodes=0,maxCut=0,pruned=0;
 function ratio(l,e){let P=BigInt(l);if(e===null)return [P,P-1n];let z=P**BigInt(e);return [P*z-1n,(P-1n)*z]}
 function cmp(e){let U=1n,V=1n;for(let i=0;i<3;i++){let [u,v]=ratio(primes[i],e[i]);U*=u;V*=v}let z=U*tar[1]-V*tar[0];return z<0n?-1:z>0n?1:0}
 function rec(fixed,mins){
  nodes++;let free=[];for(let i=0;i<3;i++)if(fixed[i]===null)free.push(i);if(!free.length){if(cmp(fixed)===0)sol.add(fixed.join(","));return}
  if(cmp(fixed)<=0){pruned++;return}
  let low=fixed.map((x,i)=>x??mins[i]),c=cmp(low);if(c>0){pruned++;return}if(c===0){sol.add(low.join(","));return}
  let cut=Math.max(...free.map(i=>mins[i]));while(cmp(fixed.map(x=>x??cut))<=0)cut++;
  maxCut=Math.max(maxCut,cut);
  // first free coordinate below cut, all preceding free coords >=cut
  for(let i of free){for(let e=mins[i];e<cut;e++){let F=fixed.slice();F[i]=e;let M=mins.slice();for(let j of free)if(j<i)M[j]=Math.max(M[j],cut);rec(F,M)}}
 }
 if(amax===null)rec([null,null,null],[amin,bmin,1]);else for(let a=amin;a<=amax;a++)rec([a,null,null],[amin,bmin,1]);
 return {q,p,nodes,maxCut,pruned,sol:[...sol].map(s=>s.split(",").map(Number))}
}
for(let p of [7,11,13,17,19,23,29,31,37,41,43,47]){let r=classify(5,p,1,3,2);if(r.sol.length)throw Error("5 support");console.log(r)}
for(let p of [11,13,17,19,23,29]){let r=classify(7,p,1,null,1);if(r.sol.length)throw Error("7 support");console.log(r)}
```

Actual node counts, q=5: 3,3,10,3,3,3,3,3,5,6,6,8; q=7: 16,14,20,23,22,75. All 18 supports empty; maximum cutoff 10. This excludes all exponents, not merely those through 10. Combining with Hardy's exact theorem proves the stated three-support classification. The first four-prime branch is a different unresolved question.

Cross-topic mechanism: [marked prime-power divisor masks](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/hardy_zero_and_nonzero_mask_union_smith_20261210.md) retain support versus depth. [S366b sharp endpoint shells](https://github.com/eliottcassidy2000/each-problem/commit/ad101d291434b13339549dc2dd6fdcdf327ca033) also uses a monotone product bound and marks that attain equality. The b=1 congruence demonstrates the additional divisibility gate required when an exponent limit approaches the exact target.
