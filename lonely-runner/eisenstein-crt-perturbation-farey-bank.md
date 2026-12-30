# Perturbed Eisenstein divisor grids: exact two-endpoint Farey register

This answers the [divisor-grid perturbation question](https://github.com/eliottcassidy2000/each-problem/commit/707156bc9c39fe6f7de460755952721e904de575). Put m=n-1, D=n²-n+1=mn+1, and retain speeds 1,...,m-1 while replacing the last speed by an arbitrary integer w. On q|D write the maximal integer clearance H_q(w); actual clearance H_q(w)/q.

## 1. Exact core bank at every level

Use consecutive fractions a/b<c/d in Farey order m-1, including 0/1 and 1/1, with bc-ad=1 and b+d>=m. For integer h>0 with h<=floor(q/m), the complete set of x mod q satisfying all consecutive-core constraints ||j x/q||>=h/q, 1<=j<=m-1, consists of
    δ=q-h(b+d) >=0,
    dA+bB=δ, A,B nonnegative integers,
    x=(qa+h+A)/b.
Indeed any phase within this Farey interval must be at least h/(qb) to the right of a/b and h/(qd) to the left of c/d. These two guards suffice for ALL other fractions of denominator <=m-1: for e/f<a/b, (af-eb)>=1 while (h/q)(b-f)<1, so e/f+h/(qf)<=a/b+h/(qb); symmetric above. Hence the safe interval is precisely the indicated closed interval. On the integer grid put A=bx-qa-h, B=qc-dx-h. The determinant identity gives dA+bB=δ. Conversely the integer relation forces b|(qa+h+A), since d(qa+h+A)=b(qc-h-B) and gcd(b,d)=1. A=0 or B=0 is allowed.

After perturbing the speed, keep exactly those marks with
    h <= (w x mod q) <= q-h.
The largest h passing this bank is H_q(w), with 0 always allowed. This formula needs only the two marked Farey endpoints and nonnegative solutions to one linear equation; it is exact even if the last speed is not a unit mod q. Monotonicity permits binary search in h. At the old optimum h0=floor(q/m), surviving cells have b+d<=m+floor((q-mh0)/h0), so the top bank retains a very narrow denominator-sum strip when the slack is small.

## 2. Exact full-grid survival under one-factor perturbation

For q=D, h0=n and δ<=1 since b+d>=m. The only cells are b+d=m, δ=1, and dA+bB=1 requires one denominator 1. The only core maximizing x are therefore ±n mod D (also m=2, where both denominators are 1). So on the full D grid the last speed preserves the original maximum n/D exactly iff
    n <= (wn mod D) <= D-n.

In particular for a coprime CRT split D=ab, perturb only the a-coordinate, preserving w=-1 mod b:
    w=-1+bt, t mod a.
Set u=(nt mod a), 0<=u<a. Then wn=-n+bu mod D. The full-grid peak is lost exactly when
    0 < bu < 2n.
Since gcd(n,D)=1, u ranges over every residue mod a as t does. The exact number of bad marks is min(a-1, floor((2n-1)/b)). In particular if b>=2n, EVERY perturbation on a preserves the full peak. The original partial-negation orbit is not a metric symmetry; this is a different robustness statement about retaining an unaltered large factor.

For n=14, D=183=3*61, changing only the mod-3 speed (b=61 unchanged) always retains peak 14/183. Changing only mod-61 speed (b=3 unchanged) loses the peak on exactly nine of the 61 choices. The actual diminished value is obtained by the Farey bank above, not by multiplying independent CRT clearances.

## 3. Proper divisor grids

If q divides the unchanged factor b, the exact original law survives because w=-1 mod q. More generally for any q|D put b_q=gcd(q,b). The witness x=h0=floor(q/m) itself stays safe for EVERY perturbation leaving w=-1 mod b_q whenever b_q>=2h0. Indeed wx mod q lies in -h0+b_q Z mod q, which has no points with circular distance strictly less than h0 when b_q divides q and b_q>=2h0. The consecutive core at x=h0 already attains h0. If h0=0 this is vacuous. When b_q<2h0 the full Farey bank gives the exact test: the witness h0 may fail while another core maximizing residue survives. Thus the old divisor-gap formula survives on every grid whose unchanged factor is at least twice its original integer clearance.

The proof applies to arbitrary last-speed congruence classes and all n>=3, and is a finite-grid statement, not a continuous or unrestricted Lonely Runner result.

## Replay

For n=3..35, every q|D, each h=1..floor(q/m), compared the Farey bank with direct scan of all q residues: 720 banks, 399,436 residue tests, no mismatch. Checked all coprime splits at full D (16,830 perturbations) against the exact peak-loss condition and 437 protected divisor-grid perturbations against b_q>=2h0. No counterexamples.