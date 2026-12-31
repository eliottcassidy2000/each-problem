# S541: totient-conductor compiler for the compactified danger word

Source [S541 symbolic dynamics](https://github.com/eliottcassidy2000/math/commit/c1af662fa21de0b0c22a32ca9bea8c22669e2d4b) uses all section walls k/(N v). The four open danger symbols only change at phase 0, ±1/N. All internal walls can be removed without losing any G open target or W closed witness, since the danger inequalities remain unchanged in each compressed open cell. Retain the exact boundary evaluation as in the source; even touching forbidden open intervals can have an isolated W.

Let V be the positive integer speeds, and D=union_{v in V}{positive divisors of N v}. A reduced time a/d (0≤a<d, gcd(a,d)=1, including 0/1) belongs to the compressed event set iff one of the following holds:
* some v divisible by d, in which case every reduced numerator works (phase zero);
* d divisible by N, and for some v with g=gcd(v,d), d/g=N, a(v/g)≡±1 mod N.
The proof is the exact reduced denominator of va/d, equal to d/g; the target ±1/N has precisely denominator N. For each d in the second case, put U_d=union over these v of the two residues ±(v/g)^(-1) mod N. Reduction of units mod d onto units mod N is surjective with equal fibers, by prime-power factorization and CRT. The total number E of compressed events is therefore
 E=Σ_{d∈D} E_d,
 E_d=φ(d) if there is a v with d|v,
 E_d=φ(d)|U_d|/φ(N) if N|d and no such v,
 E_d=0 otherwise.

This counts exact event collisions by their named CRT conductor, rather than sweeping all N sectors. The compressed word has 2E symbols (one wall and one following cell each). The uncompressed word's event count is Σ_{d∈D}φ(d); the difference is irrelevant to hitting the target, but may affect the archived block-complexity statistic. The formula still depends on divisor data, and gives no proof of forced target hitting. A simultaneous owner mark can be recovered for each event by the same divisibility and unit predicates, without an assumption of independent residue channels.

## Exact replay
For N=4,…,10 and 1≤v≤20, v<w≤25, construct literal fraction set (Nk+j)/(Nv) and (Nk+j)/(Nw), j=0,1,N−1, reduce each fraction and count distinct entries. Independently evaluate the conductor formula. All 2,030 checks agreed for the two-speed banks. The proof holds for any finite bank and does not assert that any fixed set hits a target.
