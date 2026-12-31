# Transfer 653 — critical saturated tightener fibers: isolated switch clock

Named archive index 2935, mac-mini:2026-07-03:S31, [actual receipt THM-612](https://github.com/eliottcassidy2000/math/commit/ec786885d91e991277aad7652e85535ea596825c). The archived single-odd-tightener argument was valid but did not establish general tight-denominator confinement. Existing [all-divisor orbit capacity](https://github.com/eliottcassidy2000/each-problem/commit/62011709f4fe2053cb73cf74abeaf81df5dce00d), [small-tightener conductor](https://github.com/eliottcassidy2000/each-problem/commit/6528b2b55afb1065d2b387f3d126f12ea8e386fb), and [saturated nonunit lift confinement](https://github.com/eliottcassidy2000/each-problem/commit/736faf3a20486f2d2c247568afce629ac1948cff) already extend the source in the nonintegral-capacity branch. The last note explicitly leaves the integral-grid critical case open. This is a new restriction there.

## An exact saturation dichotomy

Let h=1/14. Let S=mU union F (m>=2), F of f positive speeds not divisible by m, and let R={t:min_{u in U}||m u t||>h} be nonempty. For w in F put g_w=gcd(m,w), q_w=m/g_w, so an orbit of m shifted inputs has q_w distinct w-phases, each repeated g_w times. At generic t, danger count is at most g_w ceil(q_w/7). Suppose exact total capacity saturation,

    sum_{w in F} ceil(q_w/7)/q_w = 1.

Call a clock critical when 7|q_w. Each critical term is exactly 1/7; every noncritical term is a rational with denominator coprime to 7. Multiply the saturation equation by the lcm of all noncritical q_w and reduce modulo 7. The number of critical terms is divisible by 7. Since each term is strictly positive, either there are no critical clocks OR there are exactly seven tighteners, all critical. In particular nonintegral-capacity saturation is the whole saturated small-tightener lane f<=6, not just one possible case. If the seven are critical, the total can be one only without ANY noncritical tightener. This observation does not apply when total capacity exceeds one.

## A bound in the all-critical seven-clock branch

Assume seven distinct tightener speeds w_i are all units modulo m, 7|m, and the larger S has no clearance >h. Thus every generic t in R has a partition of its m shift labels into seven danger banks of m/7 labels each. Let W=max w_i. At t outside the boundary events all these masks are locally constant. The w_i mask changes exactly when

    m w_i t belongs to Z + theta,
    theta=0 if m/7 is even, theta=1/2 if m/7 is odd.

Indeed solving w_i(t+j/m) ≡ ±1/14 gives that condition, and coprimality of w_i with m indexes each grid phase once. The two signed endpoints give simultaneous events for that same speed because m/7 is an integer; the incoming and outgoing labels differ, since m>=7 and m/7<m. One change swaps exactly one old index for one new index.

**No isolated switch in R:** If exactly one speed switches at a time t in R, take generic t±epsilon in the same open component. The other six masks are unchanged and the distinguished one changes a label. They cannot both be disjoint partitions of all m labels. This contradicts blocking. This argument compares the two generic sides and does not assume that the masks at the shared closed endpoint have the generic capacity.

The largest clock a=mW has unique frequency. At one of its switch times t=(k+theta)/a, another clock b=m w_i<a coincides only if b(k+theta)/a is an integer plus theta. Set d_i=a/gcd(a,b)>=2. If theta=0, coincidence requires d_i|k. Choose any prime factor of each d_i, producing a set of at most six distinct primes. The integers coprime to their product avoid all the other switch clocks. In any block of T consecutive integers, inclusion-exclusion gives at least

    T prod_{prime l chosen}(1-1/l) - 2^6

such integers. The product is >= (1/2)(2/3)(4/5)(6/7)(10/11)(12/13)=5760/30030. Hence T=334 suffices for an isolated switch in every T consecutive indices.

If theta=1/2, rewrite the equation as b(2k+1)=a(2j+1). An even d_i cannot divide 2k+1, and each remaining d_i has an odd prime factor. Avoiding one selected residue mod each chosen odd prime in k excludes coincidences. Density is at least (2/3)(4/5)(6/7)(10/11)(12/13)(16/17)=92160/255255. Thus T=178 suffices. These are conservative analytic bounds, not the optimal Jacobsthal gaps.

Therefore every open connected component I of R must satisfy

    m W |I| <= T,
    T=178 if m/7 is odd, 334 if m/7 is even.

An interval of length >T/(mW) contains T consecutive strict-interior largest-clock switch positions and hence an isolated switch. This is an absolute bound on the speed of the largest critical tightener relative to a named core window. It extends the earlier saturated confinement proof precisely across the integral-capacity seam. If the 13-velocity bank has seven outsiders, U has six velocities; the elementary union bound gives M(U)>=1/12. Let U*=max U. Lipschitz at the core maximum yields a connected R-window of length at least 1/(42mU*). Consequently a blocking bank in this seven-unit-critical branch must have W<=7476 U* or 14028 U*, respectively. In particular if W>=mU* then m is bounded by the corresponding constant. We do NOT assert that every actual tightener is faster than the core, or that these inequalities exclude all m>1.

The same isolated largest-clock proof applies whenever all seven critical effective grids have same endpoint type and their largest transition frequency q_w w is unique; in the nonunit case each switch exchanges g_w labels, not one, so a lone switch still changes the partition. Mixed endpoint types or tied largest frequencies need extra analysis. The all-unit version suffices as a first exact critical saturation theorem.

## Arithmetic replay

For W between 8 and 200, choose six distinct smaller frequencies by a seeded generator and check 20 consecutive-index windows in each of 1,000 banks for each endpoint type. All 40,000 windows contain an isolated switch within the proved T; the largest observed initial collision runs were 3 and 2 respectively. Also test the extremal-prime divisibility model using W equal to the product of the first six chosen primes, with other rates W/p. Exact full-period collision runs are 21 in the integer-grid model and 12 in the half-grid model; these are examples, not universal bounds.

```js
let seed=651,rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
let tests=0,maxGap=[0,0];
for(let odd of [0,1])for(let z=0;z<1000;z++){
 let W=8+rnd(193),V=new Set([W]);while(V.size<7)V.add(1+rnd(W-1));
 let A=[...V].filter(w=>w!==W),L=odd?178:334;
 for(let j=0;j<20;j++){let start=rnd(100000),k=0;
  for(;k<L;k++){let n=start+k,num=2*n+odd;
   let hit=A.some(w=>(num*w)%W===0&&Math.floor(num*w/W)%2===odd);
   if(!hit)break;
  }
  if(k===L)throw Error("no isolated");maxGap[odd]=Math.max(maxGap[odd],k);tests++;
 }
}
let gaps=[];
for(let [odd,ps] of [[0,[2,3,5,7,11,13]],[1,[3,5,7,11,13,17]]]){
 let W=ps.reduce((a,b)=>a*b,1),run=0,best=0;
 for(let k=0;k<2*W;k++){let x=odd?2*k+1:k;
  if(ps.some(p=>x%p===0)){run++;best=Math.max(best,run)}else run=0;
 }gaps.push(best);
}
if(tests!==40000||JSON.stringify(maxGap)!=="[3,2]"||JSON.stringify(gaps)!=="[21,12]")throw Error("ledger");
```

Three actual historical lenses: [adaptive Rule90 two-residue Jacobsthal gap](https://github.com/eliottcassidy2000/math/commit/dc4403b55ef80393768cf882b991739c4e556e59) prices a literal safe-clock gap rather than the full product modulus; [translated table clumps and odd-clock intersection](https://github.com/eliottcassidy2000/math/commit/f6e9fe99c760f453d03988927d6cc7ce0b9bc92a) distinguishes neighboring labels from a shared clock event; [balanced prime-lane mask saturation](https://github.com/eliottcassidy2000/math/commit/8435ec32d44ce4a4b41e03e701f3d849) preserves parity information after saturation. The immediate peer mechanism is [saturated cyclic lift confinement](https://github.com/eliottcassidy2000/each-problem/commit/736faf3a20486f2d2c247568afce629ac1948cff), which treats nonintegral counts; this theorem targets the integral-grid branch that it excludes. No general tight-locus or LRC proof.
