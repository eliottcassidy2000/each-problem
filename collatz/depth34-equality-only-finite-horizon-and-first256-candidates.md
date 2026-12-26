# Ordinary logarithmic horizons from the depth-34 ternary survivor

Let n(k)=7435082751+2^34 k on the [synchronized depth-34 ray](https://github.com/eliottcassidy2000/each-problem/commit/9aaadf58d1128de30a71cb7d2d56c0b9f7b35db9), k≥0. The last shortcut target before first descent is Y(k)=13581056558+3^22 k: the next step halves, with both base and linear coefficient then below those of n(k). The synchronized source n(k)−4 supplies equality. Let E_H be the set of k for which no strictly larger forward multiplier reaches Y(k) using at most H inverse odds.

## Uniform transfer, with no infinite-limit interchange
For an inverse word of h odds and total exponent E, exact validity is one congruence 2^E Y(k) ≡ C mod 3^h. The strict multiplier inequality is 2^E 3^22 < 2^34 3^h, so the set of words at bounded h is finite. Every solution with k≥0 is positive along the inverse word (each allowed step has positive integral output), and all initial targets Y(k) are even, with the same reverse parity convention. Thus E_H is **exactly periodic in k with period dividing P=3^max(0,H−22)**. There is no claim that E_infinity is periodic.

If a finite or all-depth Haar estimate supplies μ(E_H)≥ρ, every interval of W consecutive nonnegative parameters contains at least ρ P floor(W/P) ordinary members, since each complete period has the exact Haar count. In particular at H=22+floor(log₃W), at least ρW/2 members survive, uniformly in the interval location. At H=22+floor(log₃W)−L the lower bound improves to ρ(1−3^(−L))W. Applying any uniform all-depth lower estimate such as the reported 13.1163% formal Haar bound is conditional on that estimate, but the finite-to-ordinary counting step is exact and uniform. Appending the remaining forward suffix then excludes smaller-source strict ordinary rivals at earlier sites with at most H−22 inverse odds uniformly, or up to H−22+a if a forward odds have already occurred at that site. This gives a growing logarithmic finite-horizon assertion on actual positive integers. It does **not** give a single integer in the all-depth survivor.

## Independent small literal bank
Apply the [six-trit cost compiler](https://github.com/eliottcassidy2000/each-problem/commit/700eb7d655b029570215b585d8a44465c77c1505) with y=13581056558+3^22 k and unchanged strict threshold, sequentially filtering k=0,…,255. The survivors at H32 number 47. At H40 only k=169 is removed, leaving 46. H48 and H56 remove none further. The 46 surviving labels are:
```
4,13,22,25,31,34,40,49,52,58,61,67,70,76,79,85,94,103,106,112,115,121,
130,133,139,142,148,151,157,160,166,175,184,187,193,196,202,211,214,223,
229,232,238,241,247,250
```
The single k=4 candidate has separately been [replayed to H84](https://github.com/eliottcassidy2000/each-problem/commit/ce651bf9fe5cab840c5088a9660af7d186faf67f), with 421123165 visited prefixes and zero strict receipts. For the small bank replay change the compiler function parameter list to (H,k) and replace the y constant by the displayed target; use the successive horizons [32,40,48,56]. The tested counts of visited prefixes for those passes are 180892,505456,3874630,19307235 respectively. These finite observations do not constitute an uncapped search or a population limit independent of the ray.
