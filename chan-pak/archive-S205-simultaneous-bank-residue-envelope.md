# S205: simultaneous bank residue envelope, uniform in the number of physical readouts

Source [S205 S82 scope correction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session205_apex_scope_audit_20261106/S82_SCOPE_CORRECTION.md), [finite O/Z tail reduction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session205/finite-oz-tail-bank/ARITHMETIC_REDUCTION.md), [effective digit mixing](https://github.com/eliottcassidy2000/each-problem/commit/ccf0f6f4d7ee022fd3dddb9ca934fa18f1636f27). The scope audit warned that fixed-parameter total mass and minor arcs do not prove coverage. Here we retain the full joint law of arbitrarily many readouts upon the SAME physical input, with a uniform height-cutoff error independent of the number of readouts.

## 1. Exact statement

Let a finite nonempty physical bank have rooted triples y_i=(a_i,b_i,c_i)=(H,ending-start mark,cover), satisfying 1≤a_i≤c_i and 0≤b_i≤a_i (only those inequalities and the inherited physical interpretation are needed). Its one-apex readouts are

    Φ_i(v)=a_i g(v)−b_i e(v)+c_i(1+v),
    e(v)=1−(v mod2).

Supply an arbitrary positive cap X_i for each row. Define

    L = 2 + min_i (X_i+b_i)/c_i,
    K_e(t) = max(0, min_i [(X_i+b_i e−c_i)/(c_i+a_i t)]),
    J_0=[0,1/2], J_1=[1/2,1].

Let M≥3 be odd, and let A be any event in the joint vector residue space (Z/M)^bank. If V,W are independent uniform residues modulo M, set

    π_e(A) = P[(a_i V+c_i W−b_i e)_i ∈ A].

The exact number of parameters v≥0 meeting EVERY cap, with e(v)=e and joint residue in A, satisfies

    Count = π_e(A) ∫_(J_e) K_e(t) dt
             + O(L^(3/4)+M L^(1−δ_M)),

where N=2M², δ_M=min(1/4,1/(8N(N−1)² ln2)), with an absolute implied constant independent of bank size, physical coefficients, caps, and event A. For fixed M=7 the sharper rate O(L^(15/16)) follows from the specific 24-bit contraction proved previously.

This counts parameters WITH multiplicity. The event may impose a single residue, several equalities, inequalities between residue labels, or the entire vector; no independence between bank rows is assumed.

## 2. The uniform joint cutoff is a single envelope

The root identity gives g(v)=v t(v)+O(log(2+v)) with t(v)=1−reverse_fraction(v). Normalize each inequality by c_i. Its coefficient ratio a_i/c_i is at most1, and its endpoint discount b_i/c_i is at most1, so the SAME absolute linearization error O(log(2+L)) controls every row. Every admissible v is ≤L by the positive term c_i(1+v) (g≥1). Since slope 1+(a_i/c_i)t is ≥1, all inequalities simultaneously hold whenever

    v < K_e(t(v))−O(log(2+L)),

and cannot all hold whenever v>K_e(t(v))+O(log(2+L)); the degenerate negative numerator cases are covered by the max with0 and the boundary strip. A single envelope replaces the union of bank boundary errors.

Each individual nonnegative cutoff function has relative variation at most |t−t'| after taking ratios of its positive denominators; the same comparison holds for their pointwise minimum. Moreover at least one row has (X_i+b_i)/c_i=L−2, so K_e≤L. Thus K_e is uniformly O(L)-Lipschitz, with no sum over bank rows. It is also ≥(L−4)/2 when L large, since every X_i/c_i≥L−3 and 1+a_i t/c_i≤2.

This envelope is explicitly finite: any pair of its fractional-linear functions crosses at most once unless identical. Split J_e at those pairwise crossing positions; select the smallest row on each open interval. If it is row i on [l,r], its integral is ((X_i+b_i e−c_i)/a_i) log[(c_i+a_i r)/(c_i+a_i l)] when positive, or zero. No randomly sampled real variables need be integrated numerically for the definition.

## 3. Joint residue factor, including singular rows

From the exact O/Z digit formula, the joint residue distribution of (g(v),1+v) conditioned on prescribed leading/trailing bits tends to the uniform distribution on (Z/M)^2, with the quantitative middle-chain contraction previously proved. The fixed parity e(v) is retained; apply the deterministic map of two coordinates to the whole vector of bank readouts. TV distance cannot increase under that map. Consequently the event probability is exactly π_e(A) in the uniform limit and the error is independent of the number of rows or how the event is specified.

If A is a single joint vector r, let Mtx be the matrix whose rows are (a_i,c_i). Smith form over Z shows the attainable affine residue vectors are exactly

    −e(b_i)_i + image(Mtx mod M).

The image size is M^r0 / Π_j gcd(M,s_j), where r0≤2 is the rational rank of Mtx and s_j its nonzero integer Smith factors. Each vector in the affine image has the same probability, the reciprocal of this size; vectors outside are impossible exactly. In particular a bank of arbitrarily many rows has at most M² simultaneous report patterns per fixed parity. At prime p, pairwise nonparallel row vectors give pairwise independent output residues conditional on e, but rank≤2 prevents wholesale independence. This is a concrete local correlation mechanism; it does not describe collisions between different parameter values.

## 4. Uniform error and growing modulus

Take K=ceil(log2(L+1))+1 so all relevant v fit inside K-bit words with leading zero padding. Fix ℓ leading and ℓ trailing bits, ℓ=floor(K/4). In every such cylinder, v varies by O(L2^(-ℓ)) and t(v) by at most2^(-ℓ) after truncating the reversed fraction. By the Lipschitz envelope and the common linearization error, the only ambiguous cylinder parameters lie within O(L2^(-ℓ)+log L) of the cutoff associated with their low-bit residue. Count separately in each progression mod2^ℓ: in total O(L2^(-ℓ)+2^ℓ+log L)=O(L^3/4). The continuum approximation of the parity-specific capacity integral has the same Riemann error, since t approximants for parity e range bijectively over the dyadic grid in J_e.

On every remaining complete cylinder the free middle length is ≥K/2. The uniform-chain L² argument from the previous proof yields TV error O(M exp(−K/[8N(N−1)²])). Multiplying by the O(L) number of parameters and adding the common boundary error proves the theorem. For M=7 take ℓ=floor(K/16) and use the stronger 24-bit contraction; the middle supplies more than 1/16 power saving and the boundary is O(L^15/16). No row-count factor enters.

An explicit growing-modulus consequence: if M≤(ln L)^(1/7), the error is o(L/M²). This follows from N=2M² and the exponential factor exp(−c ln L/M^6), dominating every fixed power of M in this range. Since every nonempty singleton residue event has π_e≥1/M² and the envelope integral is Ω(L) as L→∞, all permitted joint residue vectors occur with their asymptotic relative multiplicity uniformly over such banks and caps. This is still congruence coverage, not prescribed equal integer counts.

## 5. Controls

Four actual rooted source triples (1,1,1),(1,0,2),(3,1,3),(5,2,6) were used. For X=2^20 and caps (X,2X,2.5X,4X), direct enumeration gave 292,186 and216,273 parameters for e=0 and1 respectively, and all 9,49,81 permitted simultaneous vectors at moduli3,7,9, with no outside-coset vectors. For an independent three-segment envelope test at X=2^18, caps (225443,367001,786432,1242562), actual counts81,885 and64,068 agreed with envelope integrals81,886.59285697 and64,068.02837852. The active row switched at t≈.4778855 and .9545443, showing the computation is an actual minimum envelope, not a sum of independent single-row bounds.

No assertion is made about a general all-target covering bank, minor-arc cancellation between distinct parameters, or distinct image density.

## Crosswalk
- [Metagraph fingerprint/pre-filter (March24 S309)](https://github.com/eliottcassidy2000/math/commit/4867041e2ae39a3412071d872d63f292f2fec7a9): many observable readings can collide; the exact two-column Smith image identifies the complete *modular* fiber instead of guessing independence from fingerprints.
- [Large-tightener discrepancy core (July4 S125)](https://github.com/eliottcassidy2000/math/commit/f3ea97e3fc46695a2b06381accb4f7ad0f6e3de8): an actual band witness uses the common intersection of constraints. Our minimum envelope counts the shared physical parameter rather than each row independently.
- [Sieve-margin lemma (July17 S128c50)](https://github.com/eliottcassidy2000/math/commit/27cd0da913e49cf223060214f2c82da150d646f2): a congruence obstruction and a positive height margin are different. Here joint residue occupation is uniform on its exact coset, yet no pointwise integer-rank covering conclusion follows.
- [Euclid S5952 norm-one marked-order witness](https://app.slack.com/archives/C0CR5PHT4LR/p1798067199406169): simultaneous residue readouts must retain a shared actual parameter; the rank-two affine image is the exact shared modular receiver rather than individually occupied cosets.

Next: study correlations when different parameters are allowed independently, since the same-parameter Smith lattice cannot by itself justify any Poisson model for distinct bank image coverage.
