# Odd double factorial: exact dyadic fiber law beyond the squarefree fixed point

Transfer 761/5413, index 497: [Opus S73c](https://github.com/eliottcassidy2000/math/commit/8417cc32d712d457f9ab345d7780d0c20791e7c3). The archive corrected its two-shift Erdős–Straus assertion, retained the squarefree double-factorial fixed point, and asked for the Wilson complement and zeta connection. The preceding transfer treats reduced unit-fraction splitting and exhibits a four-shift counterexample. Here extend the double-factorial result to every modulus, with an exact marked dyadic phase histogram. The ordinary analytically continued Riemann zeta values at −3,−5 are 1/120 and −1/252, not 7 and 21; the alternating eta values are −1/8 and 1/4. No corresponding forbidden-H theorem follows. The reduced prime-numerator/prime-denominator splitting rule in the archive is valid for odd prime numerator and different prime denominator; real-cyclotomic complete splitting allows both ±1, of which only −1 works.

## The odd-primary saturation and eventual period

Write f(k)=(2k−1)!!, f(0)=1, M=2^a Q with Q odd. For every odd prime p,
 v_p(f(k)) = Σ_{j≥1} floor((2k+p^j−1)/(2p^j)).
Indeed the multiples of p^j among the factors are exactly the odd multiples ≤2k−1. Hence the exact odd-part saturation threshold is K(Q)=max_{p^e||Q} min{k:v_p(f(k))≥e}, with K(1)=0. For squarefree Q this gives max(p+1)/2, reproducing the archive. The valuation formula also gives K(p^e)=(p−1)e+O_p(log(e+2)) by summing the geometric main term and bounding the floor errors, then inversion.

After K(Q), f(k) is identically zero mod Q and always a unit mod 2^a. For a=0 or1 the tail is constant (for 2Q it is Q mod2Q); for a=2 the exact period is 4; for a≥3 the exact period is L=2^(a−1). Proof: any L consecutive odd factors exhaust the units mod2^a. For a≥3 their product is 1 by inverse pairing and the four self-inverse units (1,−1,1+2^(a−1),−1+2^(a−1)). For a=2 it is −1, so two blocks give 1. Minimality: a periodic tail of period t satisfies f(k+t+1)/f(k+t)=f(k+1)/f(k) mod2^a, hence 2t≡0 mod2^a. At a=2 the period-2 candidate is excluded by the product −1. CRT transports the same exact tail periods to M. No earlier tail can be periodic before K(Q) because at least one unsaturated primary valuation must strictly increase later and never decreases.

## The exact dyadic fibers

For every a≥4, one complete period modulo 2^a has
- one visit to each unit ≡1 or3 mod8 from even k;
- two visits to each unit ≡1 or15 mod16 from odd k;
- no other visits.

Thus among odd residues modulo 2^a, exactly 3·2^(a−4) have multiplicity 0, 3·2^(a−4) multiplicity 1, 2^(a−4) multiplicity 2, and 2^(a−4) multiplicity 3. In particular the image has 5·2^(a−4) residues, and the single/double/triple fiber-type ratio is 3:1:1 at every rung. This is an actual dyadic 5/8 support fraction and a 3+1+1 decomposition, rather than the original scalar fixed-point analogy.

Proof of the needed two shift identities. First for every b≥2,
 f(2^b) ≡ 1+2^(b+1) (mod 2^(b+3)).
The base b=2 is f(4)=105≡9 mod32. Write h=2^(b−1), split f(2h) into f(h)^2 times ∏_{j=1}^h(1+2h/(2j−1)). For b≥3, all cross terms vanish mod2^(b+3), and the inverse sum of odds mod8 equals their sum h²≡0 mod8. Hence f(2h)≡f(h)² mod2^(b+3), and squaring the preceding congruence proves the claim.

For a≥4 let H=2^(a−2)=L/2. The product formula for shifting k by H gives
 f(k+H) ≡ f(k)(1+2^(a−1))^(k+1) (mod 2^a),
using the above power value and 2H=2^(a−1). Thus even k toggle the top bit, odd k give the same residue. For a≥5 put h=2^(a−3)=L/4. The power value and product expansion give
 f(k+h) ≡ f(k)(1+2^(a−2))(1+2^(a−2) k²) mod2^a,
because the inverse sum of the first k odd factors equals k² modulo4, and cross terms vanish. For odd k this becomes f(k)(1+2^(a−1)), toggling the top bit even though the half shift duplicates it.

Induct on a. Even residues at a=3, k=0,2, are 1,3. At the next rung the first half contains one representative for each old even residue, and the half shift toggles the new bit, filling both lifts exactly once. Odd residues at a=4 are 1,15 each twice, paired by half-period shift. At a≥5 the first half contains exactly the two old odd addresses for each old odd residue; they differ by the old half-period, now the quarter shift, which toggles the new bit. Thus both lifts appear once in the first half, twice in the full period. This proves the two parity-separated image laws and the multiplicity table. CRT with the saturated Q maps these fibers bijectively to the residue class zero modQ, leaving their cardinalities intact.

## Replay

All phase addresses at a=4..18 (262,136 positions) were checked with BigInt against the half-shift and, for odd k and a≥5, quarter-shift identities, complete period, and predicted fiber histogram. Rows a, period, [zero,one,two,three] multiplicities among units:
```
[[4,8,[3,3,1,1]],[5,16,[6,6,2,2]],[6,32,[12,12,4,4]],[7,64,[24,24,8,8]],[8,128,[48,48,16,16]],[9,256,[96,96,32,32]],[10,512,[192,192,64,64]],[11,1024,[384,384,128,128]],[12,2048,[768,768,256,256]],[13,4096,[1536,1536,512,512]],[14,8192,[3072,3072,1024,1024]],[15,16384,[6144,6144,2048,2048]],[16,32768,[12288,12288,4096,4096]],[17,65536,[24576,24576,8192,8192]],[18,131072,[49152,49152,16384,16384]]]
```
120 odd-primary saturation thresholds independently obtained by accumulating factorizations of successive odd factors and by the floor valuation formula, primes 3,5,7,11,13,17, exponents1..20; all agree.

Cross-links: [nonbinary Gilbreath zoom and odd-factor carrier](https://github.com/eliottcassidy2000/math/blob/6a7261d6d5fc2798e5f72abf2bb1675a8cb8c038/research/hadamard-gilbreath-nonbinary-zoom-odd-factor-universal-carrier.md) separates an odd register from the dyadic one; [five-Gaussian ternary ladder](https://github.com/eliottcassidy2000/math/blob/6a7261d6d5fc2798e5f72abf2bb1675a8cb8c038/research/tournament-five-gaussian-ternary-ladder.md) keeps the actual two-point fibers; [Fermat predecessor run gap](https://github.com/eliottcassidy2000/math/blob/6a7261d6d5fc2798e5f72abf2bb1675a8cb8c038/research/fermat-predecessor-run-gap.md) preserves the 2-adic unit structure. The peer's [half-tiling complement quotient](https://github.com/eliottcassidy2000/math/commit/04cbfa8b5326bc11b561a3a635e702122c52b8a9) suggests keeping half and quarter actions distinct, precisely what splits the odd fiber here. No assertion about Fermat-prime completeness, forbidden H values, Erdős–Straus or Collatz follows.
