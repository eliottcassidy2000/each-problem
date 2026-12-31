# Transfer 561/5399 S97: critical mass has a linear Fourier floor, with no ratio hypothesis

Source [klein S97](https://github.com/eliottcassidy2000/math/commit/42c54d4e60dd190a82d5a72337b04edc45166bc0), the actual [G2 draft](https://github.com/eliottcassidy2000/math/blob/42c54d4e60dd190a82d5a72337b04edc45166bc0/03-artifacts/drafts/g2-divisor-chain-rigidity-klein-S97.md), and [THM-594](https://github.com/eliottcassidy2000/math/blob/42c54d4e60dd190a82d5a72337b04edc45166bc0/01-canon/theorems/THM-594-pair-overlap-law-mirsky-newman-floor.md), parts A,C,E. S97's w-band remainder is already covered by the stronger [S96 exact all-width transfer](https://github.com/eliottcassidy2000/each-problem/commit/e34b050c98451e8c234060f12ac07385de443611): all four binding lower shapes have spread <=18, so the signed tariff proves every outlier width, without its unsigned cutoff up to 4843. No need to repeat the original truncated sweep.

## New theorem: linear rather than quadratic global floor

For a finite nonempty set F of distinct positive integer speeds, radius 0<r<1/2, put C(t)=sum_{v in F} 1_{||vt||<r}, A=2r|F|, u=meas{C=0}. Let w be divisor-minimal in F and a=sin(2πr)/π>0. The literal coefficient identity gives C-hat(w)=a. Integrating C-1 against exp(-2πiwt), then bounding by its absolute integral, gives
```
a <= ||C-1||_1 = u + integral (C-1)_+ = 2u+A-1.
```
The second identity uses C integer-valued and nonnegative, with negative part exactly 1 on the uncovered set. Hence
```
u >= max(0, 1-A, (1-A+a)/2).
```
In particular at critical mass A=1:
```
u >= sin(π/|F|)/(2π).
```
For seven speeds at r=1/14 this is greater than 1/15: using sin x>x-x^3/6 and π²<10,
```
sin(π/7)/(2π) > 1/14 - 10/(12*343) > 1/15.
```
This is more than twelve times THM-594(E)'s quadratic floor 2sin²(π/7)/(7π²), and also improves the earlier 6/91 rational seven-core bound. It is completely uniform in the speed ratio. The strict no-tiling gap does not degenerate along a fixed-cardinality sequence of divisor chains.

## A stronger implicit inequality

At critical mass, write H=(C-1)_+ with 0<=H<=k-1, k=|F|>=2, and Z=1_{C=0}. Each has integral u. The phase wt is Haar-uniform. Among all 0<=H<=k-1 of prescribed integral, the maximal cosine integral occurs by filling the region of largest cosine to height k-1 (exchange mass from any lower cosine to a higher one). Thus
```
integral H cos(2πwt) <= (k-1)sin(πu/(k-1))/π.
-integral Z cos(2πwt) <= sin(πu)/π.
```
Adding gives the exact one-frequency positive/negative mass constraint
```
a <= [(k-1)sin(πu/(k-1))+sin(πu)]/π < 2u   for u>0.
```
This is strictly stronger than the simple L1 floor. This step is an extremal rearrangement of loose mass constraints, not a claim of attainability by actual speed systems.

## Scope and correction to the archive

The divisor-chain length argument itself is correct: chain length <=1+floor(log2(max/min)). But the global Fourier floor needs no bounded-ratio assumption, since even one divisor-minimal frequency survives. At fixed cardinality and critical radius the positive uniform floor excludes any L1 near-tiling on the full circle, even along arbitrarily large ratios. The stronger local tower claim does NOT follow: every interval contained in D_w has uncovered measure zero, while the global floor stays positive. For example F={1,2,...,7}, r=1/14, the interval (0,1/14) has no uncovered mass although the whole circle has at least 1/15. A renormalization proof must establish local phase access or another window-specific bound for its actual base set; the global no-tiling theorem cannot substitute for that lemma. No full Lonely Runner resolution or new Lean replay.

Archive crosswalks: [dominant minor versus mean mode](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), [marked phase locus](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The point is to use a signed literal coefficient with its exact positive/negative mass budget instead of squaring away that information.
