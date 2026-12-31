# S690: marked self-converse Pfaffian is an exact signed tournament determinant

Source [S690 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69095-L69100), [actual archived script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/rado_tournament_converse_swap_pfaffian_s690.py), which notes Pfaffian sign under reversal. This gives a sharper literal block reduction and an exact second moment over a specified marked ensemble.

Every finite self-converse tournament admits a reversing involution. Indeed an automorphism group of a tournament has odd order: an automorphism of order 2 would swap an ordered pair and reverse its arc, impossible, and Cauchy's theorem excludes even group order. If T≅T* via π, π² is an automorphism of odd order d, so π^d is a reversing involution. Such an involution fixes at most one vertex (an arc between two fixed vertices could not reverse). At even order 2m it therefore consists of m swapped pairs.

Fix the labelled reversal P interchanging corresponding sites of two ordered shores of size m. An S compatible with P has form [[A,B],[-B,-A]], where A is skew with all off-diagonals ±1 and B is symmetric with every entry ±1: these are necessary and sufficient. The orthogonal matrix U=2^(-1/2)[[I,I],[I,−I]] has determinant (−1)^m, and UᵀSU=[[0,C],[-Cᵀ,0]] with C=A−B. By Pfaffian congruence and the off-diagonal block identity, Pf(S)=(−1)^(m(m+1)/2) det C. No square root choices are involved. Each diagonal C_ii=±1 and for i<j exactly one of C_ij,C_ji is nonzero, equal to ±2. Conversely these data determine A and B uniquely. It is an exact bijection between compatible boards with the fixed involution and signed tournament matrices of size m with odd diagonal.

**Congruence.** Write D=diag(C_ii), M=DC, so M has diagonal 1 and one active signed ±2 entry per pair. In determinant expansion a nonidentity permutation uses at least 3 nonfixed sites (2-cycles forbidden). Hence det M≡1 mod8, then det M≡1+8c₃ mod16, where c₃ counts directed triangles in the active orientation (sign irrelevant mod16). Thus Pf(S) modulo 8 is an explicit signed diagonal product in this ordered chart, and absolute Pf(S) modulo16 belongs to the corresponding ± residue. This extends the archived mere oddness claim and does not make a classification on unlabelled classes.

**Moment theorem.** Choose uniformly from the 2^(m²) labelled boards compatible with one fixed reversing involution, equivalently choose C's diagonal signs independently and pair orientations and active signs independently and fairly. Then
```
E[Pf(S)^2] = ∑_{k=0}^m binom(m,k) a_k 2^k,
a_k = # permutations of k labels with all cycles length ≥3.
∑_{m≥0} E[Pf(S)^2] z^m/m! = exp(−z−2z²)/(1−2z).
```
Proof: in the product of two determinant expansions, distinct permutations use distinct directed coordinate sets. Conditional on orientations, a monomial involving an active entry or diagonal sign not used by the other has mean zero. The only surviving terms are identical permutations. A permutation with k nonfixed sites cannot contain a 2-cycle; for each of the k remaining arcs its required orientation has probability 1/2 (these unordered pairs are distinct), squared active entry is 4, while fixed diagonal squared is 1. Its mean square contribution is 2^k. Choose its k nonfixed sites and use the ordinary exponential cycle enumeration: exp(z)·exp(Σ_{j≥3}(2z)^j/j)=exp(−z−2z²)/(1−2z). Since the numerator is entire, coefficient divided by 2^m tends to exp(−1) by absolute convergence of the numerator at 1/2. Consequently E Pf² ~ 2^m m!/e. For an ordinary uniform labelled tournament of order 2m the Pfaffian expansion has exactly (2m−1)!! perfect-matching monomials, all cross terms zero by independent signs, so E Pf²=(2m−1)!!. Their ratio tends asymptotically to sqrt(πm)/e by the central binomial coefficient estimate.

**Replay.** Enumerated all 2^(m²) matrices for m=1,2,3,4 (66,066 total), expanding determinant literally over all permutations. Exact means 1,1,17,161 and zero failures of signed congruence modulo16. Histograms of Pf²:
- m=1: 1:2.
- m=2: 1:16.
- m=3: 1:384,49:64,81:64.
- m=4: 1:30720,49:8192,81:8192,225:6144,289:6144,961:3072,1089:3072.
The population is the planted/marked involution ensemble, not uniform on self-converse isomorphism classes or on all self-converse labelled tournaments with involution forgotten.

**Archived random-extension audit.** The code's has_k_extension ranges over size=1..k and thereby omits size=0 (all B), so its reported finite test does not verify the full extension axiom. The infinite iid tournament nonetheless satisfies all finite extension patterns almost surely: for any fixed disjoint A,B, infinitely many independent outside vertices match the pattern with probability 2^(-|A|-|B|); countable intersection and the back-and-forth argument give the generic self-converse tournament. A correct finite union bound is 2^k binom(n,k)(1−2^(-k))^(n−k) for the probability of any failure. Equality is not claimed.

No Chan–Pak prime coverage, extremal determinant bound, or general random Hamilton limit follows from this theorem.
