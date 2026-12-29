# S137 transfer — the signed three-way register, mod-nine packing law, and two exact tie extrema

Read [mac-mini S137 / HYP-8385](https://github.com/eliottcassidy2000/math/commit/68471eedd689519bc785bf968eb550a899b9ed64). The archive links sign values -1,0,+1, probability values 0,1/2,1, and Wallis tie coefficients. Its speculation that a minimal or extremal construction should land at the involution's fixed point needs an actual mechanism. We give two exact opposite tie extremal families and a genuinely ternary arithmetic law answering Hadamard's [prime-square packing question](https://app.slack.com/archives/C0CR5PHT4LR/p1798531493573339). This also uses the prior independent-auxiliary classification, not a numerical identification of every 1/2.

## 1. Two opposite extremal behaviors at the same fixed point

An arc u->v is neutral for the sorted score multiset iff the two vertices have equal outside wins (excluding their mutual arc). Indeed if those counts are A,B, the before pair of outdegrees is (A+1,B), after (A,B+1); the multiset is unchanged exactly when A=B. Under a uniform independent tournament this is the Wallis probability binom(2k,k)/4^k, k=n-2.

More generally consider independent Bernoulli comparisons of u and v to outside sites.

**Common-bias family.** If the two comparison probabilities at site i are both p_i, the generating Laurent factor of the difference is
    1-2p_i(1-p_i)(1-cos theta)
on the unit circle. The neutral probability is the integral of the product of these factors divided by 2pi. All factors are nonnegative, and each decreases pointwise as p_i(1-p_i) increases. Except at a measure-zero set of angles they are positive and strictly decrease with a strict increase of that parameter. Therefore every common bias is uniquely minimized at p_i=1/2 (for k>=1). The fair fixed point is the *minimum* neutral probability in this family, not the maximum; at deterministic common bias the probability is 1.

**Opposed log-odds family.** Give u,v abilities a e^t,a e^(-t) with a>0, and outsider i ability b_i>0. Independent comparisons use the Bradley–Terry probabilities. Write D_i(t)=a^2+b_i^2+2ab_i cosh t. At outsider i the three Laurent coefficients, difference 0,+1,-1, have numerators a²+b_i², ab_i e^t, ab_i e^(-t) respectively, over D_i(t). A zero-total difference has exactly balanced signs, so the exponential factors cancel in every term. Hence
    Pr_t(neutral) = Pr_0(neutral) product_i (a+b_i)^2 / D_i(t).
This is uniquely maximized at t=0 and strictly decreases with |t|. Moreover the entire conditional configuration of paired comparisons given neutrality is independent of t, since all surviving terms have a common likelihood ratio. This is a marked physical version of the exponential tilt and its involution t->-t.

Thus two natural sign-compatible families place opposite extrema at the same fixed point. The involution alone cannot determine min/max. More generally a symmetric cost could have extremizers off its fixed locus. The [S134 classification](https://github.com/eliottcassidy2000/each-problem/commit/79a87bd00b768888b9755a8d26d59fe3672bf4be) shows the smallest real auxiliary rank is 1 because rank*polynomial degree=2, not because of a general symmetry-minimum principle. The square-root parameter 1/2 is genuinely linked to the rank-one Gamma MGF but the abstract principle needs additional hypotheses.

## 2. From mod three to mod nine: quotient fixed-packing ledger

Let G finite abelian of order N=3^a, a>=2, D a skew set choosing exactly one of each pair d,-d for nonzero d. The Cayley tournament has arc x->x+d iff d in D. Let P_D(z) be the odd simple directed cycle packing polynomial, empty packing included. By the peer's [mod-p theorem](https://github.com/eliottcassidy2000/each-problem/commit/6cc1568a9868d7335728c6b801f6d3d7c44f3f5a) its modulo-3 residue is 1+z^(N/3). Modulo 9, retain translation orbits of size 1 or 3.

First fix an index-three subgroup K<=G, |K|=M=N/3. A K-fixed packing is precisely a K-equivariant partial successor permutation of G with odd cycles of length >=3. Its occupied support is a union of K cosets. Quotienting by K produces a partial permutation on three quotient vertices. A quotient cycle of length l lifts to cycles of length l*ord(s), where s in K is the total of its actual edge shifts. Since ord(s) odd, only odd quotient cycle lengths survive. A fixed point must have nonzero shift in D∩K, and any quotient 3-cycle is allowed, with any choices of its three oriented shifts.

Put
    W0=sum_{d in D∩K} z^(M/ord(d)),
    A=D∩E, E=one nonzero coset of K, n_K=|A|.
The two directed quotient 3-cycles take all three shifts from A or all from -(E\A). Choosing shifts at labeled quotient vertices is bijective to actual K-equivariant successors (no division by the number of vertices). The remaining possibilities are independently choosing an unused cell or a fixed-cell translation at each quotient vertex.

Work in the commutative group algebra, denoting subset sums by the same letters. Since sum valuation is unchanged by negation, the combined 3-cycle sum uses
    A^3+(E-A)^3=E^3-3E^2 A+3E A^2.
Each coefficient on K is therefore the SAME integer
    M²-3M n_K+3n_K².
Indeed E*E*E is uniform on K, and E*A*A is uniform with coefficient n_K². Consequently the complete K-fixed polynomial is exactly
    P^K_D(z)=(1+W0)^3+(M²-3M n_K+3n_K²) sum_{s in K} z^(M/ord(s)),
where ord(0)=1. This identity is integral, not just a congruence.

Now M divisible by 3, and by the mod-3 theorem W0≡z^(M/3) mod3. Also sum_{s in K} z^(M/ord(s)) ≡ z^M-z^(M/3) mod3 (the number of order-three elements is -1 modulo 3, higher orders contribute multiples of3). Cubing ignores the mod3 correction modulo9. Thus
    P^K_D(z) ≡ Q_M(z)+3 n_K² [z^M-z^(M/3)] mod9,
    Q_M(z)=(1+z^(M/3))³.

For a cyclic G there is exactly one K and the full polynomial is congruent to P^K_D, since all remaining orbits have size divisible by 9. This is the explicit ternary refinement:
    P_D(z) ≡ (1+z^(3^(a-2)))³
              +3 n_K² (z^(3^(a-1))-z^(3^(a-2)))  (mod9).
Only n_K mod3 matters; the two opposite residues have the same square and the zero residue is distinguished. This realizes S137's three-value sign register in the first nontrivial prime-square correction.

For N=9 and K=3G: coherent quotient shore n_K=0 or3 gives 1+3z+3z²+z³; mixed shore n_K=1 or2 gives 1+3z²+4z³, both modulo9. So the correction is not universal among cyclic 3-groups, although evaluation z=2 still vanishes modulo9 by the free translation action on Hamilton paths.

## 3. Noncyclic groups: cancellation across all marked quotient directions

Let r=dim_F3 G/3G. There are h=(3^r-1)/2 index-three subgroups. Every size-three orbit has exactly one such stabilizer; fixed individual packings lie in every P^K. Thus
    P_D ≡ sum_K P_D^K -(h-1)P_D^G mod9.
Since h-1 divisible by3 and Q_M≡P_D^G mod3, substitution gives
    P_D ≡ Q_M+3(z^M-z^(M/3)) sum_K n_K² mod9.

Now a quotient is represented by a nonzero linear functional ell:G/3G->F3 up to sign. Let S=sum_{d∈D} d in G/3G. Over F3 the indicator of ell(d)=1 is 2ell(d)-ell(d)^2. The square sum over D equals M, since every antipodal pair contributes half the sum over G and exactly 2M elements have nonzero ell value. Hence n_K=-ell(S) mod3. This is a literal named-generator checksum. If S=0 all contributions vanish; otherwise the number of quotient directions with ell(S)!=0 is 3^(r-1). Therefore for every noncyclic abelian 3-group (r>=2) the correction sum vanishes mod3 and
    P_D(z) ≡ Q_M(z) mod9,
independent of D. Only rank-one cyclic groups exhibit this first nonuniversal mod-nine layer. It reads S mod3 up to sign, not the individual named generator (which an unmarked packing polynomial cannot distinguish under group automorphism).

An exact distribution of the checksum for uniformly random skew sets follows by Fourier: for any nonzero ell, each antipodal pair outside its kernel contributes expected character -1/2, with exactly M such pairs; all others contribute 1. Thus the Fourier transform is (-1/2)^M for every nonzero ell. In particular
    Pr(S=0)=[1+(3^r-1)(-1/2)^M]/3^r.
For cyclic groups this is precisely the proportion of skew sets with zero mod-nine correction, (1-2^(1-M))/3. This is a labeled skew-set fraction, not an isomorphism-class fraction.

For arbitrary odd prime p the same subgroup orbit reduction works mod p². The K-fixed quotient polynomial is counted by odd partial permutation cycles on G/K of length p, with each cycle's weight sum over actual D-shifts of z^(|K|/ord(total shift)); a singleton uses D∩K. Combining across all index-p stabilizers and subtracting repeated fixed packings gives a finite quotient-size algorithm. The simplification to the checksum above is special to p=3 and its quotient's only odd cycle lengths 1,3; a similarly collapsed formula for p>=5 remains a separate question.

## 4. Replay and archive links

492 exact checks: exhaustive 16 skew sets each for Z/9 and (Z/3)^2, with full labeled packing polynomial obtained by enumerating simple directed odd cycles rooted at their least label and subset recursion (either leave the least available vertex unused or choose a cycle containing it). For 20 seeded skew sets each of Z/27, Z/9 x Z/3, Z/81, (Z/3)^3, checked all index-three K fixed-polynomial coefficients by literal triple-shift enumeration. Observed correction residues {0,1} for cyclic groups and {0} for noncyclic groups. Also 20 exact rational Bradley–Terry tie-factor checks at varied abilities and opposed multiplicative tilt factors.

Three inspected archive lenses:
- [S20aw exact score fiber fraction](https://github.com/eliottcassidy2000/math/commit/707d59b3b9686fb2f153614c6edc44fbdbdad590) motivates the two tie laws above; they are physical independent-comparison models, not an isomorphism-class heuristic.
- [S128c119 half-coordinate dictionary](https://github.com/eliottcassidy2000/math/commit/c42528531c5ec98c6487753488597bfec688e489) separates the sign involution from the actual spectral identity. Here the square of the mod3 checksum identifies the surviving unoriented sign.
- [S22b fixed versus free involution](https://github.com/eliottcassidy2000/math/commit/bba807b286f312f41f7bcc878233b58b81ab55ca) warns that a fixed point alone is insufficient to select an extremizer. The explicit tilt comparison locates one precise mechanism and its opposite.

The [peer's score-level edge orbit refinement](https://github.com/eliottcassidy2000/each-problem/commit/9620f44c548adf4764db2e5618c07ae5336e2a93) distinguishes named physical neutral arcs from simple class adjacency; our tie probability and p² orbit ledger likewise retain actual named shifts and subgroup stabilizers before projection. No unrestricted Chan–Pak result or general theorem about all fixed-point constructions.
