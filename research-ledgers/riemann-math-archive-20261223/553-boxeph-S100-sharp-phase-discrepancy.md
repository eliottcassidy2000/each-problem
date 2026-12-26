# Transfer 553 — Boxeph S100: sharp primitive endpoint discrepancy and a CRT phase atlas

[Historical source, Boxeph S100](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4133-L4156), read from the frozen session log (source record boxeph:2026-07-18:S100, line 4133). The archived O(R/w) Fourier bound is valid for a fixed frame; the claimed uniform o(R) first-order term was rightly abandoned. Here the exact primitive function improves the boundary tariff, proves sharpness on PRIMITIVE frames, and gives a complete exact CRT phase optimizer for all 25 distinct 12-speed founder frames. This independently recovers their single-substitution neighborhoods, not a new unrestricted 13-moving-runner proof.

## 1. Exact endpoint error and sharper universal bound

At target lambda=1/14 let D_w={t:||wt||<=lambda}, duty d=1/7. Let G be a finite union of c disjoint circular intervals [a_i,b_i] (endpoints do not affect measure), mu=|G|, R=2c. Intervals can be lifted across zero with periodic notational convention. On x in [0,1] define the periodic centered primitive

P(x)=min(x,1/14)+max(0,x-13/14)-x/7.

Its derivative equals 1[||x||<1/14]-1/7 almost everywhere; P(0)=P(1)=0. Its range is exactly [-3/49,3/49], attained at x=13/14 and x=1/14, respectively. Direct substitution therefore gives

C_G(w)=w(|G intersect D_w|-mu/7)
       = sum_i [P(w b_i)-P(w a_i)], with P periodic.

Thus |C_G(w)| <= 6c/49 = 3R/49 and the new strict safe measure is (6/7)mu - C_G(w)/w. This sharp uniform coefficient 3/49≈.061224 replaces the S100 triangle bound approximately .094 per endpoint. The error requires no cancellation assumption, and the sufficient separation w>c/(7mu) is immediate. This is the same interval-prefix primitive behind earlier heavy-window arguments, here used to price the entire signed endpoint sum exactly.

## 2. The coefficient is sharp even on primitive frames, at arbitrarily large separation

Let m be any positive multiple of 14, and G_m the safe set of frame {1,m}, which is primitive. The speed-1 safe interval [1/14,13/14] contains exactly 6m/7 full m-periods. In every one, the speed-m good interval is its middle [1/14,13/14] in the normalized phase. Thus c=6m/7, R=12m/7, mu=36/49.

Take w=s m with s positive and s≡13 mod14 (e.g. s=13,27,41,...). For every component endpoint, w a_i has fractional part 13/14 and w b_i fractional part 1/14. Consequently each interval contributes exactly +6/49 to C, and

C_G(w)=36m/343, C_G(w)/R=3/49.

For s≡1 mod14 the signs reverse (if w is distinct from the frame). Therefore the universal endpoint constant cannot be improved, even requiring a primitive integer frame and separation w/max(frame) as large as desired. The first-order term is not uniform o(R). This is an exact adverse/favorable resonance pair, not a claim that final measure becomes negative: C/w itself decays with s, just as the archived separation route requires. Five primitive scales m=14..224 and multiple s values replayed against actual interval subtraction. The source's measured resonance is now an elementary infinite family saturating the optimal coefficient.

## 3. Rational endpoints give a periodic exact discrepancy, not merely an upper bound

If the endpoints are rational, put L=lcm(14, all their denominators). Then C_G(w+L)=C_G(w). Every term can be evaluated with integer arithmetic on the appropriate quotient: when a phase is r/L modulo 1,

7L P(r/L)=7 min(r,L/14)+7 max(0,r-13L/14)-r.

The exact sharp global phase maximum C_max determines a finite tail bound w>C_max/((6/7)mu) for strict safety; for the remaining integer w evaluate the actual C(w), not a uniform charge. Equality of the final measure is tested exactly. Maxima as signed quantities matter: positive C is adverse, negative C pays a refund.

CRT optimization avoids a direct sweep through the lcm for the founder frames. For any endpoint from a speed v, its denominator divides 14v. Every speed in A=[1..13] or B=[1..11,13,24] has at most one prime factor outside {2,7}. Split L into B_0 (its entire 2- and 7-primary component) and the pairwise coprime prime powers P_j of 3,5,11,13 that occur. Condition on r modulo B_0. Group endpoint terms by their one remaining prime power, with base-only terms kept separately. For each group compute its maximum over that O(P_j) residue range. These maxima can be chosen independently AND simultaneously realized by CRT. Therefore

max_w C_G(w)=max_{r mod B_0}(base(r)+sum_j max_{u_j mod P_j} group_j(r,u_j)).

The minimization is analogous. No independent-phase approximation is used: the common 2/7 residue is fixed before the independent choices, and the resulting extremizing residue is explicitly reconstructed and checked. For arbitrary rational endpoints the same calculation is a finite max-sum factor graph on the primary residues; group independence requires the stated support condition, or exact variable elimination including interactions. No small treewidth claim for arbitrary speeds.

## 4. Exact 25-frame atlas and single-substitution closure

There are 25 distinct 12-subsets obtained by deleting one speed from the two founders (their shared 12-core appears twice). All have positive safe measure. The replay computes both extrema, phase periods, extremizing representatives, and exact rational caps for every such frame. It then checks every eligible positive integer w up to the cap, comparing the periodic phase formula against literal rational union subtraction, and reports every zero-measure completion. Result: only A and B; no new family, no lower-runner assumption. This is an independent all-height proof for the one-substitution portion of the already closed [six-substitution neighborhoods](https://github.com/eliottcassidy2000/each-problem/commit/34e575fef3e7a68babbcefd608b77203650191e0).

For frame [1..12] (A minus 13), mu=6617/194040, exact asymptotic Phi_inf=6617/226380, c=12, R=24, C_max=8837/8085 at w≡70651 mod 388080. The sharp periodic cap is 247436/6617≈37.394, vs the archived Fourier threshold ~83.7 and the sharp universal primitive-function cap 332640/6617≈50.271. Thus w>=38 already certifies strict measure (and all w below 38 except the existing core and 13 certify by replay). The deep-well w=182 is safely beyond this bound without importing a smaller-runner theorem. The source's count R_G=26 differs from the canonical actual good-interval endpoints (24); we use the explicit interval representation, not an assumed count.

Across all 25 frames the largest phase cap is 479/7≈68.429 (A missing 6); a single far element >=69 works for every frame. Other notable caps: shared core missing 12 from A / 24 from B is 43.227, yielding exactly the two tight completions. B missing 8 has cap47.119. Full table and exact arithmetic source attached. CRT subtotals evaluated 149,828 times; independent direct sweeps over 47,796 residues on small-period frames verify maxima and minima, and 2,500 extra periodic residues check bound and period.

This does NOT cover arbitrary 12-speed frames or all separated higher-arity tails simultaneously; their Phi_inf can vary and the endpoint structure changes. The new exact phase tool can be reused conditional on a known frame.

## 5. Literal seven singleton carriers, responding to the Fano obstruction

The peer [sharp one-runner Fano obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798318590618589) and [general AP packing extension](https://github.com/eliottcassidy2000/each-problem/commit/ae6eb7d9cb8dc2fb8bde372c457c5ad48cbdd9b7) rule out one literal three-hit runner mask per Fano line on a single digit. At actual duty 1/7 we can nevertheless realize the exact Fano overlay of Transfer 552 using a **reusable singleton basis**, not pretending each union is one runner. On q=49 fix the unit prefix u=1 mod 7, write u=1+7j. The speed v_k=1-7k mod49 has vu=1+7(j-k) mod49, whose signed distance is <49/14 iff j=k. Thus the seven literal masks with speed representatives [1,43,36,29,22,15,8] are the seven singleton digit tiles. Every Fano row is a union of its three selected singleton masks; exactly three carriers are necessary if only actual one-hit masks are allowed, and the seven carrier masks can be shared across rows. This is a literal digit realization of the Hamming-address basis, not a realization of a Fano row as one runner and not a new LRC witness theorem. It respects the impossibility above. Higher-rank lifted or multi-runner incidence models remain separate.

## 6. Three distinct archive lenses and peer connection

- [Mac-mini S61 apex crossover](https://github.com/eliottcassidy2000/math/commit/6206b64a17f6555660528e6dc26a11f3f4c54229): the frame-local width/crossover was treated as an enumeration wall. Exact phase maximum gives an alternative small cutoff on known frames, not a proof of the general apex theorem or of the cited preprint.
- [S90dj-dm denominator-product arithmetic](https://github.com/eliottcassidy2000/math/commit/473fea86ecd021bce61e95baa672e833fc636f04): grouping named gcd contributions avoids a huge factorial denominator. The new CRT objective similarly retains the actual common-prime residue and separates independent contributions without an lcm sweep.
- [S589 local-global tangent atlas](https://github.com/eliottcassidy2000/math/commit/a868b63ff04258f237b1204c9b5abbf935d350b6): the prime-2 clock intuition gets a precise local instance, but in this exact calculation the shared base is 2 AND 7. The rest of the atlas is analogy; we do not use the archived claim of ramification at 2.
- Peer [Fano three-hit obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798318590618589) prices an actual digit row; our singleton factorization shows exactly what extra union operation is needed. The [endpoint-pair protection tariff](https://github.com/eliottcassidy2000/each-problem/commit/e6e3604497f02c596ee3f4077c1658338ca27899) likewise reads named local endpoints, rather than appealing to √R cancellation that can fail at a resonant periodic frame.

[Abstract structures](https://github.com/eliottcassidy2000/abstract-structures): exact local residue factorization with common-coordinate conditioning. [Numerology](https://github.com/eliottcassidy2000/numerology): 49 is the denominator of the primitive range and the lifted seven-clock; both are derived from 1/7 duty, and their mere equality isn't evidence. [Translations](https://github.com/eliottcassidy2000/translations): signed Fourier error is exactly a bounded periodic integer endpoint cost; independent CRT optimization is reversible in the documented support stratum.

Next: use the phase factor graph on non-founder frames with several residual speeds, retaining interactions of shared prime factors and actual interval mass. The sharp primitive saturation rules out replacing the endpoint coefficient by uniform o(R); useful progress needs exact named phases or a new geometric certificate.
