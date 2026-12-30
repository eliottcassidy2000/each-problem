# No finite fixed residue-and-gcd ledger determines LRC coverage or its full depth law (S605)

Archive [S605/HYP-2161](https://github.com/eliottcassidy2000/math/commit/e7b9f0f54702b9074e07646df7ed00da5da228f8) proposes that the floor shell modulus C=2n−1 and refinements might provide conservative probes for p0-cancellation. The theorem below excludes any fixed modular probe bank, even augmented by exact pairwise gcds. It also identifies the extra assumption a successful shell/CRT proof must use: adaptive, height-sensitive endpoint/resonance information, not just further fixed congruences.

Fix n≥3, m=n−1, and any finite collection of positive moduli C1,...,Cs. Let M be a common multiple of all of them, n, 2n−1 and 1,...,m. For every ε>0 there is a primitive increasing integer bank v1<...<vm with all of the following exact properties:
    v_i ≡ i mod M              (named AP residues),
    gcd(v_i,v_j)=gcd(i,j)       (all named pair gcds),
    gcd(v_1,...,v_m)=1.
Nevertheless the entire depth and named safety-pattern law at floor θ=1/n is within total variation ε of the product of m independent Bernoulli good indicators with marginal α=1−2/n. In particular choosing ε<α^m gives p0>0, whereas the AP {1,...,m} has p0=0 by the circular pigeonhole principle. Thus the fixed shell bank and exact all subset gcds of size≥2 cannot determine the collapse decision or the full overlap law.

## 1. The literal high-frequency injection bound

For any fixed previous speeds v1,...,v_{i−1}, their good/bad Boolean vector partitions the circle into at most K=1+2 Σ_{j<i} v_j open intervals where the pattern is constant (the finitely many boundary points have zero measure). Let B(t)=1[||v t||>θ] for a new positive integer v. In any interval I,
    |meas{t∈I:B(t)=1}−α|I||≤2/v.
Split into complete periods of length1/v, where equality holds exactly, and at most two incomplete periods. This bound is uniform in the locations of the old intervals and in all the old pattern labels.

Write Q for the law of the old k-bit pattern and Q' for the extended (k+1)-bit law. Within each old pattern, each of its intervals has the above discrepancy for one new bit outcome and the opposite signed discrepancy for the other. Summing absolute discrepancies over the old patterns gives
    d_TV(Q', Q⊗Bernoulli(α))≤2K/v.
This is a quantitative deterministic coupling on the actual t-circle, not a random-speed or approximate CRT assumption.

## 2. Preserve exact AP arithmetic while making the new phase fresh

Take v1=1. Having selected v1,...,v_{i−1}, let L_i=lcm(M,v1,...,v_{i−1}) and select any
    v_i=i+t_i L_i
with t_i sufficiently large that v_i>v_{i−1} and 2K/v_i<ε/2^i. This can be done by explicit ceiling arithmetic, with no prime conjecture or search. All v_i≡i mod M by construction. For j<i,
    gcd(v_i,v_j)=gcd(i,v_j)=gcd(i,j),
where the first equality uses v_j|L_i and the second uses i|M and v_j≡j mod M. Since v1=1 the bank is primitive. Pair gcd equality also implies equality of every gcd on subsets of at least two indices (combine gcds against one common member).

The first one-bit law is exactly Bernoulli(α). Tensoring a distribution with an independent common bit preserves total variation distance. Thus the triangle inequality inductively bounds the distance to the m-bit independent law by Σ_{i=2}^m ε/2^i < ε, as claimed. Mapping the pattern to its depth, or testing the all-good event or any named overlap, cannot increase total variation. The AP itself also has exactly the same named residues modulo every C_j and all named pairwise gcds. Because the moduli were arbitrary, this proves a barrier against every preassigned finite modular bank, however large.

Notice the actual arithmetic data preserved: residue multiplicities and which *named* velocities (and therefore all their signed sums/differences modulo fixed moduli) occupy which fixed shell; exact pairwise gcds; every unit time a/n and its phase pattern; and primitivity. What is forgotten: the actual heights of lifts, literal endpoint denominators and absolute integer resonances. In particular the reciprocal tariff from [S603](https://github.com/eliottcassidy2000/proven-conjectures/commit/5f492b2c95eeeac840ccfb810fd263ca29e46442) is not held fixed. A genuinely adaptive probe may distinguish these banks, so the result does not preclude a full literal CRT endpoint dictionary.

## 3. Why the Fourier presentation needs more than finite modular shell labels

The AP and these banks have the same prescribed congruence relations c·v modulo every C_j for every integer vector c, but not the same literal equality c·v=0. This is exactly the hidden input to the harmonic cancellation formula. The AP's nonzero resonance corrections cancel its free positive p0 term, while our high-frequency bank can make the entire Boolean phase law arbitrarily close to the independent/free baseline. One must not treat the residue-class approximation to the relation lattice as the relation lattice itself. This refutes conservativity of every fixed-modulus shell probe (even with exact gcd shadow) on the named residue/AP shell stratum; it does not refute a proposed map that also retains a complete adaptive literal relation lattice.

The construction also provides arbitrarily large separations in depth entropy at fixed n via continuity of the finite law's entropy. Compare AP law in the reviewed [S602 Farey distribution](https://github.com/eliottcassidy2000/proven-conjectures/commit/ba8c30bf6da44902f89aa5d9b60841014bb9837d) with the binomial product depth law. Again no general optimization conclusion follows.

## 4. Explicit small calibration

At n=5, m=4, take M=lcm(5,9,1,2,3,4)=180. A simple integer construction for ε=1/20 sets v1=1 and picks each t by ceiling the desired bound ε/2^i. The resulting banks may be very large; all named congruences and gcds are exact by the proof, and the p0 lower bound is (3/5)^4−1/20=199/2500>0. The AP p0=0. The demonstration requires no enumeration of the huge total periods—the entire discrepancy proof is local interval counting by the old endpoint partition.

More modest explicit single-velocity lifts can give positive zero cell with much lower heights. For example preserve the others and replace top m by m+t·lcm(M,1,...,m−1), and choose that velocity sufficiently large compared to one actual safe interval for the first m−1 AP speeds at threshold1/n. Such an interval exists at time 1/(n−1), where all distances of the first m−1 speeds are at least1/(n−1)>1/n. Every interval of length exceeding1/v contains a full period of the newly lifted runner and hence an actual all-good point. This elementary special case already destroys fixed-modulus conservativity; the full construction establishes much more—arbitrarily independent named phase patterns with the exact pair gcd shadow.

This is a theorem about finite residue observers and phase laws, not global Lonely Runner, a claim that every arithmetic lift is loose, or an NP-hardness theorem.
