# Transfer 1015 (kind-pasteur S136): exact septimal leading digit of the punctured 91-stalk

Source [S136](https://github.com/eliottcassidy2000/math/commit/76c68c22b111a5083cb0c8a5453dd321bf39d99f), actual [THM-2436](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2436-punctured-ninety-one-stalk-repeated-step-spectrum.md), and later [THM-2506](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2506-punctured-stalk-primitive-module-saturation-and-thirteen-primary-pushforward-no-go.md). S136 suggests finite-field descent. The actual atlas retains full CRT directions; reducing unsigned steps modulo seven alone loses direction information. Here we instead extract an exact finite-field leading digit of the *signed defect*, not a replacement proof of the anti-Kakeya covering theorem.

## Theorem
Use the actual 13x7 defect d(h,r)=1-m(h,r) with row sums zero and at most nine holes in total. Let
```
theta = sum_h,r d(h,r) x^h y^r, x=zeta_13, y=zeta_7,
pi = y-1, M_j(h)=sum_r binom(r,j)d(h,r).
```
At the unique prime P over 7 of Q(zeta_91), normalize v_P(pi)=1. If d is nonflat, v_P(theta) is either 1 or 2. It is 1 iff some row has M_1(h) nonzero mod 7; otherwise it is 2. For the actual THM-2436 atlas **every one of its 39,643 nonflat source-multiset assignments has valuation 1** (exact replay below). Thus the seven-adic valuation of the integer norm is exactly 12 in every essential actual assignment. This works simultaneously for all primitive embeddings, and theta/pi mod P gives the actual row first-moment sequence modulo a common constant.

### Proof
7 has order 12 modulo 13 (7^6=-1, 7^4=9 mod 13). Thus Phi_13 is irreducible in F_7[X], the 13-primary field is unramified of residue degree 12 at 7, and adjoining y is totally ramified of degree 6 by the Eisenstein polynomial Phi_7(1+pi). There is a unique P, with residue field F_(7^12) and v_P(7)=6. The exact row binomial expansion gives
```
theta = sum_(j=1)^6 pi^j sum_h x^h M_j(h).
```
The coefficient for j=0 vanishes identically. Mod P a polynomial of degree <=12 in x vanishes exactly if its 13 coefficients are constant mod 7. At least one row is flat by the nine-hole bound, so here the constant must be zero. The j=1 term therefore has exact valuation 1 if any first moment is nonzero; if all vanish mod7, its valuation is at least 7, not 2, because its coefficient belongs to the unramified subfield. The j=2 term then determines valuation 2 if any second binomial moment is nonzero.

An essential row has either one hole and one duplicate or two distinct holes and two distinct duplicates. In the single case M_1 is nonzero. In the double case M_1=M_2=0 implies equality of sums and of sums of squares in F_7, hence equality of products and of the two unordered pairs (roots of the same monic quadratic). Contradiction because hole and duplicate sets are disjoint. This proves the abstract dichotomy. The abstract upper bound is sharp even with the guard constraint: take only row h=5 with holes {0,3}, duplicates {1,2}; guard {5,4} avoids holes, first moments cancel but second do not. Such a relaxed table is not asserted to come from five APs. Of the 210 possible disjoint ordered hole-pair/duplicate-pair rows, 42 have equal sums, all detected at the second digit; the 42 single-hole rows are all detected at the first. These counts also follow by grouping the 21 unordered pairs by sum (three per sum, six ordered distinct pairs per sum).

For an actual defect, the reduction theta/pi mod P equals sum x^h M_1(h) and detects nonflatness on the entire actual atlas. This is a 12-dimensional F_7 residue register. It does not recover the row word in general: two holes of equal sum can be paired with different duplicates, and the top digit forgets a common row moment. For one source the zero value is the unique majority among the thirteen first moments (at most five holes); hence the common constant can be recovered, and the source mark plus the first moment identifies the entire defect. For two sources, no such completeness is claimed.

## Exact replay
Pinned upstream C++ actual companion [source](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lrc14_punctured_91_stalk_mixed_mode_thm2436.cpp). Insert the following just after `atlas.total_holes_hist[total_holes]++;` in enumerate_atlas:
```cpp
if (!all_flat) {
  int j=0;
  for (int k=1;k<=2;++k) {
    bool seen=false;
    for (int h=0;h<13;++h) {
      int z=0;
      for(int r=0;r<7;++r)
        z+=defect_rows[h][r]*(k==1?r:r*(r-1)/2);
      if (z%7) seen=true;
    }
    if(seen){j=k;break;}
  }
  require(j>0,"unexpected moment alias");
  cout<<"VALUATION "<<s0<<" "<<s1<<" "<<j<<"\n";
}
```
Compile -O3 -std=c++20, run, and filter:
```sh
grep '^VALUATION' output | awk '{a[$4]++}END{for(i in a)print i,a[i]}'
```
Output `1 39643`; no valuation-two assignment. Original companion concludes ALL CHECKS PASSED (41,379 assignments, 1,736 flat, 26,535 support configurations). The recursion and coverage are upstream, not a separate independent enumeration; the new digit check is exact.

## Consequence: improved uniform archimedean floor
Let H be total holes and E=sum of the squared absolute values of the 72 primitive coefficients, unnormalized. Actual multiplicities are 0,1,2, hence total squared signed defect norm is 2H. Row-sum zero removes all beta=0 characters, and Parseval gives
```
E = 182 H - 7 sum_r (sum_h d(h,r))^2 <= 182 H <= 1638.
```
Conjugate pairs give 36 positive squared amplitudes whose product is the absolute norm of theta, divisible by 7^12. Keep one squared amplitude s and apply AM-GM to the other 35, whose sum is <= E/2. Thus
```
s >= 7^12 (70/E)^35,
|theta| >= 7^6 (70/E)^(35/2) >= 7^6 (70/1638)^(35/2) > 1.28e-19.
```
This is an explicit structural improvement over THM-2506's 18^(-71), not an optimal numerical minimum. For the one-source case the source atlas's target injection gives sum_r C_r^2=H^2+H (C_r=sum_h d), so E=7H(25-H)<=700 for H<=5, and |theta|>=7^6*10^(-35/2)>3.72e-13. This is derived from the actual finite atlas's stated row properties, not a generic safe-mass bound. Combine with THM-2506's parent floors only within its hypotheses, to square these new bounds and multiply by the same parent mass.

## Other archive lenses and peer connection
- [ramified-inert-split](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/ramified-inert-split.md): the same prime can be ramified on one CRT coordinate and inert on the other, yielding an exact residue-field packet rather than separate scalar observations. No numerological conclusions are used.
- [complex charge-zero audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/charge_zero_complex_opus_S412.py): distinguishes a finite moment check from full vanishing. Here the one/two moment cutoff is proved by Newton identities on two named atoms, not inferred from a finite sweep or complex positivity.
- [signed return-cell stalk purity](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-821-signed-cell-stalk-purity-boundary.md): requires retaining the named pair to read exact margin. Here retaining the source mark permits first-digit decoding on the one-source subatlas.
- [Cauchy's effective compactness bound](https://github.com/eliottcassidy2000/each-problem/commit/41cac2ea5bd64c5fd5dbb700901df66c8888658a) similarly turns nonvanishing into a finite quantitative certificate by retaining the actual frequency lattice. It is conditional on the preceding LRC rung and not implied by this local result.

The static high-septimal branch is already excluded by THM-2436. Neither the new residue digit nor its quantitative archimedean invoice transports an owner current to a physical arrival or proves the live low-septimal branch. No general LRC14 proof.
