# S282 — finite carrier cores and exact dyadic receiver normalization at fixed H

Source [S282 global fixed-receiver compression](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session282_chanpak_20261112/compression/PROOF.md). The source bounds order for fixed deletion count h and receiver V. Here we instead fix H, and obtain a complete finite-core description of **all seven rooted coordinates**, including arbitrarily large receivers. This is an exact description in terms of finite physical core enumeration, not an efficient target-coverage algorithm.

For a pointed tournament T with root v write H=H(T), h=H(T-v), Q the number of ordered two-path covers of the deletion (empty slots allowed), U,V weighted root-start/end path masses, d,e their signed length masses (odd minus even). Delete every singleton strong component of T EXCEPT the pointed vertex if its own SCC is a singleton. Call the remaining physical pointed tournament T0. Let a,b count deleted singleton components strictly before and after the root's SCC, respectively, in canonical SCC order.

**Theorem.** The seven coordinates are exactly

    H=H0, h=h0,
    Q=2^(a+b) Q0,
    U=2^b U0,   V=2^a V0,
    d=d0 if b=0, otherwise 0,
    e=e0 if a=0, otherwise 0.

Every nonnegative pair a,b occurs by adding a global-source chain and a global-sink chain to T0, retaining its root. Thus the locations of the neutral singletons among the earlier or later SCCs do not affect the full fusion carrier, even though they can affect the isomorphism class. The order of T0 is at most H+1 for H>1, and exactly one for H=1. For H>1 with nonsingleton root SCC the bound is H.

Proof. Every SCC is an ordinal factor, so a singleton component has Hamilton count 1, and stays an ordinal singleton even after deleting the root. Thus H,h stay fixed. Every ordered two-cover of the deletion extends to one with each designated singleton assigned freely to either cover slot, with a unique location within that slot by SCC order; Q scales by 2^(a+b). For a root-start path and its complementary path, a singleton strictly before the root's component cannot belong to the former. It inserts uniquely in the complementary path and does not change the signed channel. Each singleton strictly after the root's component has two independent choices of path, inserting uniquely either way. Its two choices have opposite signs in the signed root-start mass, and equal unsigned weights. This gives U,d. Reverse all arcs to get V,e. All extensions are actual tournaments; the two-power scaling follows from the bijections, not an approximate limit.

For the size bound use the strong tournament Hamilton-cycle lower bound as in S282: each nontrivial SCC C has |C|<=H(C), H(C)>=3. The sum of the path counts of the nontrivial SCCs is at most their product H (induct from x+y<=xy for x,y>=3). The only additional retained vertex could be the singleton containing the root. The all-transitive H=1 case has no nontrivial SCCs. QED.

**Receiver-ray corollary.** For ANY fixed admissible H,h, enumerate all pointed cores of order <=H+1 with no nonroot singleton SCC (for H=1 only the singleton), having that H,h. This finite list gives the entire infinite receiver set as the union of
    (V0,e0) and (2^a V0,0), a>=1.
Every listed value and every doubling is attainable; none outside the list occurs. In particular only finitely many odd parts of V occur for fixed H,h, and each is an exact dyadic ray after its first physical rung. A decision algorithm for any specified H,h,V,e therefore needs only the finite core census and exact division by 2. This complements the archive bound in terms of h,V, because the universe here does not grow with V.

**Renewable bank preparation.** Suppose actual pointed tournaments have common h, possibly different V_i, and desired raw H spacings. There exists independent neutral source padding making their entire receiver triples equal IF AND ONLY IF all V_i have the same odd part. Necessity: only factors of two change V. Sufficiency: choose a common exponent strictly larger than every current v_2(V_i); append the required positive number of global source vertices to each. All H and h survive and each e becomes zero. A common triangle preparation then sets e=h if desired, transporting the count differences and receiver equally by the archive's update. Thus a search for a new renewable r-bank can group by h and oddpart(V), not by the entire V. This is exact for independent neutral source padding, not for all possible repairs. Equivalently the ordinary numeric target may be searched across normalized core rays before selecting a particular common scale.

Literal controls: every labelled order-1 through order-5 tournament rooted at vertex 0 (1,099 boards), with global singleton source, sink, and both, 3,297 full packet comparisons. All seven coordinates computed from direct subset path recursions, with both root-start and root-end masses signed separately. The proof of all-internal neutral positions is by ordinal component insertion, not finite testing.

Three historical roots: S259 neutral singleton transport, 1/8 centered modular wedge's signed carry, and S273 visible-prefix quotient bias. The new normalization is analogous to the prime-power Smith stabilization and the fixed-odd-core conormal split: it preserves an actual carrier after stripping only the named unit growth. It is not a proof of Chan–Pak or a claim that arbitrary equal H tournaments are isomorphic.
