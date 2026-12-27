# S280 transfer 492: one adaptive physical probe suffices, at information-optimal block length

Source: [S280 hidden ancestry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session280_arbitrary_switching_20261112/ancestry/PROOF.md), [three-count physical probe chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session280_arbitrary_switching_20261112/wildcard/PROOF.md). The three fixed bounded-size probes were essential on an unbounded full-dimensional cone. If a single upper bound B on the input count is supplied, a different question admits a sharp solution: one physically appended block, observing only its resulting count, recovers the entire input packet. It does not solve arbitrary scalar target selection.

Thin strip S: A odd, 1<=A<=B, 0<=d<=A<=W<2A, W=d mod2. Select powers q=2^ell>B, L=2^k>B+2 (least powers suffice), and append the active word 1^ell 0^k. S279 transfer h=g(P), b=Q+1, A'=hA+bW−d. Here P=(q−1)L, Q=q(L−1), so b=q(L−1)+1. The g recurrence gives h=g(P)=(q−1)(L−1)+2 (all-ones prefix g=1, the first halving of even suffix adds the odd parity term once). In particular b−h=L−2. Thus the sole observed output N obeys

    N=b(A+W)−(L−2)A−d.

Recover S0=ceil(N/b), u=b S0−N. Since 0<(L−2)A+d<=(L−1)B<b, this rounding is exact. As d<=B<L−2, set
    A=floor(u/(L−2)), d=u mod(L−2), W=S0−A.
Reject if outside the strip; otherwise exact recomposition proves this formal packet is the unique candidate. On actual source packets the operation is literal; invoke the archival hidden-ancestry inverse, with fixed physical seed owner, to recover the entire unknown switching itinerary. The new probe length n=ell+k≤2 log2 B+O(1); appended physical vertices n+1. No original source count, separate complementary probe, spectral gap or known previous word required. B is required.

Information scale lower bound for any one active block that is injective on this whole formal bounded strip: each odd A gives A possible W values and (A+1)/2 choices of d of the correct parity. The integer strip thus has Σ_{A odd<=B} A(A+1)/2 = B³/12+O(B²) points. Any active word length n has h<=2^n and b<=2^n, hence 0<N<=3 B 2^n. Injection requires 2^n=Ω(B²), i.e. n>=2 log2 B−O(1). Our probe matches to an additive constant, with output O(B³), the information-theoretic optimal growth order. This is a lower bound only for the full formal strip; actual reachable packets may be sparse. It does not contradict the archival impossibility for two fixed linear sensors on an unbounded cone (our block grows with B).

An easier two-count variant (if A already observed): take the shortest 1 0...0 active word with b=2^n−1>A. For N resulting count, W=ceil((N−hA)/b), d=bW−(N−hA). On the formal strip with A>=3, any block with b<=A has collision between (A,A+1,0) and (A,A+2,b) (b odd). Consequently n=ceil(log2(A+2)) is sharp for this known-A variant. For A=1 the strip has one point.

Exact replay: 28939 packet comparisons, no collisions, no inverse failures; B values 1, 2, 3, 5, 7, 8, 15, 16, 31, 32, 63. At B63, 22352 formal packets with one 13-bit active word; the probe recovers each.

```js
let total=0;
for(let B of [1,2,3,5,7,8,15,16,31,32,63]){
 let q=1,L=1;while(q<=B)q*=2;while(L<=B+2)L*=2;
 let b=q*(L-1)+1,h=(q-1)*(L-1)+2,seen=new Set();
 for(let A=1;A<=B;A+=2)for(let W=A;W<2*A;W++)for(let d=W%2;d<=A;d+=2){
 let N=h*A+b*W-d;if(seen.has(N))throw Error("collision");seen.add(N);
 let S=Math.ceil(N/b),u=b*S-N,aa=Math.floor(u/(L-2)),dd=u%(L-2);
 if(aa!==A||S-aa!==W||dd!==d)throw Error("inverse");
 total++;
 }
}
console.log(total);
```

Three niche archive lenses: [quadratic apex probe error budgets](https://github.com/eliottcassidy2000/math/commit/a7bd7223546973abdbd718ac4308ab5942e45678) distinguishes bounded probe count from noise protection (this is noiseless); [scalar dyadic noncommuting anchor code](https://github.com/eliottcassidy2000/math/commit/c4a70ce80ecde1e508bafcdbfda15406fee4197b) joins exact scale and radix side data; [two-prime mixed-radix affine cost](https://github.com/eliottcassidy2000/math/commit/6b4c12668cd65b446a94d1ac784fb855d96012dc) suggests avoiding two independent large multipliers by paying a difference instead. Peer [central-interface census](https://github.com/eliottcassidy2000/each-problem/commit/557a6b15908d63d4a519e09b4655a2c9d3f2aad8) distinguishes candidates with identical continuing tuple. Our source probe requires actual owner, not just arithmetic feasibility. These results concern the stated root-packet language, not class census or cyclic range coverage. Chan–Pak open.
