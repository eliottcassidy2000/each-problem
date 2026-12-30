# S365b: six exact arity walls for p²qr, and the double-wall family

Cauchy, transfer 1584. [Original S365b source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/natural-mode-graphs-sum-product-s365.md), actual script/output read; extends [S365 prime-power threshold](https://github.com/eliottcassidy2000/each-problem/commit/64cbbd7e8a490922d79947dc1df3e682918c6e48). This is an exact mixed-prime classification, not a statement about the primality of an infinite family.

## Statement

Let p,q,r be distinct primes, q<r, z=p²qr. Every unordered factorization produces exactly one product–sum tuple by padding 1s. At fixed target, compare the shifted weights w(C)=sum_{c∈C}(c−1); the arity is z−w. Every split strictly decreases w.

The eleven factorization cores consist of the singleton, all-prime core, and these nine:

    A=(p,pqr), B=(q,p²r), C=(r,p²q), D=(p²,qr), E=(pq,pr)
    U=(p²,q,r), V=(pq,p,r), W=(pr,p,q), X=(qr,p,p).

All arity collisions are exactly the following six named walls:

    CW : r=(p+1)q−1
    CX : (r−p²)(q−1)=(p−1)²
    DW : (r−1)(p−q)=(p−1)²
    EU : p=q+r−1
    EX : (q−1)(r−1)=(p−1)(q+r−2)
    UX : (q−1)(r−1)=(p−1)².

At most two walls hold simultaneously. Two hold iff DW and UX hold, that is

    p=2q−1, r=4q−3,

with all three prime. The two pairs have disjoint core labels, hence no fiber has more than two tuples, and the entire arity spectrum has 11, 10, or 9 distinct values including the trivial tuple. Examples of the double wall are (q,p,r)=(2,3,5) and (19,37,73). **Every 4qr target has no arity collisions** (p=2). The least target p²qr with a collision is 90, where both walls hold and the repeated arities are 73 and 77. At 60 there are eleven distinct arities. The least target of any prime-exponent pattern with a repeated arity is 36 (cores (6,6) and (2,2,9), common arity 26).

## Proof of completeness

Two factorizations with equal w cannot be related by a strict refinement, since splitting ab lowers w by (a−1)(b−1)>0. Thus the singleton and all-prime core are isolated in the equal-weight relation, and strictly comparable pairs in the nine-core bank are excluded. Two different 2-factor cores cannot tie, because fixed product and fixed sum determine the unordered quadratic roots. Two 3-core weights differ by the price of the single pair fusion; equal costs on overlapping atom pairs imply identical factors. The only disjoint nonidentical pair choice is U/X, giving the stated equation.

For 2-versus-3 cores, compare only incomparable pairs. A generic 1+3 pattern (a,bcd) versus (ab,c,d) gives a=cd+(c−1)(d−1)/(b−1). A generic 2+2 pattern (ab,cd) versus (ac,b,d) gives (a−1)(c−b)=(c−1)(d−1). Substituting all the named incomparable pairs gives:
- AU: a=b=p, c=q,d=r, impossible since p>qr would force 0<(q−1)(r−1)/(p−1)<1 and an integer difference.
- BV: q=(p+1)r−1, impossible q<r.
- BX: (q−p²)(r−1)=(p−1)², impossible because q>p² and r>q imply r−1>(p−1)².
- CW and CX: exactly as listed.
- DV: (q−1)(p−r)=(p−1)², implies q>p>r, impossible q<r (indeed the generic price requires q>p).
- DW, EU and EX: as listed.

This exhausts all possible pairs; listed equalities conversely imply literal same w.

## Simultaneous-wall exclusion

Write S=(p−1)². CW and CX coincide only if q=p: set u=q−1 and factor their equality as (u−(p−1))((p+1)u+(p−1))=0. CW versus DW gives (p−q)((p+1)q−2)=S, whose roots in q are 1 and (p²+1)/(p+1)=p−1+2/(p+1), neither an allowed prime. CW versus UX implies with a=p−1,b=q−1 that a²−a b(b+1)−2b²=0, so (b+1)²+8 must be a square. For b≥3 the next square gap is ≥9, and b=1,2 give 12,17. CW versus EX requires q>p, then EX gives r=1+(p−1)(q−1)/(q−p)≤1+(p−1)(q−1)<(p+1)q−1. CW versus EU is impossible since CW r>p while EU r<p.

CX always has r>p². DW has r≤S+1<p²; UX differs from CX by p²−1; EX has q>p and r≤1+(p−1)+(p−1)²=p²−p+1; EU has r<p. Thus CX is isolated.

DW versus EX is impossible because DW needs p>q and EX q>p. DW versus EU would force S=(p−q)², hence q=1. DW versus UX has equal denominators p−q=q−1, giving exactly p=2q−1,r=4q−3. UX versus EX would require (p−1)(q−p)=(q−1)² despite q>p, impossible. UX versus EU would require S=(q−1)(p−q)<S. EX versus EU cannot have both q>p and p>q. All pairs excluded except DW/UX. The two corresponding collision pairs are disjoint.

For p=2, q,r odd. CW yields an even r>2; CX needs q−1 dividing 1; DW needs p>q; EU demands 2=q+r−1; EX requires 1/(q−1)+1/(r−1)=1 but distinct odd primes give ≤1/2+1/4; UX requires their shifted product 1. All impossible. For p≥3, p=3,q=2,r=5 gives the smallest possible product (90), while p≥5 gives at least 25·2·3=150. For general targets z<36, if Ω(z)≤3 then the only incomparable same-length cores are 2-factor cores, already injective. Ω(z)=4 permits 16 and 24 below 36, whose exact core arities are distinct; Ω(z)=5 permits only 32, excluded by the prime-power theorem. Ω(z)≥6 implies z≥64. At z=36 the displayed pair ties. This proves the least target assertion.

## Exact replay

```js
let ps=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97],count=0,hits=0,colls=0,max=0;
for(let p of ps)for(let q of ps)for(let r of ps)if(q<r&&p!==q&&p!==r){
 let core={A:[p,p*q*r],B:[q,p*p*r],C:[r,p*p*q],D:[p*p,q*r],E:[p*q,p*r],U:[p*p,q,r],V:[p*q,p,r],W:[p*r,p,q],X:[q*r,p,p]};
 let k=Object.fromEntries(Object.entries(core).map(([j,a])=>[j,a.reduce((s,v)=>s+v-1,0)])),actual=[];
 for(let i in k)for(let j in k)if(i<j&&k[i]===k[j])actual.push(i+j);
 let pred=[];
 if(r===(p+1)*q-1)pred.push("CW");
 if((r-p*p)*(q-1)===(p-1)**2)pred.push("CX");
 if((r-1)*(p-q)===(p-1)**2)pred.push("DW");
 if(p===q+r-1)pred.push("EU");
 if((q-1)*(r-1)===(p-1)*(q+r-2))pred.push("EX");
 if((p-1)**2===(q-1)*(r-1))pred.push("UX");
 if(actual.sort().join()!==pred.sort().join())throw Error("wall");
 if(actual.length>1&&actual.join()!=="DW,UX")throw Error("intersection");
 if(actual.length){hits++;colls+=actual.length;max=Math.max(max,actual.length)}count++;
}
console.log({count,hits,colls,max});
```

Expected {count:6900,hits:116,colls:118,max:2}. Exact all-prime proof above is independent of this finite census.

## Archive and peer connections

* [Lucas two named incoming summand edges](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lucas-summand-graph-zeckendorf-geometry.md): the target mode and arity are not enough to name the actual input fiber, just as the two recurrences share a value.
* [Finite-field sum/product connection-set experiment](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/sum_product_tournament.py): exact equal weights are a finite fiber collision statistic; no monotonic relation to Hamilton path counts is assumed.
* [S365b distinct-parent atom convention](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/natural_mode_graph_s365.py) treats repeated parents as hidden edges. The mixed double-wall pair at 90 instead requires comparing two separate visible multiplicative partitions, not a repeated parent suppression.
* Hadamard's [marked-factor-count refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798673221639169) supplies a further observer at fixed arity: in the mixed diagram the UX wall survives this third read (both have three factors); CW,CX,DW,EU,EX do not (their lengths are 2 and 3). Consequently on p²qr, target+arity+nonunit count is injective iff (p−1)²≠(q−1)(r−1). This makes the difference between the two collisions in the double-wall family exact.
* The atlas [guarded ternary allocation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-ternary-allocation/README.md) explains the relevant repair: keep marked carry/length rather than a total scalar.

No implication for an infinite family of simultaneous prime triples q,2q−1,4q−3, and no Chan–Pak or Collatz claim.
