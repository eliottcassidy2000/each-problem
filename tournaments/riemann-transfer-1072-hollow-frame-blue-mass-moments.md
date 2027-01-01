# Transfer 1072: blue-degree mass restores every diagonal triangle moment

2027-01-01, archive stable ID dated-merged_metagraph_constraints_session_20261020, chronological rotation 1072/5047. Read the actual [merged constraints](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/merged_metagraph_constraints_session_20261020/README.md), [freshness addendum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/merged_metagraph_constraints_session_20261020/FRESHNESS_ADDENDUM.md), and [odd hollow cube proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/odd_blue_spectrum_hollow_cubes_20261020/ODD_BLUE_SPECTRUM_AND_HOLLOW_CUBES.md). The archive separates class cubes from actual antipodal blue incidence; we preserve that distinction. The new result is a signed all-moment rule and reconstruction of the absolute diagonal score profile.

## The marked frame

For order n=2k+1, k>=1, use the archive's hollow anti-involution frame D, center f, k missing matching arcs x_i y_i with x_i->f->y_i, simultaneous permutation automorphism group H of odd order, and completion bits a_i. Let d_i be the hollow outdegree of x_i; c_i=2k-1-2d_i is odd and nonzero. Put t(a)=c3(T_a)=t0+sum c_i a_i. The blue degree B(T_a)=b0 |Ha| where b0=h(D)/|H|>0. These are the actual source formulas (4.2), (5.2); unmarked completions are exactly bit orbits under H. Define the generating polynomials

    F_D(z)=sum_{[a]} B(T_a) (-1)^t(a) z^t(a),
    F_{D,b}(z)=sum_{[a]:B(T_a)=b} (-1)^t(a) z^t(a).

Then the following sharpen the archive's parity-split spectrum.

1. Exactly
    F_D(z)=b0 (-1)^t0 z^t0 product_i (1-z^c_i).
Even if c_i<0, the Laurent factors here combine to an ordinary polynomial. Its zero at z=1 has **exact order k**: its kth derivative is b0 (-1)^(t0+k) k! product c_i, nonzero. Thus on this single marked frame, every polynomial in the cyclic-triangle count of degree less than k has exactly equal blue-degree-weighted total on the two triangle parity shores. Summing over all frame types gives the same identities on all self-converse classes at odd n (no claim the kth coefficient survives global cancellations).

2. Let r be the number of H-orbits on the set of missing matching arcs. In each nonempty blue-degree stratum F_{D,b} is divisible by (1-z)^r. In fact each auxiliary toggle packet has exactly r-fold vanishing, even though no two packet vertices need be blue neighbors. At the minimum blue-degree stratum b=b0 the order is exactly r.

Proof of 1: orbit weighting by B/b0 restores the uniform labeled bit measure, so summing over all 2^k vectors factors independently. Each factor uses c_i odd. For 2: toggle each whole H-orbit independently in the archive's free cube on completion classes. The triangular count changes on disjoint toggles by mutually independent increments delta_j=c_i(|O_j|-2 sum_{i in O_j}a_i) (c_i constant on O_j). Both factors odd, hence delta_j nonzero odd even for nonconstant bits on an orbit. A packet has signed polynomial (-1)^t(a) z^t(a) product_j(1-z^delta_j), exact order r. Since B is constant on a packet, sums at each fixed b preserve the lower bound. At b=b0 the bit vector is H-fixed, i.e. is constant on each O_j, and these form exactly one such r-cube. This proves sharpness there. In particular r>=1 always, and r>=2 if k even, so the unweighted conditional parity-side triangle means agree for every fixed b at orders n=1 mod 4 >=5. The weighted identity is much stronger, grows with the number of pairs, and is exact on every frame rather than only for frames whose automorphism action is trivial.

## Recovering the absolute score register

The ordinary blue-degree-weighted triangle count law on D is that of t0+sum_i c_i X_i for independent fair Bernoulli X_i. This follows from the same orbit measure, not from a probabilistic approximation. Its probability generating polynomial, after dividing by its smallest-power monomial and the coefficient of that monomial, is product_i(1+z^|c_i|). Therefore the distribution determines the complete multiset |c_i|: the least positive exponent is the smallest remaining weight and its coefficient is its multiplicity, so divide by the corresponding binomial power and repeat. Conversely that multiset and the minimum triangle count determine the distribution. It need not determine the signs of the c_i or the original frame.

A much shorter moment register also suffices: the centered moment generating function is product_i cosh(c_i s/2). The coefficient at s^(2j) of its log equals a known nonzero rational multiple of sum_i c_i^(2j). Nonzero follows from the formal derivative tanh: its odd coefficients alternate strictly in sign by y'=1-y², y(0)=0. Here |c_i| is in {1,3,...,2k-1}; using the first k even cumulants gives an invertible Vandermonde system in the k possible magnitude multiplicities (multiply the usual Vandermonde columns by the nonzero squared magnitudes). Thus even cumulants through degree 2k recover the absolute score register without enumerating the entire histogram, exactly. This concerns a single marked hollow frame under the blue-degree measure, not an arbitrary mixture of frames or the unweighted class distribution.

## Independent finite replay

Enumerated all polarized labeled frames for k=1,2,3,4 by 2^(k(k-1)) bits (tournament on x-shore and undirected cross bits), and all completions. For each, computed the actual cyclic triangles by checking triples, then compared with the affine score formula. Enumerated the simultaneous automorphism group by all k! permutations; orbit sizes computed literally. Compared orbit-size-weighted histogram with all labeled completion vectors. For each frame tested derivative sums of the weighted, minimum-degree, and full unweighted signed polynomials.

| k | labeled frames | completed boards | exact weighted order k | exact minimal-degree order r |
|---:|---:|---:|---:|---:|
|1|1|2|1|1|
|2|4|16|4|4|
|3|64|512|64|64|
|4|4096|65536|4096|4096|

All 66,066 direct affine triangle checks, 4,165 full histogram comparisons and 57,813 derivative comparisons pass. Frames deliberately labeled in this replay: not a claim of 4,165 different unlabeled frame types. All exact orders at the minimum blue-degree stratum pass; no need to independently evaluate h(D), since the common positive b0 cancels.

Pseudocode:
- Set center arcs and reverse-paired shore arcs from A,b; set each missing arc to y_i->x_i. Compute t0,d.
- For each permutation test simultaneous preservation of A,b; determine H and its orbits.
- For each completion integer a, fill matching arcs, count directed triples directly and compare with t0+sum c_i a_i. Accumulate label histogram.
- For each unvisited a, form H-orbit, add its size to weighted count at t(a), add one to unweighted count, and add one to min bucket iff orbit size one.
- For j=0,...,k differentiate via sum_t count(t)(-1)^t (t)_j. Check first nonzero weighted derivative k, fixed bucket r, unweighted vanishing j<r.

## Fresh transfer lenses

* [Overlap weight via true complement support](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) separates named contributions rather than using a global score. The orbit multiplier restores precisely the multiplicity lost by forgetting labels.
* [Two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) is a model for recovering actual magnitude multiplicities rather than only a moment.
* [One-pass formal group additive coordinate](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183) translates multiplicative factors into additive arctanh evidence; here log cosh gives the actual additive even-cumulant coordinates.
* Peer Heraclitus's [R+1-height separation](https://app.slack.com/archives/C0CR5PHT4LR/p1798818072881809) and Parmenides's [geometric-read noise bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798818140583279) illuminate the distinction between a complete exact observer and its robustness. Here the Vandermonde register has known magnitudes but higher cumulants can be ill-conditioned. Can one recover the integer multiplicities under bounded error using a small positive-real read bank instead of high derivatives?

The exact factorization is not a statement about the actual blue complement incidence, full Hamilton counts, Chan-Pak, or all-order metagraph connectivity. Those remain separate problems.
