# Signed spectral inertia: the second exponential correction is a 2+3 cycle

Transfer 859/5413, index595, [Opus March 16 S90ec](https://github.com/eliottcassidy2000/math/commit/40a0bc9f93cf8e050d069744433507c40bb1459d). Metadata labels three spectral strata by the numbers 8,25,21 at n=6; these sum to 54, not 56. No quadratic extension or discriminant is specified for the alleged split/inert/ramified classification. In the actual ordinary class flip chain the three sign strata are 31 positive, 25 negative, zero zero modes. The quotient is reversible and hence diagonalizable over R; multiplicity does not create a Jordan block.

The precise question is how far the multiplicities on the positive and negative sides differ. This extends the [graded spectrum parity Edgeworth expansion](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/cauchy-crypto098-graded-spectrum-parity-edgeworth.md), whose leading transposition term for total variation is credited. We obtain the next *exponential* rung for the signed inertia, not more inverse powers of the first rung.

## The exact cycle-type expansion

Let M=binom(n,2), A_n=A000568(n), m_j the ordinary invariant Walsh multiplicity at grade j, and Delta_n=sum_{2j<M}m_j-sum_{2j>M}m_j. Put k=floor((M-1)/2), so the middle grade, when present, is excluded. Then the eigenvalues of the flip operator are 1-2j/M. For a vertex permutation sigma, its signed graded trace is P_sigma(z)=product_O(1+sign(O)*z^|O|), the product over unordered-edge orbits with their directed return signs. The full invariant grade polynomial is the average over sigma.

Complementing the edge support gives z^M P_sigma(1/z)=sign(sigma) P_sigma(z). Hence **every even permutation contributes exactly zero** to Delta and every odd one contributes 2 times the sum up to grade k. The trace's normalization depends instead only on permutations with all vertex cycles odd, since any even vertex cycle has a negative antipodal edge orbit, killing its trace at z=1.

Normalize contributions provisionally by identity mass 2^M/n! (not by A_n). The first odd type is one transposition, with deficit n moved-edge scale. The next possible odd vertex-cycle excess d=n-number_of_vertex_cycles is 3, comprising exactly the types 4, (2,3), (2,2,2). For compact notation define four positive-coefficient polynomials:
```
Q2   =(1+z)^C(n-2,2) (1+z^2)^(n-2)
Q4   =(1+z)^C(n-4,2) (1+z^4)^(n-3)
Q23  =(1+z)^C(n-5,2) (1+z^3)^(n-4) (1+z^2)^(n-5) (1+z^6)
Q222 =(1+z)^C(n-6,2) (1+z^2)^(3n-12).
```
The full signed polynomials are (1-z)Q2, (1-z²)Q4, (1-z)Q23 and (1-z)^3 Q222. This follows by rotating edge endpoints within and between vertex cycles; e.g. a 3-cycle and a 2-cycle meet in one length-6 orbit, and the three transpositions each give one negative fixed edge. There are C(n,2), 6C(n,4), 20C(n,5), 15C(n,6) permutations of the respective types. Define:
```
T2   = 2^(1-M) C(n,2)    [z^k] Q2
T4   = 2^(1-M) 6C(n,4)   [z^k] (1+z) Q4
T23  = 2^(1-M) 20C(n,5)  [z^k] Q23
T222 = 2^(1-M) 15C(n,6)  [z^k] (1-z)^2 Q222
u3   = 2C(n,3)*2^(-2n+4).
```
The (1-z) cancellation in the prefix sum is exact, which explains the second finite difference of the triple-transposition contribution. The normalization correction u3 comes from a single three-cycle, despite its zero signed contribution.

The result is
```
Delta_n/A_n = T2+T4+T23+T222-u3*T2+O(n^10*2^(-5n)).
```
This includes the complete second exponential rung before any large-n approximation of its central coefficients.

**Error proof.** For a vertex permutation moving r sites with d excess, the cross edges to fixed sites lose d(n-r) orbits. The full edge-orbit loss is also at least r(2n-r-2)/4, since at most C(n-r,2)+r/2 edges can be fixed and all others have orbit length at least two. Every other odd type has d>=5. If r<=10, the cross loss is at least 5n-50, with O(n^10) choices. If 11<=r<=n/2, the lower bound r(2n-r-2)/4 starts at 5.5n-O(1); successive increments are at least n/4-O(1), so multiplication by at most n per additional moved site leaves a geometric tail. For r>n/2 the quadratic loss dominates n!. Since the absolute coefficient sum is at most 2^#orbits, these omitted odd terms give O(n^10*2^(-5n)). For normalization, the next all-odd-cycle types after the single three-cycle have excess >=4. The analogous bound using r<=8 and r>=9 gives A_n/(2^M/n!)=1+u3+O(n^8*2^(-4n)). Expanding the reciprocal, T2=O(n²2^-n), T4+T23+T222=O(n^6 2^-3n), proves the displayed remainder.

## The cancellation-adjusted asymptotic

The transposition term T2 is exactly twice the leading TV term in the cited Edgeworth work. The next signed correction has the simple asymptotic
```
Delta_n/A_n - T2  ~  (64/sqrt(pi))*n^4*2^(-3n).
```
Proof: for each Q, its coefficients normalized by Q(1) are the law of a large Bin(C(n-r,2),1/2) plus O(n) independent bounded weighted Bernoulli variables. Each central coefficient near k is therefore asymptotic to 2/(sqrt(pi)*n): condition on the auxiliary variables in a window O(n^(3/4)) about their mean, use Chebyshev and the elementary central-binomial local asymptotic (uniform for shifts o(n)); outside the window the largest binomial coefficient is O(1/n). In particular T23 ~ (256/(3sqrt(pi)))*n^4*2^-3n. The four-cycle term is O(n³2^-3n). For T222, the normalized second coefficient difference is O(n^-3), not O(n^-1): multiply the binomial characteristic function by (1-e^it)^2 in Fourier inversion, bound the integral by O(L^-3/2) for L=C(n-6,2), and the other probability factors have absolute value at most one. Thus T222=O(n³2^-3n) as well. Finally T2~(4/sqrt(pi))*n*2^-n and u3~(16/3)*n³*2^-2n, so the normalization loss is (64/(3sqrt(pi)))*n^4*2^-3n. Subtracting it from the mixed 2+3 cycle term leaves the constant 64/sqrt(pi).

This says the signed imbalance is eventually positive, with a second correction that is invisible to an expansion only in inverse n. It does not say each lower grade beats its reflected grade. Already at n=6 the grade 7 multiplicity is 8 versus grade 8 multiplicity 12, though the total sign imbalance is +6.

## Replay

Exact signed Burnside over all partitions at n=3..23 (5,759 partitions). For each partition p compute weight n!/z_p and the signed polynomial from its explicit edge orbits. Sum positive grade coefficients minus negative grade coefficients, omitting the central grade, and divide by n! for the exact integer Delta. Some early rows (positive,negative,zero):
```
n6: 31,25,0
n8: 3114,2739,1027
n10: 4954278,4778778,0
n12: 69940806347,69091891943,15075612878
```
Compute the four isolated cycle terms directly via the same integer orbit products. For the normalized residual multiplied by 2^(3n)/n^4, full partition counts give approximately 7.24892876 at n=12, 11.93244252 at n=18, 14.42037505 at n=22, 14.96712505 at n=23. Central-probability evaluation of the isolated expansion at n=40,80,160,320,640 gives 21.33861,27.49369,31.41428,33.65156,34.85056, approaching 64/sqrt(pi)=36.10813. These latter are floating-point checks of the proven asymptotic constant, not exact class counts at those orders.

## Three archive lenses and a peer link

- [Parity-resolved Edgeworth](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/cauchy-crypto098-graded-spectrum-parity-edgeworth.md) supplies the first transposition envelope and highlights why another exponential clock must be isolated before doing inverse-power fits.
- [Folded Walsh rail dependence](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/weil-crypto-071-folded-walsh-zero-covariance-positive-rail-dependence.md) keeps the actual signed correction instead of merging even and odd populations.
- [Uniform Plancherel slot module](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/session165_geometry_representation_20261103/slot_representation/UNIFORM_PLANCHEREL.md) prices a different sign/trivial imbalance; here the second normalized correction requires the separate three-cycle mass debit.
- [Lagrange's fixed-budget higher-order refund](https://app.slack.com/archives/C0CR5PHT4LR/p1798318798497639) likewise charges the next layer independently rather than assuming that the first-layer optimal structure determines every correction.

No number-field splitting identification or Hamilton-count-spectrum theorem follows. A further test is whether pointwise reflected-grade inequality eventually holds away from the first few low-degree holes, which is strictly stronger than this cumulative sign result.
