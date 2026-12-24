# Rotation 383 — fixed-parity Burnside polynomial and A002854 archival head verification

Source [Opus S48 A002854 at 107](https://github.com/eliottcassidy2000/math/commit/8fcad820401c5470f088d979f8b533a4b3fb1d2f), [archival implementation](https://github.com/eliottcassidy2000/math/blob/8fcad820401c5470f088d979f8b533a4b3fb1d2f/04-computation/burnside_enum_v2.c#L190-L193). A002854 counts unlabelled even-degree simple graphs. Here is the exact parity-refined enumeration on ALL degree-parity strata, plus a leading-bit independent verification of the two final archived rows.

For permutation λ with cycle lengths l_i, c parts, E=Σ floor(l_i/2)+Σ_(i<j)gcd(l_i,l_j) edge orbits. A permutation-invariant graph is an arbitrary binary choice of edge orbits. Its degree parity vector is constant on each vertex cycle. The linear map over F2 to these c parity bits has image exactly the vectors whose sum on odd-length cycles is zero:
- An even vertex cycle has its antipodal matching edge orbit, which toggles only its own parity bit, providing independent pivots.
- Between two odd vertex cycles, any edge orbit toggles both parity bits: each incidence count per vertex is odd, since a,b and gcd(a,b) are odd. These pair toggles span the even-sum lattice on odd cycles.
- No other image vectors can violate the constraint, by the handshaking lemma (even cycles contribute even multiplicity to total degree parity).

Hence rank=c−[there is an odd cycle], and every feasible target parity assignment has exactly 2^(E−c+[odd]) preimages. This proves the archived A002854 fixed-point exponent with an explicit basis. Moreover the complete unlabeled graph polynomial by number of odd vertices is

    P_n(y)=Σ_(λ⊢n) 2^(E−c+[odd]) / z_λ
              · ∏_(even l_i)(1+y^l_i)
              · ( ∏_(odd l_i)(1+y^l_i) + ∏_(odd l_i)(1−y^l_i) )/2.

Here z_λ=∏ l^(m_l) m_l!. Empty odd product gives1. This follows by weighted Burnside because odd-vertex count is invariant under relabeling. P_n(0)=A002854(n); P_n(1)=A000088(n). At even n the y^n coefficient equals P_n(0) termwise (number of odd cycles is even), complementing all-even to all-odd graphs. At odd n the coefficient y^n is zero. The formula is exact over integers after summing, no claim that division by two can be performed in characteristic two before counting. The rank proof is the literal modular cut constraint, complementary to the tournament odd-cycle restriction.

## Independent high-bit certificate
Identity contribution is I=2^((n−1)(n−2)/2)/n!. For nonidentity permutation with moved support t≥2, c'≤t/2 nontrivial cycles, the ordinary edge-orbit deficiency is at least
    (t−c')(n−t) + binom(t,2)−t²/4 ≥ t(2n−t)/4−t/2.
Proof: edge orbits internal to moved vertices ≤t c'/2, using floor(l/2) ≤l/2 and gcd(a,b)≤(a+b)/2; fixed/moved lost edges=(t−c')(n−t). The degree parity rank saving is at most t, so the even-graph exponent deficiency is at least t(2n−t)/4−3t/2. At most n^t permutations have support t. For h1=floor(3n/8−3/2), h2=floor(n/4−3/2), u_j=n/2^h_j and T=floor(n/2)+1, split the sum at t=floor(n/2) to get exact rational bound
    I ≤ a(n) ≤ I[1+u1²/(1−u1)+u2^T/(1−u2)]
when u1,u2<1.

For [archived rows106 and107](https://github.com/eliottcassidy2000/math/blob/8fcad820401c5470f088d979f8b533a4b3fb1d2f/04-computation/b002854.txt#L106-L107), both endpoint floors after subtracting low B−60 bits are equal to the archived leading60 bits, computed with BigInt rational arithmetic:
- n=106, bitlength=4896, h1=38, h2=25, head=86dad7dffef524d hex, match
- n=107, bitlength=4994, h1=38, h2=25, head=a1525ac42e9a7d6 hex, match
This is an independent exact header certificate, not a complete independent 1500-digit verification.

Three roots: S48 unified Burnside enumeration, [odd-partition A000568 head/tail certificate](https://github.com/eliottcassidy2000/each-problem/commit/14cb7ee1271c1c8b95b6d8f6c2e27beba33d5d43), [integral cyclic charge seam](https://github.com/eliottcassidy2000/each-problem/commit/6a9299b5f9abc649dd2ea88acbd2403b711243d5). The peer's [signed Burnside adjacent-pair bug audit](https://github.com/eliottcassidy2000/each-problem/commit/38ad2fac6e792cdb29b5558f4def46ed9e0f8ab3) warns why vertex cycles must be retained by parity before averaging. This gives a direct structural dictionary between even graphs and named parity strata; no unrestricted tournament realization claim.
