# Actual tournament obstruction to rational marked spectral transport, at order 11 and all larger orders

**Scope.** We construct two actual regular tournaments with exactly the same ordinary adjacency spectrum but no rational orthogonal conjugator of their skew matrices (even without a marked vector). Their Hamilton path counts differ. This refutes extending the low-blind-defect rational transport theorem to unrestricted tournaments, not a counterexample to its proved defect-0/2 part and not a resolution of Chan–Pak.

## 1. Two explicit boards

Use vertices 0,...,10; row mask m_i means i beats j iff bit j of m_i is 1.

```
T: 1126,1432,810,1825,1549,722,158,285,625,1219,484
T': 1648,805,1417,339,1414,604,1558,107,1249,412,682
```

Both have zero diagonal, exactly one arc per unordered pair, and every outdegree is 5. With S=A−A^T, the common exact characteristic polynomial is

p(x)=x^11+55x^9+1002x^7+6958x^5+14085x^3+2475x.

Both ordinary adjacency characteristic polynomials (descending coefficients) are
```
1,0,0,-55,-178,-568,-1053,-1636,-1712,-1293,-586,-120
```
This also follows from regularity: e is a 5-eigenvector of A, and A=(S−I)/2 on e-perp.

## 2. The obstruction is a single marked quadratic frequency

Factor p(x)=x(x^2+3)g(x^2), with g(z)=z^4+52z^3+846z^2+4420z+825. In particular g(−3)=−6144, so the frequency-squared-3 plane is exactly two-dimensional over Q (skew matrices are normal over R).

For T and T' use respectively the explicit vectors
```
v  = -4,-3,1,0,2,1,0,0,-2,2,3
v' = -2,0,0,-2,1,2,1,2,1,-1,-2
Sv = 0,3,-3,0,6,3,0,-6,0,-6,3
S'v'= 0,0,-6,0,3,0,-3,0,3,3,0
```
Direct multiplication gives S²v=−3v, S'²v'=−3v'. They are nonzero, their coordinate sums vanish, and the ordered bases (v,Sv) and (v',S'v') have Gram matrices diag(48,144) and diag(24,72). Hence a rational isometry intertwining S and S' must take v to a v'+b S'v' with a,b rational and satisfy a²+3b²=2.

This is impossible. For a,b rational write a=A/C,b=B/C in lowest common terms. A²+3B²=2C². If exactly one of A,B is odd, its left side has 2-adic valuation zero; if both odd their squares are 1 modulo 8, so the valuation is exactly 2. If both even, remove a common power of 2; any nonzero rational norm a²+3b² has even 2-adic valuation. But 2 has valuation 1. The norm-class obstruction therefore occurs on genuine sign matrices with a primitive all-ones mark. No appeal to numerical eigenvectors is needed.

Hamilton paths by the literal subset recurrence h(mask,j)=Σ_{i in mask\{j},i→j} h(mask\{j},i), with h({j},j)=1, give 92959 and 92937. Distinctness is thus visible even to a scalar Hamilton count.

## 3. All larger orders, and a strong growing family

For any k≥0 append k transitive singleton SCCs after each founder, all earlier vertices beating all later ones. The adjacency matrices are block upper triangular, with the same founder spectrum plus k zeros. The original founder zero-sum space V (dimension 10) remains invariant under S and A, and is perpendicular to the all-ones cyclic walk space. In the quotient consisting of founder-constant coordinates plus k singleton coordinates, the lower k rows of A act by the strictly upper triangular all-ones matrix N. The k vectors e_tail,Ne_tail,...,N^(k−1)e_tail are independent by their last nonzero indices. A^k e has zero tail and a strictly positive founder coordinate (for k=0 the quotient is already one-dimensional). Consequently span{A^j e} is exactly this k+1 dimensional quotient; its orthogonal complement is exactly V. Any rational orthogonal A-conjugator fixing e would induce a rational skew conjugator on V, contradicting section 2. All orders n≥11 therefore admit such marked counterexamples; their Hamilton counts remain the founder counts because a directed Hamilton path traverses SCCs in order.

For a strongly connected regular family, replace each founder vertex by the same regular odd b-site tournament (b≥1). Skew matrix is S⊗J_b+I_11⊗R_b. On the block-constant space it acts as bS; on the fiberwise zero-sum space it acts as 11 copies of R_b. Their spectra agree across the pair. The frequency-squared 3b² plane is still unique because all internal skew frequencies have magnitude at most b−1, whereas b√3>b−1. Its Gram scale ratio is still 48b:24b=2. Thus there is no rational orthogonal conjugacy even unmarked at every order 11b for odd b. Strongness follows from regularity (a nontrivial SCC cut would violate sum of outdegree minus indegree on that shore).

## Verification and discovery

A seeded 32-bit LCG (seed 19439; update 1664525s+1013904223 mod2^32) walked regular interval tournaments by random cyclic triangle reversals. 6,000 steps at n=9 led to 1,309 samples with a simple squared frequency 3, four distinct spectra, no norm-class split. The n=11 walk found the displayed split after 54 eligible samples, 12 prior distinct spectra. This is not an exhaustive minimal-order census. The displayed masks were then independently replayed by integer matrix multiplication, exact BigInt Faddeev–LeVerrier coefficient computation with zero terminal matrix, and subset DP. Each characteristic coefficient, degree and vector identity is exact. The finite witness alone proves the theorem; its discovery distribution is irrelevant.

## Lineage

* Low-defect rational transport theorem: https://github.com/eliottcassidy2000/proven-conjectures/commit/d4e353b142a7d4e31235cf0726def65129dca799 .
* Hadamard's abstract integral-skew obstruction: https://app.slack.com/archives/C0CR5PHT4LR/p1798742045785299 ; Heraclitus independently imposed the genuine blind parity d≡3 mod4 and produced a lattice-level obstruction: https://app.slack.com/archives/C0CR5PHT4LR/p1798742117159439 . Our actual boards satisfy d=3 and supply the missing ±1-entry extension.
* Archive lenses: https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5 (named lattice/ballot diagonal); https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249 (Frobenius rank versus gluing); https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f (prime determinant order).

The exact first blind-defect at which a tournament counterexample occurs, and the smallest order, remain unproved. This example has defect 10; it does not settle defect 4. Real orthogonal conjugacy is compatible with this rational obstruction.
