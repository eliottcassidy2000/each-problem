# S309: exclusive prime signatures for actual mixed-Collatz affine classes, and a cap-three nonlocal route collision

Source [S309 prime-lane obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session309_changing_module_returns_20261113/PRIME_COLLISION.md). The archive assigns fresh primes to every bounded-depth map. We identify the exact affine quotient in which exclusive factor signatures are possible, and exhibit distinct cap-three routes which remain joined even after all local two-step diamonds.

## Exclusive multiplicative tags
Take any finite signed odd Collatz tree on finitely many tagged starts cq, c odd positive, and fix a dyadic cylinder which makes every selected word's exact valuations constant. As in S309, each nonempty word w supplies an integer numerator L_w(q)=α_w q+B_w, where α_w=c·3^k>0 and B_w is odd, nonzero, and a denominator power of two. Divide each numerator by the positive gcd of its two coefficients to form a primitive affine linear form L̃_w. Equivalence of forms means they are identical after this division (i.e. proportional before division).

For any finite number of prescribed positive exponents per equivalence class and any bound on excluded primes, infinitely many PRIME q in the specified reduced progression on the original cylinder have an exact prime signature for every class, with these properties:
- every assigned prime has its prescribed valuation in ALL endpoints of its assigned class;
- it is absent from EVERY endpoint of a different class;
- all assigned primes are distinct, exceed the bound and avoid contents, 2,3 and original modulus factors.

Proof: choose assigned primes ℓ avoiding all leading/constant coefficients, contents, original modulus, and all nonzero pair determinants α̃_i B̃_j−α̃_j B̃_i. Distinct primitive forms have nonzero determinant, since positive slopes and normalized primitive coefficients prohibit any other proportionality. At ℓ, prescribe the unique nonzero root of the selected affine form modulo ℓ^e, then choose a lift modulo ℓ^(e+1) which is not its root there. This forces exact e. No other primitive form vanishes mod ℓ at that residue, by the determinant test. Contents and dyadic denominators are units at ℓ. Chinese remainder with the original progression gives a reduced residue class; Dirichlet's theorem yields infinitely many primes. This uses the same primary theorem as the archived argument, not simultaneous prime assumptions on output forms.

Proportional forms necessarily indistinguishable by any new large-prime tests outside their fixed contents and denominators. For nonproportional forms every common odd endpoint divisor divides the fixed nonzero determinant of the original numerators, independently of q. Thus exclusive prime support is the exact attainable distinction at the affine-form level; absolute route identity is a different question.

## All two-step affine diamonds
At any odd input, one sign s has higher valuation a≥2, the other −s valuation1. Compare the high-first second sign t_H and low-first second sign t_L. Equality of affine maps requires the same denominator exponent (their leading numerators both 9) and equal additive constants:
  3s+t_H·2^a = −3s+2 t_L.
Equivalently 3s=t_L−2^(a−1)t_H. For ±1 signs the only solutions:
- a=2: t_H=−s, t_L=s;
- a=3: t_H=−s, t_L=−s.
There are no others for a≥4. Conversely equal two-step numerators give the same final odd part and hence the same cumulative exact valuation on the cylinder. Under an additional cap-three bound, only diamonds with both branches entirely legal count as local rewrites.

## Nonlocal cap-three collision
These relations do NOT generate equality of all actual affine maps. From a start n≡3 mod 2^28, with sign bit 0=minus, 1=plus, four legal length-eight words share exactly
  (6561 n+797)/4096.
Their actual valuation lists are:
[["10001111",[1,1,2,1,1,1,2,3]],["10110100",[1,1,1,1,1,2,3,2]],["10111000",[1,1,1,1,2,1,3,2]],["10111100",[1,1,1,1,2,3,1,2]]]
The whole collision fiber at this depth and output affine formula consists of these four words (all cap-three choices independently replayed on n=3). The adjacent two-step diamond graph has only the edges from 10110100 to 10111000 (at zero-based index 4) and from 10111000 to 10111100 (index 5). Word 10001111 is isolated. As the input cylinder fixes every permitted valuation for these finite paths, this is a structural counterexample to local-diamond completeness and persists on arbitrarily large prime starts. All positive endpoints and reverse ladders are >21 for sufficiently large inputs, so the small base representative is not a hole-rule artifact.

Concrete exclusive-factor witness against the independent map 00000000, whose value on this cylinder is (6561n−18659)/1024: with the weaker cylinder n≡3 mod8192 (already fixing these five particular words), impose modulus11² on the first form and 13² on the second. The reduced CRT class q≡135659523 mod167518208 contains the explicitly trial-division-certified prime q=973250563. The first four routes all give 1558959215 (11-adic valuation1; 13 does not divide), the all-minus route gives 6235836841 (13-adic valuation1; 11 does not divide); their gcd is exactly19. Direct literal odd-sign replay confirms all five endpoints and valuation sequences.

## Connections / limits
S295's affine commutator path gives controllability with a named physical alphabet; S305's cap-three prefix DP needs the actual valuation labels; S307's lossless orbit sum distinguishes a path inventory from its scalar read. The new collision proves that merging equal affine forms is lawful for prime-signature assignments and slope-state dynamic programming, but cannot be interpreted as a sequence of local physical moves without an additional relation. Euler's S160 minimal atom presentation supplies a useful parallel, and Lagrange's paired branching-loop example distinguishes route words with a shared carry endpoint.

This is neither a proof of cap-three bounded descent nor a physical tournament renewal. It gives the exact factor-signature quotient and a new nonlocal obstruction for any local transition compiler.
