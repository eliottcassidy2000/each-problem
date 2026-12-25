# March S1 replay: Paley orbit divisibility and corrected cycle census

2026-12-25 UTC. First source after chronological wrap: [kind-pasteur 2026-03-05 S1](https://github.com/eliottcassidy2000/math/commit/b2a2592b968bc39ed74364a5065092a2147f06f6), including LEM-001/002 and adjacent S2 result. The initial conjectured Hamilton ratio is refuted; the aim is to preserve an exact arithmetic structure, not to fit the number 1729.

Let p≡3 mod4 prime, m=(p−1)/2. The obvious affine automorphism subgroup G has order pm, using translations and square multipliers. It is **transitive on unordered pairs**, not merely two orbits: orient the pair so its difference is a square, translate the tail to zero, and multiply by the reciprocal square. Thus every two-deletion card is isomorphic (the source's two oriented cases coincide). The action on unordered pairs is free, and c_(p−2)=pm·h(T_p−{0,1}).

**Orbit divisibility at every length.** For directed simple cycles of length k<p, the stabilizer in G injects into the rotations C_k of the named cycle, since an affine map fixing two distinct points is the identity. Its order divides gcd(k,pm)=gcd(k,m), as p∤k. Therefore
```
(pm/gcd(k,m)) divides c_k     (3≤k<p).
```
For k=p, the stabilizer has size 1 or p. A p-stabilized cycle is invariant under translations; its successor permutation commutes with all translations and is therefore x↦x+d for a nonzero square d. There are precisely m such cycles, forming one affine orbit. Every other spanning cycle has trivial stabilizer. Hence c_p≡m mod pm. Hamilton paths have free affine action, so H is divisible by pm.

**Marked prime-length congruence.** If ℓ is any odd prime dividing m, consider the order-ℓ multiplier acting on translation-orbits of ℓ-cycles (translation acts freely since ℓ<p). If an orbit is fixed there is a unique translate fixed by the literal multiplier: any two such translates differ by another translation fixed by that nonidentity multiplier, which is zero. More explicitly if gC=C+t, translate by −t/(g−1). Each fixed literal cycle consists of a full nonzero multiplicative ℓ-orbit; zero cannot be on a fixed cycle because g acts as a nontrivial rotation. Its successor is multiplication by one of the ℓ−1 generators of the subgroup. For a given generator exactly m/ℓ of the (p−1)/ℓ cosets have square outgoing differences (the other half have nonsquare differences). Thus the fixed-point count is (ℓ−1)m/ℓ. Orbit counting mod ℓ yields
```
c_ℓ/p ≡ (ℓ−1)m/ℓ (mod ℓ).
```
At p=11, ℓ=5, this reads 594/11≡4 mod5. These are arithmetic restraints on actual labeled cycle supports, not ratio coincidences.

**Exact old numerical audit and extension to p=19.** Rooted subset DP gives:
```json
[
  {
    "p": 3,
    "H": 3,
    "ratio": 1,
    "cycles": [
      0,
      0,
      0,
      1
    ],
    "rootcycles": [
      0,
      0,
      0,
      1
    ]
  },
  {
    "p": 7,
    "H": 189,
    "ratio": 9,
    "cycles": [
      0,
      0,
      0,
      14,
      21,
      42,
      35,
      24
    ],
    "rootcycles": [
      0,
      0,
      0,
      6,
      12,
      30,
      30,
      24
    ]
  },
  {
    "p": 11,
    "H": 95095,
    "ratio": 1729,
    "cycles": [
      0,
      0,
      0,
      55,
      165,
      594,
      1595,
      3960,
      7425,
      11055,
      10681,
      5505
    ],
    "rootcycles": [
      0,
      0,
      0,
      15,
      60,
      270,
      870,
      2520,
      5400,
      9045,
      9710,
      5505
    ]
  },
  {
    "p": 19,
    "H": 1172695746915,
    "ratio": 6857869865,
    "cycles": [
      0,
      0,
      0,
      285,
      1710,
      11628,
      71250,
      424080,
      2349540,
      12156390,
      57717972,
      249208902,
      963390801,
      3280900392,
      9628689375,
      23662379790,
      46708372638,
      69401425077,
      68960492818,
      34358763933
    ],
    "rootcycles": [
      0,
      0,
      0,
      45,
      360,
      3060,
      22500,
      156240,
      989280,
      5758290,
      30377880,
      144278838,
      608457348,
      2244826584,
      7094823750,
      18680826150,
      39333366432,
      62096011911,
      65330993196,
      34358763933
    ]
  }
]
```
In particular c_6(T_11)=1595 and c_7(T_11)=3960, rather than the earlier archived 1375 and 1320. The correctly reported c_9=11055 and H=95095 remain unchanged. The independently computed pair-deletion Hamilton cycles are 201 (p=11) and 405856287 (p=19), agreeing with c_(p−2)/(pm). H(T_19)=1172695746915, ratio H/(pm)=6857869865=5·7·11·23·774463. This last value is a finite computation, not claimed novel over all later archive history. The archive also used the wrong expected cycle count for an unstructured fair tournament: it is (k−1)!/2^k on a given k-set, since each cycle requires k independent arcs.

For a DRT, short cycle counts 3–5 come directly from traces; c6 additionally uses the previously verified repeat correction tr(A^6)−6c6=3c3+6(o1+o2). Here every arc lies in (p+1)/4 cyclic triangles, every vertex in (p²−1)/8, so o2=binom(p,2)binom((p+1)/4,2) and o1=p binom((p²−1)/8,2)−2o2. The eigenvalue power sums satisfy s0=2,s1=−1,s_r=−s_(r−1)−(p+1)s_(r−2)/4, tr(A^r)=m^r+m s_r. This independently gives c6=1595 at p11 and 71250 at p19.

Reproduce the exact integer subset DP (all counts on these p≤19 boards are <2^53):
```js
for(const p of [3,7,11,19]){
 const QR=new Set();for(let j=1;j<p;j++)QR.add(j*j%p);
 let n=p-1,N=2**n,arc=(i,j)=>QR.has((j-i+p)%p);
 let dp=new Float64Array(N*n),cnt=new Uint8Array(N),cyc=Array(p+1).fill(0),H0=0;
 for(let j=0;j<n;j++)if(arc(0,j+1))dp[(1<<j)*n+j]=1;
 for(let a=1;a<N;a++){cnt[a]=cnt[a&(a-1)]+1;
  for(let j=0;j<n;j++){let v=dp[a*n+j];if(!v)continue;
   if(arc(j+1,0))cyc[cnt[a]+1]+=v;if(a===N-1)H0+=v;
   let rem=(N-1)^a;while(rem){let b=rem&-rem,k=31-Math.clz32(b);
    if(arc(j+1,k+1))dp[(a|b)*n+k]+=v;rem^=b}
  }
 }
 console.log(p,p*H0,cyc.map((x,k)=>k?x*p/k:0));
}
```
Three archive lenses: [Paley chirality](https://github.com/eliottcassidy2000/math/commit/835660e09143bb4acfbc1508ba3dc95e39dff002), [difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), [rotation identity](https://github.com/eliottcassidy2000/math/commit/86cf614ba865c4b928c08c840559bf2f90390fe5). The recent [cyclic DRT classification](https://github.com/eliottcassidy2000/each-problem/commit/93fabb1edec797731a037cff8918fc6606b5668d) deals with existence, while these are counts on the existing prime carrier. No exact general Hamilton formula nor Chan–Pak proof follows.
