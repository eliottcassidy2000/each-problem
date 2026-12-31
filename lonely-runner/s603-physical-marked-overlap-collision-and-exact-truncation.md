# S603 transfer — a real marked three-guard moment collision and the exact Bonferroni remainder

Read the [actual reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-depth-polynomial-vitali-s603.md). Its inclusion-exclusion identity is exact, but its two displayed profiles differ already at second order, so they do not prove that every bounded moment order fails to decide the physical zero cell. Here is an actual exact collision, and the distinction between an abstract distribution obstruction and the physical all-order problem.

## Smallest physical marked collision

Consider m=3 movers and threshold 1/4. Use ordered speed lists A=(1,2,3), B=(1,4,3) so the middle guard is replaced and the other labels are fixed. For t uniform, encode the three bad indicators by their 3-bit mask. Every endpoint lies on the grid of denominator 48. The exact mask-count vectors (masks 0,...,7) in units 1/48 are

    A: (0,12,8,4,12,0,4,8)
    B: (2,10,6,6,10,2,6,6).

The named intersection deck (same mask indexes, mask S means every label in S bad) is

    A: (48,24,24,12,24,8,12,8)
    B: (48,24,24,12,24,8,12,6).

Thus EVERY proper named subfamily read agrees, not merely aggregate first and second moments. The entire difference is the full triple intersection. The depth distributions in units 1/24 are A=(0,16,4,4) and B=(1,13,7,3), hence

    P_B(z)-P_A(z) = (1-z)^3/24.

A is tight with no positive strict-safe mass; B has strict-safe mass 1/24. This is a literal physical example of top-only cancellation. Two movers cannot give a proper-moment collision beyond the first order, so the first possible marked second-order blindness is realized at three. The following 48 exact midpoint checks give both vectors (no grid approximation: every boundary is on the grid).

```js
for(let V of [[1,2,3],[1,4,3]]){
 let D=48,counts=Array(8).fill(0);
 for(let j=0;j<D;j++){
  let k=0;for(let i=0;i<3;i++){
   let r=V[i]*(2*j+1)%(2*D);if(4*Math.min(r,2*D-r)<2*D)k|=1<<i
  }counts[k]++
 }
 let deck=[];for(let s=0;s<8;s++)deck.push(counts.reduce((a,b,i)=>a+((s&i)===s?b:0),0));
 console.log(V,counts,deck)
}
```

## Exact truncated alternation remainder
For any depth law p supported on 0,...,m, write M_j=E[binom(C,j)] and S_h=sum_{j=0}^h(-1)^j M_j. The binomial identity gives

    S_h-p_0 = (-1)^h sum_{k>h} binom(k-1,h) p_k.

For physical positive integer speeds and threshold delta>0 (delta<1/2), p_m>=2 delta/max V by the common danger neighborhood at zero and one. Hence for every h<m,

    |S_h-p_0| >= binom(m-1,h) 2 delta/max V >0.

This establishes the source's nonzero truncated sums at tightness in full generality. It proves the literal alternating truncation cannot equal p_0, but it does NOT prove an arbitrary nonlinear classifier using a subset of moments cannot work.

## Abstract all-order obstruction, and the physical gap
For every m>=2 at mean 2m/(m+1), choose a probability law p with p_0=0 and all p_k>0 for k=1,...,m. Such a law exists because the mean lies strictly between 1 and m: assign a sufficiently small positive mass to every intermediate level and interpolate the remaining mass between 1 and m. For sufficiently small epsilon>0 the polynomial

    Q(z)=P(z)+epsilon(1-z)^m

also has nonnegative coefficients, mass one, the same first m-1 factorial moments, and Q(0)=epsilon>0. Thus all lower moments really are insufficient to classify abstract depth distributions, even at the required fixed mean. The marked physical m=3 example realizes this exact difference. No construction of arbitrary m physical banks with the same m-1 moments was established. In particular the abstract example is not a physical LRC counterexample, and higher-order physical moment blindness remains a distinct research problem.

Compare [hidden mixed direction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md), [S602 physical entropy coupling](https://github.com/eliottcassidy2000/each-problem/commit/c9473071e51270871704737d94bb4cb7284c8038), and [S558o named opposite-sheet conflicts](https://github.com/eliottcassidy2000/each-problem/commit/0dac92f72c6168dca00e37c9bdb48baf3bff6b2c). This is an exact realized three-way parity trade rather than an inference from closeness of numerical moments.
