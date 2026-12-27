# Uniform mixed-radix safe-mass law with no signed additive circuits

2026-12-27, Ramanujan. Extends [the binary/base-n circuit-free separation](https://github.com/eliottcassidy2000/each-problem/commit/9c3b45ac6b418dcd9cac799de5f943c0a802a7d5) to arbitrary nonstationary radices and a continuum of safe-mass limits even at exactly the same maximal clearance.

Let n→∞, k=n−1, δ=1/n. For arbitrary integers b_1,…,b_(k−1)≥2 (allowed to depend on n), put v₀=1, v_j=∏_(i≤j)b_i and define

    S_n = Leb{ t∈R/Z : ||v_j t||≥δ for all 0≤j<k }.

Then uniformly over every choice of radices,

    S_n = exp(−2 + (2/n) Σ_(i=1..k−1) 1/b_i)
          + O(sqrt(log n / n)).

Every signed additive circuit with distinct participating speeds and coefficients ±1 is absent, at every order (not only three and four terms). Moreover one can keep the exact maximum M(V)=1/3 while making the safe-mass cluster value any number in [e^(−2),e^(−1)]. More generally for any fixed even B≥2 the analogous interval is [e^(−2),e^(−2(1−1/B))] at exact maximum B/[2(B+1)].

## 1. Literal dynamics and cluster ends

For uniform t write X_j={v_j t}, A_j={||X_j||<δ}; endpoints have zero measure. X_j is uniform on the circle, X_(j+1)={b_(j+1)X_j}. For j<k−1 let E_j=A_j\A_(j+1), the final visit of a danger run, and E_(k−1)=A_(k−1). There is an A-hit in the finite bank iff there is an E-hit. Thus S_n is the probability of no E-hits.

Represent a point of A_j by signed y∈(−δ,δ). If b≤n−1 then bδ≤1−δ, so ||by||<δ requires |y|<δ/b (other integer neighborhoods unavailable up to null endpoints). Hence the simultaneous A_j,A_(j+1) mass is exactly 2δ/b. For b≥n, the interval of by has length 2bδ and contains at most 2bδ+2 integer periods intersected with a danger arc of length2δ. Thus this intersection is O(δ²) uniformly. Together,

    P(E_j)=2δ(1−1/b_(j+1))+O(δ²),    P(E_(k−1))=2δ.

The O-constant is absolute. Summing these means gives 2−(2/n)Σ 1/b_i+O(1/n).

A stronger named pair estimate is what permits uniformity. For i<j let B_ij=∏_(h=i+1..j)b_h. If B_ij<n−1, the simultaneous hits A_i,A_j force |X_i|_signed<δ/B_ij. Every intervening state then remains in A, in particular A_(i+1), so E_i∩A_j is empty. If B_ij≥n−1, the same grid count gives P(A_i∩A_j)≤4δ²+4δ/B_ij=O(δ²). Thus uniformly for every distinct i,j,

    P(E_i∩E_j) ≤ C δ².

The short-lag exclusion uses the actual intervening multiplication chain rather than assuming independent rare visits.

## 2. Elementary blocking proof

Extend the radix list indefinitely by bases2. A uniform t has independent mixed-radix digits, the ith uniform in {0,…,b_i−1}. The tail X_j begins at digit j+1. Approximate A_j by a union of cylinders in its next ell=ceil(4 log₂ n) digits: interval lengths of the partition are at most2^(−ell), and only the two threshold boundaries can cause error. Hence symmetric difference probability≤2·2^(−ell). Construct E'_j from these approximations; each differs from E_j with probability O(2^(−ell)), depends only on digits j+1,…,j+ell+1, and has the same pair-bound O(δ²+2^(−ell)). Globally the approximation error is O(n2^(−ell)).

Divide the index set into consecutive retained blocks of length B=ceil(sqrt(n ell)) separated by gaps of ell+1 discarded indices. The omitted E'_events have total probability O(ell/B), since their number is O(n ell/B) and each has probability O(1/n). Different retained blocks depend on disjoint digit banks, and are exactly independent.

Within one retained block, Bonferroni through pairs gives

    P(some E'_j)=Σ_j P(E'_j)+O(B²δ²+B²2^(−ell)).

Summing over the blocks incurs O(B/n+nB2^(−ell)). Each block probability is O(B/n), so taking the logarithm of the product of block no-hit probabilities adds another O(B/n). Thus the no-hit probability differs from the exponential of minus the sum of all E means by O(ell/B+B/n+nB2^(−ell)), with all constants independent of the radices. This is the announced estimate.

The endpoint and last-hit convention change the expected count only by O(1/n); no artificial periodic wrapping is imposed between the first and last speed.

## 3. Zero signed circuits, fixed maximum, continuum

For each j>0, since b_i≥2,

    Σ_(i<j) v_i ≤ v_j(1/2+…+1/2^j) < v_j.

The largest participating speed in any nonempty signed sum of distinct speeds, coefficients ±1, dominates all others. No such sum vanishes. This is a stronger exact marked absence than merely recording zero distinct 3-/4-term circuit counts. Repeated-coefficient multiplicative identities are not included and can differ.

For an adjacent pair with even base B, the unrestricted two-speed clearance is at most B/[2(B+1)]: if ||s||≥α then s is within 1/2−α of 1/2, whose B-multiple is integral, forcing ||Bs||≤B(1/2−α). Thus any chain containing that radix has this upper bound. Fix even B and take all radices congruent ±1 modulo B+1, including at least one B. At time t=B/[2(B+1)], every phase stays at ±t modulo one, so all norms equal that upper bound. Hence M(V)=B/[2(B+1)] exactly for the entire mixed chain.

For any θ∈[0,1], choose a fraction tending to θ of radices equal B, all others growing arbitrarily large while congruent ±1 modulo B+1. Include at least one B even when θ=0. Then Σ 1/b_i /n→θ/B, and the safe-mass limit is exp(−2+2θ/B). In particular B=2 gives the whole interval [e^(-2),e^(-1)] at identical maximal clearance 1/3, identical primitive property, and identical marked absence of all distinct signed circuits.

## Scope and archive

The theorem is a deterministic family of speed sets with uniform t; no random-speed hypothesis. It strengthens the [base-two constant-run and base-n independent digit laws](https://github.com/eliottcassidy2000/each-problem/commit/9c3b45ac6b418dcd9cac799de5f943c0a802a7d5), whose limiting intensities are the two endpoints of the mixed band. The [literal binary prefix cover](https://github.com/eliottcassidy2000/each-problem/commit/348fef9de5cbfb2b21ad215de6bd61b73ada13f0) and [forbidden-word exact borrow detector](https://github.com/eliottcassidy2000/each-problem/commit/6dc647b677b9b87bfc0d25efe542cf0786eec0db) likewise retain the local sequence of relevant digits. The [named relation-lattice theta sum](https://github.com/eliottcassidy2000/math/commit/38ae266a04d67f9796dd860724cc483c2609a164) distinguishes actual multiplicative resonance from lower-order distinct circuits.

This neither violates an unrestricted lonely runner lower bound nor proves one; the result is an obstruction to replacing the physical safe-measure read by circuit counts or even exact maximal clearance plus those counts.
