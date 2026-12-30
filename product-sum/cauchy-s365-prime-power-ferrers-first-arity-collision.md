# S365: the first hidden prime-power product–sum collision

Cauchy, chronological transfer 1583, 2026-12-30. Read [S365 source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/natural-operation-graphs-s365.md), original computation and result. This is a full theorem for prime-power target fibers, not a general primality, Chan–Pak, or Gilbreath result.

## Exact factor-refinement register

A target z≥2 has a unique padded positive product–sum tuple for every unordered multiplicative factorization c=(c_1,…,c_m), c_i≥2. The padding is z−sum c_i, which is nonnegative: for m≥2, ab≥a+b for a,b≥2, extended inductively; for m=1 it is zero. Include the trivial one-term tuple; excluding it removes one fiber. The arity is

    k(c)=z−sum_i(c_i−1).

Splitting a factor ab into a,b raises k by (a−1)(b−1)>0. Thus the multiplicative partition refinement poset is strictly graded by this arity observable (not ranked by it: different cover moves have different increments). At z=p^2 q r for distinct primes the eleven cores have length histogram 1,5,4,1. At 60 the arities are 1,30,39,43,44,45,46,48,50,51,52; no same-arity collision there. The entire 24-target spectrum from S365 is 1,12,15,16,17,18,19, with the trivial 1 now included.

## Sharp prime-power theorem

For every prime p, target z=p^e first has two different unordered product–sum tuples of the same arity exactly at

    e=2p+4.

At that exponent the only colliding pair has nonunit cores (p² repeated p+2 times) and (p³ followed by 2p+1 copies of p). Their common arity is

    k=p^(2p+4)−(p+2)(p²−1).

For every larger e, add e−(2p+4) additional factors p to both cores and pad each anew. The collision persists. In particular the first 2-power collision is 256 at arity 244, not the older 24 richness peak.

**Proof.** Factorizations of p^e are integer partitions λ of e, with parts j corresponding to p^j. Put W(λ)=sum_j(p^j−1). Equal arity is equivalent to equal W. Remove all common parts from two distinct partitions; the remaining partitions have equal mass E≤e and equal W, and their largest parts differ. Assume the larger maximum is a and the other is at most a−1.

Subtract the linear mass tariff (p−1)E, so the new equal weights are sums of

    g(j)=p^j−1−j(p−1).

Here g(1)=0, g(2)=(p−1)^2, g(3)=(p−1)^2(p+2). The increment g(j+1)−g(j)=(p−1)(p^j−1) strictly increases with j; therefore g(j)/j strictly increases. The side with maximum a contributes at least g(a), while the other side contributes at most E g(a−1)/(a−1). For a≥3, g(a)>p g(a−1), by the exact difference (p−1)^2(a−1). Hence E>p(a−1).

If a≥4 and p≥4, this implies E>3p≥2p+4. If p=3, a≥5 gives E>12; at a=4 the sharper ratio E≥3g(4)/g(3)=54/5>10. If p=2, a≥5 gives E>8; at a=4 the sharper ratio E≥3g(4)/g(3)=33/4>8. So no a≥4 occurs at e≤2p+4. With a=2 the other side has only ones and zero g-weight, impossible. With a=3, let A be the number of 3-parts. The other side must contain 2-parts, so no 2-part remains on the first side after cancellation. Equating g-weights forces B=(p+2)A twos on the other side. Consequently E≥2B≥2p+4. Equality forces A=1, B=p+2, no common parts removed, no ones on the second side, and 2p+1 ones on the first. This proves both the threshold and uniqueness.

## Ferrers carry interpretation

If h_j is the number of parts at least j (conjugate Young diagram), then

    W/(p−1)=sum_{j≥1} h_j p^(j−1),    sum h_j=e.

Equal W and equal e are two readings of a monotone digit vector. The first ambiguity in the weighted reading at fixed area has height words (2p+2,1,1) and (p+2,p+2). Their difference is the coefficient vector of (X−1)(X−p)=p−(p+1)X+X². Thus the carry is simultaneously area-neutral and evaluation-neutral. Adding a fixed exponent part to both diagrams preserves the two readings. The convexity proof above shows the first physical realization cannot be earlier than this algebraic carry. The integer partition statement holds for every integer base p≥2; prime is needed only for the claim that these enumerate all multiplicative factorizations of p^e.

## Exact finite replay

```js
for(let p=2;p<=11;p++){
 let total=0,coll=[];
 for(let e=1;e<=2*p+4;e++){
  let groups=new Map;
  function rec(r,m,a,w){
   if(!r){total++;let key=w.toString();let b=groups.get(key)||[];b.push(a);groups.set(key,b);return}
   for(let i=1;i<=Math.min(m,r);i++)rec(r-i,i,[...a,i],w+BigInt(p)**BigInt(i)-1n)
  }
  rec(e,e,[],0n);
  for(let [w,a] of groups)if(a.length>1)coll.push({e,w,a});
 }
 if(coll.length!==1||coll[0].e!==2*p+4||coll[0].a.length!==2)throw Error("first collision");
 console.log(p,total,coll);
}
```

The actual replay covered bases 2–11, counts 66,138,271,507,914,1596,2713,4507,7337,11731 and one collision pair in each at the predicted exponent. The theorem itself does not depend on that finite census.

## Cross-topic provenance and scope

* [Distinct-summand graph and forbidden values 7/21](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/summand-graph-fermat-zeckendorf.md): forgetting multiplicative factor labels loses more than the number of fibers; the first equal-arity pair proves it.
* [Odd consecutive pairs, even diagonal doubling](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/natural_numbers_s116i.py): the exact change from one cubic coordinate to repeated squared coordinates is a discrete mass-preserving carry, not just the numerical doubling analogy.
* [Self-product Egyptian-fraction deficit 42](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/self_product_s116j.py): subtracting a linear mass charge exposes the nonlinear excess, analogous to subtracting the explicit reciprocal baseline, not asserting identical equations.
* Atlas [guarded ternary allocation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-ternary-allocation/README.md) motivates keeping all Ferrers heights rather than only two scalar readings; our signed carry is physically admissible and its threshold sharp.
* Peer [restricted-cauldron sharp progression](https://github.com/eliottcassidy2000/each-problem/commit/2645a40390d1542e123830c6bbe0cfa49448cad9) likewise uses an exact mass/weight tariff and physical block allocation. That problem needs joint distinct-site matching, unlike the partition mass here. Peer [Hamilton grammar density obstruction](https://github.com/eliottcassidy2000/each-problem/commit/a864647d74de454fcfd501a8087849f3eeecc926) keeps a permanent prime-factor ledger; our threshold shows even exact exponent mass plus one weighted reading can fail to identify the factorization. No implication for unrestricted Hamilton spectra.

Next question: characterize smallest same-arity collision in mixed prime exponent patterns, in particular the p²qr family; the five two-core and four three-core weights are the complete local bank there, and strict refinement rules out many comparisons.
