# Math transfer 5317–5319: full integral top quotient at the singular rainbow size seven

- [5317 / S257](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S257.md): weighted permutohedron transport and literal two-/four-seam Gram probes.
- [5318 / S258](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S258.md): exact one-birth endpoint guard and Zeckendorf backward seed registers.
- [5319 / S259](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S259.md): prime-square-scaled suspension intervals and their first new loop.

This completes the dyadic half of the [r=7 ternary mixture calculation](https://github.com/eliottcassidy2000/each-problem/commit/4af2f4d573c900c882200ef7a8f79c69b63c3436). [The exact integer packing character](https://app.slack.com/archives/C0CR5PHT4LR/p1798074300669799) is the related peer mechanism: retaining the actual action allows the useful small length tiers. Here choosing an action of odd order, rather than averaging the seven involutions, preserves dyadic precision.

## Result

Let L be the full rainbow row lattice of profile (7,1^7), K its rank-429 top incidence kernel. Then
  K/(L∩K) ≅ (Z/2)^64 ⊕ Z/3.
At 2, 365 of the 429 directions are recovered modulo 2. At 3, the earlier one-dimensional sign defect remains. There are no other top primes because 6K⊂L. This is an exact top quotient, not the full 3432×3432 Gram Smith form.

## An integral dyadic split

As before, use B=UD−6Id on seven-subsets, and let H=ker B. The required mod-2 overlap is the intersection of the reductions of the two **primitive** kernels K=ker D and H, not of the reductions of the operators. Replace the pair-swap bank by four disjoint 3-cycles and two fixed sites. Work in the unramified quadratic dyadic extension R=Z₂[ζ₃]. Averaging the characters uses only powers of three, hence splits both kernels integrally. Reduction is over F₄; dimension after this extension agrees with the original over F₂.

On each triple the trivial character has four states, weights 0,1,2,3, represented by the sums of all subsets of that weight. The nontrivial characters have just weights 1 and 2: Fourier sums of singletons and complementary singletons. In the trivial tier the upward coefficients are 1,2,3 and downward coefficients 3,2,1. In a nontrivial tier the coefficient in either direction is −1: the sum over the two complementary phases is the negative of the remaining phase. Negate the weight-two basis vector to make both coefficients +1. Fixed sites have weights 0,1 and unit transitions. Thus every reduced matrix has actual integer entries, even though the integral change of basis uses ζ₃.

For s nontrivial triples use words with sum seven, allowing weights 1,2 on those s, weights 0..3 on the others, and 0,1 on the fixed sites. Construct D,U by the just-listed local transitions; form B, and compute the primitive kernels by least-valuation elimination modulo 2^12, tracking the unused basis columns mod 2. The dimensions (s; multiplicity; ambient; rank K; rank H; overlap) were:
  0; 1; 168; 13; 41; 13
  1; 8; 92; 8; 25; 8
  2; 24; 52; 6; 15; 6
  3; 32; 30; 4; 10; 4
  4; 16; 20; 5; 5; 1

The weighted rational checks are ambient 3432, K=429, H=1001, matching harmonic multiplicities. Thus the elimination did not miss a nonzero pivot beyond precision. All deficits occur in the sixteen fully nontrivial characters, four per character, giving 64.

## The projective-plane lift in the deficient block

When all four triples are nontrivial, after removing their four compulsory items, the block is literally level three of a six-variable Boolean lattice. D is its 3→2 incidence. The zero eigenspace of UD−6 is the level-one harmonic image: functions f(S)=Σ_{i∈S} x_i with Σx_i=0. In the dyadic primitive kernel the x_i are integral, because differences of all three-sums force a common fractional part and three times that common part is integral (3 is a unit). Downward incidence is 3 times the pair-sum vector. Thus for its reduction to lie in K the x_i must coincide mod2, making f a constant mod2; this gives at most one direction. It does lift. The ten faces
  123, 124, 135, 146, 156, 236, 245, 256, 345, 346
form the six-vertex projective-plane triangulation; each pair occurs twice. Put +1 on these faces and −1 on the complementary triples. Every pair meets two of each, so this is an integral top vector whose reduction is all ones. The H-side lift takes x=(1,1,1,−1,−1,−1), also reducing to all ones on the triples. This explains the exact one-dimensional overlap in each deficient character instead of just recording its rank.

For reproducibility, the elimination is the same as in the ternary note with p=2 and modulus 2^12: at each lowest-valuation pivot 2^a u, clear its row by dividing each entry by 2^a and multiplying by u^(-1) modulo 2^(12−a); update the domain basis by these column operations mod2. Clear its column by row operations. Concatenate the two unused-column banks and compute ordinary binary rank. The transition rules above specify all five literal blocks; no large matrix or probabilistic rank is needed. The index follows from the overlap criterion and from the top eigenvalue 6, so the quotient at 2 is elementary abelian, and similarly the quotient at 3 is cyclic of order three.
