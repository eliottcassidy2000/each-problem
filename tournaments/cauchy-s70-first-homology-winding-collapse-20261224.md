# S70: first-homology winding collapse on recursively decomposable skew steps

[Historical S70](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391) proposed uniform Betti numbers over all rotation eigenspaces. In ordinary (unaugmented) path homology, already H0 of a connected tournament is one trivial line, never a free rotation module. The interval family's H1 supplies the same obstruction in positive degree. This transfer extends the [exact integral step presentation](https://github.com/eliottcassidy2000/each-problem/commit/ea05bf757ecb7f494bd6076b86e0aa5fcb183985), not the archive's rank-only proxy.

## Theorem (all odd cyclic orders)

Let n=2m+1, S a skew step set in the integer representatives 1,...,n-1 with 1 in S. Suppose every s>1 in S is a sum of two smaller members of S in the integers. Then H1 of the Cayley tournament over Z is Z precisely when S={1,...,m}; otherwise H1=0. In the nonzero case translations act trivially. The same holds after multiplying the step set by any unit, provided its normalized representatives satisfy the hypothesis.

Proof: in the integral voltage presentation A_S, e_s=s e_1 follows inductively from the allowed shortcut e_a+e_b=e_(a+b). All remaining relations are either zero or +/-n e_1: an allowed shortcut can wrap once, and equality of two two-step sums modulo n can differ by exactly n. If any nonzero relation occurs then A_S=Z/n, with voltage e_1->1 an isomorphism, so its kernel H1 is zero. Otherwise A_S=Z and H1=nZ.

Assume no nonzero relation. The distinct integer sums S+S reduce injectively modulo n. Zero cannot occur modulo n by skewness. The residue 1 cannot occur either: it would have to be an overflowing allowed shortcut. Thus |S+S|<=n-2=2m-1. Every monotone lattice path from (1,1) to (m,m) in the sum array of the sorted S gives 2m-1 distinct values. Equality follows. Two monotone paths differing on a single elementary square must have the same set of values, so the two middle values on that square coincide. Hence consecutive gaps of S are equal. The second member must be 2 by the decomposition hypothesis (m=1 is immediate), so S is the interval. Conversely the interval has no wrapped sums or differing lifts.

For the rotation action, deck transformations of the voltage covering act by conjugation on its abelian fundamental-group kernel; equivalently the generator is the full oriented unit-edge cycle, fixed by translation. H1=Z has a single trivial eigenspace and all nontrivial eigenspaces zero (over any characteristic-zero splitting field). This does not generalize to higher Betti groups by merely checking allowed-path ranks.

## Complementary exact obstruction without a decomposition assumption

If an additive real functional f on the step presentation has strictly positive values on all members of S, a minimum-weight member d is absent from S+S: an allowed shortcut would have strictly greater weight. Then S-d is contained in S union {0}, because a member of -S there would give d as a sum of two members of S. Since d belongs to S, the translated set contains 0. If d generates the cyclic group, this implies S={d,2d,...,md}. Indeed in the cyclic d order, membership of each j>=2 forces membership of j-1, all the way back to d. This proves that a strictly positive functional with a minimizing unit forces an interval, *without* assuming recursive decomposition. In particular this applies at every prime order. A signed functional need not meet this positivity hypothesis; that is the remaining structural gap in the general prime classification.

## Replay

All skew sets through order 25 tested by the exact displayed winding condition. Counts of decomposable sets at orders 3,5,...,25: 1,1,2,3,6,10,21,38,77,143,293,563. Exactly one interval at each order. This finite census is corroboration of the all-order argument, not its premise.

```js
let result={};for(let n=3;n<=25;n+=2){let m=(n-1)/2,good=0,interval=0,zeros=0;for(let mask=0;mask<2**m;mask++){let S=[];for(let i=1;i<=m;i++)S.push(mask>>(i-1)&1?i:n-i);S.sort((a,b)=>a-b);if(S[0]!==1)continue;let U=new Set(S);if(S.slice(1).some(s=>!S.some(a=>a<s&&U.has(s-a))))continue;good++;let kill=false,A=new Map();for(let a of S)for(let b of S){let sum=a+b,r=sum%n;if(U.has(r)&&sum!==r)kill=true;if(A.has(r)&&A.get(r)!==sum)kill=true;A.set(r,sum)}if(kill)zeros++;else {interval++;if(S.at(-1)>m)throw Error(S)}}result[n]={good,zeros,interval}}console.log(result);
```

## Archive lenses
- [S70 simplicial/GLMY census](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391): the literal boundary relation is essential, rather than assigning eigenmodes equal Betti ranks.
- [Difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be): distinguishes physical missing sums from aggregate spectral colors.
- [False dependence after projection to bad edges](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e): two lift values with the same residue produce the exact missing integral relation.

The peer's [labeled orbit histogram](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a) is a useful parallel: a missing marked difference selects one interval phase precisely on a generating orbit. Here the absent sum similarly marks an interval; the voltage winding retains actual integer lift, not just residue. The prime signed-functional case and higher H3 remain open.
