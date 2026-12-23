# S111: prime ramified-bank enumeration with the ideal cuts retained

2026-12-23. All orders, exact for the specified odd normalizer action; not unrestricted tournament isomorphism classes.

Sources: [S111 shared-residue bank recurrence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session111_scale_connections_20261030/BANK_RECURRENCE.md), [S110 ideal-module criterion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session110_overnight_20261030/LOGFREE_PRIME_TOURNAMENTS.md). This addresses the explicit missing prime-bank enumeration at the end of S111. Keep the ordinary graph-prime criterion from S110; no assumption that the effective normalizer is the full graph isomorphism transporter.

## Exact finite-length recurrence

Let m=2k, n=p^(k-1), h=(p-1)/2, k>=2. The odd action O_k is parametrized by (a,b) in Z/n x Z/p. For interval [i,j) in the absolute valuation list 0,...,m-1, put

    C(i,j;a,b)=h sum_(d=i)^(j-1) gcd(a+(n/p)bd, p^(ceil((j-d)/2)-1)).
    F(i,j)=Q^C(i,j;a,b).

Here gcd(0,r)=r. For Q=2, define P(0)=1 and

    P(j)=F(0,j) - sum_(i=1)^(j-1) P(i) F(i,j).

Then the exact number of prime tournament-bank orbits under O_k is

    (1/p^k) sum_(a,b) P(2k).

For general Q=2^r this counts r jointly invariant bank assignments with NO COMMON proper ideal cut, not necessarily r individually prime banks. It is an exact O(k^2) arithmetic recurrence per clock element, not a prescribed bit-complexity bound.

## Why the interval is the correct carrier

A module cut at ideal delta^j means signs on all differences of valuation less than j descend to O/(delta^j); signs on the ideal itself retain every lower-level freedom. A collection of cuts partitions the valuation list into intervals. In [i,j), for each absolute d, reduce the unit part of delta^d u modulo delta^(j-d). The g-antipodal coordinates at this layer form h cycles of length p^(ceil((j-d)/2)-1) under the scalar h0=1+p. Choose the sign gauge by leading residue, so the odd normalizer acts without sign flips.

The near-identity automorphism alpha:delta -> (1+p^(k-1))delta acts by scalar h0^((n/p)d) on the coordinate of delta^d u. Its remaining action on u vanishes in any quotient of depth less than 2k; in the sole full-depth unit layer its top-socle shift is an absorbed g-power, as in S111. Therefore the actual joint action translates each cyclic coordinate by a+(n/p)bd. Its number of permutation cycles is the gcd displayed above, not a product of two separately averaged clocks. All coordinates in separate intervals are independent; the number of fixed sign assignments satisfying cuts is the product of F over these intervals.

Inclusion-exclusion over all proper cut subsets gives a sum over all ordered interval decompositions, with sign (-1)^(number of internal cuts). Grouping by the last cut gives exactly P(j). By S110 a composite g-invariant Cayley tournament has a proper ideal module, and each such ideal cut is itself a module, so the complement is exactly the prime bank. Burnside now averages P(2k) over the same actual odd action.

## Sharp prime-dominance law in the labeled bank

At identity action put D(l)=C(0,l;0,0). Directly

    D(2v)=p^v-1,   D(2v+1)=(h+1)p^v-1.

The chance a uniform sign bank has the cut j is 2^(D(j)+D(m-j)-D(m)). Let E=h(p^(k-1)-1). The two endpoint cuts j=1,m-1 each have probability 2^-E. Their intersection has probability 2^-2E: the cut intervals have lengths 1,m-2,1. Discrete convexity of D (its first differences are h p^floor((l-1)/2)) makes every other cut's probability at most 2^-2E, attained at j=2,m-2. Union bound and two-event inclusion-exclusion give

    2·2^-E - 2^-2E <= Prob(composite) <= 2·2^-E+(2k-3)2^-2E.

Thus for fixed p the leading failure is exactly two opposite valuation shores. The total missing information increases geometrically with k; uniform class probability is not asserted to have this same asymptotic.

## Replays at p=5

k=2: raw prime count 16,646,400 out of 16,777,216. Only identity of the 25 clock elements fixes any prime banks. Exact prime orbit count **665,856**, compared to original all-bank 692,224.

k=3: raw 21,267,647,932,558,502,850,733,461,135,840,768,000.
Fixed-prime histogram (cycle action element multiplicity):
- 0: 100
- 21267647932558502850733461135840768000: 1
- 19267255250108083754496000: 8
- 17454749184000: 16.

Prime orbit count 170141183461701127141876840654909440. Exact integer arithmetic, not a floating logarithmic estimate.

Portable recurrence pseudocode:
```js
function fixed(p,k,a,b,Q=2) {
  const gcd=(x,y)=>y?gcd(y,x%y):Math.abs(x);
  let n=p**(k-1), h=(p-1)/2, m=2*k;
  function F(i,j) {
    let z=0;
    for(let d=i;d<j;d++)
      z+=h*gcd(a+(n/p)*b*d,p**(Math.ceil((j-d)/2)-1));
    return BigInt(Q)**BigInt(z);
  }
  let P=[1n];
  for(let j=1;j<=m;j++) {
    P[j]=F(0,j);
    for(let i=1;i<j;i++) P[j]-=P[i]*F(i,j);
  }
  return P[m];
}
```

## Three distinct archive routes

- [S111 sign quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session111_scale_connections_20261030/SIGN_QUOTIENT.md): 5000=25·200=100·50; two lost sign reads are not captured by a scalar order. Here signed gauge is fixed before cutting.
- [S111 cancellation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session111_scale_connections_20261030/CANCELLATION.md): rational and characteristic-five cancellation at 50/100/200/400 has a four-step anomaly; likewise a proper valuation cut changes the action length rather than just the bank dimension.
- [S111 aliquot merge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session111_scale_connections_20261030/ALIQUOT_MERGE.md): 578 and 1001 meet at 343, then 343→57; source-specific odd-part information survives merging. Here all cut intervals must retain their absolute d, rather than restart the shift d b at zero.

Hardy's S212 two-apex collar finds a fixed-width extremal witness by retaining an actual ordered boundary; here the two endpoint cuts dominate the entire prime defect, with an explicit exponentially small interior remainder. This is an actual prime-tournament bank count; it does not prove Chan–Pak coverage or absolute shtuka.

Independent finite audit: all 4,200 pairs of a cut subset and clock element at p=5,k=2,3. Construct every raw antipodal g-orbit in the ring, union its coordinates for equal residues modulo the next cut (the delta^j residue is x mod p^ceil(j/2), y mod p^floor(j/2)), then union each orbit under the literal map (x,y) -> (1+p)^a (x,(1+p^(k-1))^b y). The surviving number of connected components agrees with the sum of the interval gcd cycle counts in every case. The raw-ring audit independently checks the fixed-state exponents used by inclusion-exclusion.
