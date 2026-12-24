# S270 marked-spine converse Burnside and fixed-Hamilton-path moment law

Source: [S270 common carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session270_chanpak_enumeration_20261111/SYNTHESIS.md). Archive counts tournament classes B(k,m) with a marked k-vertex core and an ordered m-vertex transitive spine, modulo core permutations fixing each spine vertex. It also computes ordinary labelled mean H. We keep the actual markings and add the entire converse involution, its exact recurrence, sharp asymptotic frequency, and an independent named anti-involution Hamilton fixed-path law. Not an unmarked A000568 enumeration or a global Chan–Pak proof.

## 1. The converse involution on the marked class space

Reverse every arc, and also reverse the order of the spine positions so the spine is again forward. Call this C. It commutes with the core permutation action. Let S(k,m) count B-classes fixed by C. The number of classes modulo converse is (B+S)/2; the number of nontrivial converse pairs is (B−S)/2.

By coset Burnside,

    S(k,m)= (1/k!) Σ_(pi∈Sym(k)) #Fix(C pi).

Proof: ordinary group Burnside for the product with the two-element involution gives (B+S)/2, subtracting its ordinary half. Equivalently a self-converse orbit contributes exactly k! pairs (object, witnessing core permutation) by orbit-stabilizer.

A fixing pi combined with spine reversal is an anti-automorphism of the tournament. Its possible cycles are exactly lengths 2a, a odd, and at most one fixed point. To see necessity, an odd cycle of length>1 would send an edge around an odd, unswapped orbit, contradicting reversal. In an even cycle, opposite endpoints swap after half its length, which must be odd. Two fixed points cannot share an edge. Sufficiency: for each unordered-edge orbit, choose one orientation; propagate reversal along it. Every return with ordered endpoints preserved has even length, and opposite-endpoint returns have odd length, exactly the required consistency. For a transitive spine the specified reversal already acts consistently there.

Write core cycle partition λ=(1^f,2a_1,...,2a_c) with odd a_i, f∈{0,1}, k=f+2Σa_i. Require f+[m odd]≤1. Put z(λ)=∏_l l^(multiplicity_l) (multiplicity_l)! and

    E(λ) = Σ_i a_i + 2 Σ_(i<j) gcd(a_i,a_j) + f c.

This is the number of free core-edge orbits: each 2a cycle has a distinct orbit for every cyclic distance1,...,a; between even cycles there are 2gcd(a_i,a_j) orbits; a fixed point to each even cycle gives one. For cross arcs, every core even cycle contributes two orbits per spine pair and one per spine singleton, total m. A core fixed point contributes floor(m/2). Hence the exact formula

    S(k,m) = Σ_(λ allowed) [2^E(λ)/z(λ)] 2^(c m + f floor(m/2)).

This includes k=1, S(1,2t)=2^t, S(1,2t+1)=0. Actual examples (k,m)=(3,2): B88,S16; (4,2): B704,S32; (5,1): B296,S0. The last zero is the forbidden two fixed vertices, not a random symmetry accident.

## 2. All-spine recurrences and exact asymptotic fraction

For even k=2r≥2, f=0. Since a_i odd, c ranges over r,r−2,...,1 or2. Every such c occurs, by taking c−1 ones and one odd remainder. Positive coefficients aggregate all λ of that c. The exact minimal rational recurrence polynomial in m for S is therefore

    ∏_(c=r,r−2,...>0)(X−2^c),

of degree ceil(r/2)=ceil(k/4). This follows from independence of distinct nonzero exponential sequences (Vandermonde).

For odd k=2r+1, S vanishes at odd m and on m=2t is a positive sum of powers 2^((2c+1)t), c=r,r−2,...>0, except r=0 permits c=0. The minimal recurrence in the full index m is

    ∏_c (X²−2^(2c+1)),

of degree 2 ceil(r/2) for r≥1, and 2 for r=0. One can split each exponential into two nonzero equal weights at opposite square roots.

The archived ordinary B sequence has minimal polynomial ∏_(ell=k,k−2,...>0)(X−2^ell). For the quotient (B+S)/2, there is no cancellation of a shared frequency because the coefficients are positive. At k≡0 mod4 the converse frequencies form a subset of the ordinary frequencies, so the recurrence order stays k/2; at k≡2 mod4 they are disjoint, giving k/2+ceil(k/4). At odd k the noninteger positive and negative square-root frequencies are disjoint from the ordinary ones, giving ceil(k/2)+2 ceil(r/2) (k=1 exception3). This is an exact infinite marked census, not a statement that unrestricted A000568 obeys a constant-order recurrence.

For fixed k and m→∞, the leading B coefficient comes from the identity core permutation, 2^binom(k,2)/k!, base 2^k. The leading S coefficient comes from λ=2^r 1^f, E=r²+fr, z=2^r r!, base 2^(k/2) on allowed parity. Thus

    S(k,m)/B(k,m) ~ (k!/r!) 2^(-r²-fr) 2^(-km/2)

for even k along all m, and odd k along even m. On odd m at odd k it is exactly zero. For k=1,2 the formula is exact for every allowed m. Thus the ratio decays on a precise exponential scale as the named spine length increases, without assuming the ordinary and self-converse populations are sampled by the same weights. For k5 the unmarked m0 ratio is8/12, but the spine-preserving parity already kills the entire m1 self-converse sector.

## 3. Named anti-involution: exact mean of Hamilton paths fixed under reversal

Any anti-automorphism has order twice an odd integer, so raising it to its odd part gives an anti-involution. However we do not identify all such involutions or claim they are unique. Fix a NAMED anti-involution on the k core vertices (r=floor(k/2) transpositions, one fixed iff k odd), together with spine reversal. Assume not both k,m odd. Sample the tournament uniformly among all marked boards fixed by this anti-involution (independent fair orientations on its free edge orbits). It acts on Hamilton paths by applying the involution to each vertex and reversing the path. Let F be the number of paths fixed by this path involution. Put s=floor(m/2).

The exact mean is

    k even: E[F] = r! E[(1+2 Bin(r,1/2))^s],
    k odd:  E[F] = r! E[(2 Bin(r+1,1/2))^s]  (m even).

Here Bin is a genuine binomial random variable; this is a moment identity, not apparent independence of the original path events.

Proof for r≥1: fixed Hamilton paths have a first half containing exactly one member of each transposition, then the possible fixed center vertex, then the involuted reverse. Choose order and representatives of core pairs in r!2^r ways. Distribute the s named spine pairs into r+1 slots around the core list. In each nonterminal slot, for each selected spine pair there are two possible representatives; the within-slot ordering must be increasing. Distinct first-half edges involving core vertices, together with the central edge, belong to independent free orientation orbits: their mates are in the mirrored half, not any other first-half edge. Hence allow one factor 1/2 for each required random orientation.

If the center is core (k odd), the central joining edge is random in all cases. With no spine runs the r−1 core-core joins plus central edge cost 2^(-r). Each nonempty slot adds one extra random join (two in place of one for internal slots, one extra at either end). Thus the exponential generating factor in z marking the s labelled spine pairs in EACH slot is 1+(e^(2z)−1)/2=(1+e^(2z))/2. Cancel 2^r against the baseline cost. The mean is r! s! [z^s]((1+e^(2z))/2)^(r+1), giving the binomial moment.

If k even the center is a spine vertex or the central edge joins paired vertices. With no terminal spine run the central orientation is random. If the final slot is nonempty, its last representative must be on the lower shore of the paired spine positions (whether the center is a fixed spine vertex or the mate of the last vertex). Since this slot is increasing, all its members must then be on that shore; exactly one representative per spine pair. The added core-to-spine join replaces the central random join, so cost is unchanged. This last slot contributes e^z; the first r slots contribute (1+e^(2z))/2 each. The same cancellation yields r! s! [z^s] e^z((1+e^(2z))/2)^r. For r=0, the even-k formula is the single transitive spine path (k=0); the odd-k formula is k1 where an empty spine has F=1, and s>0 gives 2^s choices with one random center edge, mean2^(s−1), agreeing including s=0.

Every other path falls in a two-element orbit of the named involution, so H≡F mod2 for each board. The exact mean law is NOT total E[H] under ordinary-class or self-converse-class uniform sampling. The named anti-involution, and its full marked path credit, must not be silently forgotten.

## 4. Finite checks (independent of infinite derivations)

Direct raw boards, canonicalized only by all core permutations, and compared with reverse-plus-spine-reversal. Enumerated every board in the following 20 small (k,m) families (raw edge choices ≤16 bits); exact S agrees with anti-permutation coset formula:

```json
[
  {
    "k": 1,
    "m": 0,
    "raw": 1,
    "S": 1,
    "ordinary": 1
  },
  {
    "k": 1,
    "m": 1,
    "raw": 2,
    "S": 0,
    "ordinary": 2
  },
  {
    "k": 1,
    "m": 2,
    "raw": 4,
    "S": 2,
    "ordinary": 4
  },
  {
    "k": 1,
    "m": 3,
    "raw": 8,
    "S": 0,
    "ordinary": 8
  },
  {
    "k": 1,
    "m": 4,
    "raw": 16,
    "S": 4,
    "ordinary": 16
  },
  {
    "k": 2,
    "m": 0,
    "raw": 2,
    "S": 1,
    "ordinary": 1
  },
  {
    "k": 2,
    "m": 1,
    "raw": 8,
    "S": 2,
    "ordinary": 4
  },
  {
    "k": 2,
    "m": 2,
    "raw": 32,
    "S": 4,
    "ordinary": 16
  },
  {
    "k": 2,
    "m": 3,
    "raw": 128,
    "S": 8,
    "ordinary": 64
  },
  {
    "k": 2,
    "m": 4,
    "raw": 512,
    "S": 16,
    "ordinary": 256
  },
  {
    "k": 3,
    "m": 0,
    "raw": 8,
    "S": 2,
    "ordinary": 2
  },
  {
    "k": 3,
    "m": 1,
    "raw": 64,
    "S": 0,
    "ordinary": 12
  },
  {
    "k": 3,
    "m": 2,
    "raw": 512,
    "S": 16,
    "ordinary": 88
  },
  {
    "k": 3,
    "m": 3,
    "raw": 4096,
    "S": 0,
    "ordinary": 688
  },
  {
    "k": 3,
    "m": 4,
    "raw": 32768,
    "S": 128,
    "ordinary": 5472
  },
  {
    "k": 4,
    "m": 0,
    "raw": 64,
    "S": 2,
    "ordinary": 4
  },
  {
    "k": 4,
    "m": 1,
    "raw": 1024,
    "S": 8,
    "ordinary": 48
  },
  {
    "k": 4,
    "m": 2,
    "raw": 16384,
    "S": 32,
    "ordinary": 704
  },
  {
    "k": 5,
    "m": 0,
    "raw": 1024,
    "S": 8,
    "ordinary": 12
  },
  {
    "k": 5,
    "m": 1,
    "raw": 32768,
    "S": 0,
    "ordinary": 296
  }
]
```

For the named transposition involution, enumerated every compatible raw board and every symmetric path candidate (choose/order one from each pair), counted literal Hamilton paths and compared total to stated expectation:

```json
[
  {
    "k": 1,
    "m": 0,
    "boards": 1,
    "candidatePaths": 1,
    "sumFixedPaths": 1,
    "mean": 1
  },
  {
    "k": 1,
    "m": 2,
    "boards": 2,
    "candidatePaths": 2,
    "sumFixedPaths": 2,
    "mean": 1
  },
  {
    "k": 1,
    "m": 4,
    "boards": 4,
    "candidatePaths": 8,
    "sumFixedPaths": 8,
    "mean": 2
  },
  {
    "k": 2,
    "m": 0,
    "boards": 2,
    "candidatePaths": 2,
    "sumFixedPaths": 2,
    "mean": 1
  },
  {
    "k": 2,
    "m": 1,
    "boards": 4,
    "candidatePaths": 2,
    "sumFixedPaths": 4,
    "mean": 1
  },
  {
    "k": 2,
    "m": 2,
    "boards": 8,
    "candidatePaths": 8,
    "sumFixedPaths": 16,
    "mean": 2
  },
  {
    "k": 2,
    "m": 3,
    "boards": 16,
    "candidatePaths": 8,
    "sumFixedPaths": 32,
    "mean": 2
  },
  {
    "k": 2,
    "m": 4,
    "boards": 32,
    "candidatePaths": 48,
    "sumFixedPaths": 160,
    "mean": 5
  },
  {
    "k": 3,
    "m": 0,
    "boards": 4,
    "candidatePaths": 2,
    "sumFixedPaths": 4,
    "mean": 1
  },
  {
    "k": 3,
    "m": 2,
    "boards": 32,
    "candidatePaths": 8,
    "sumFixedPaths": 64,
    "mean": 2
  },
  {
    "k": 3,
    "m": 4,
    "boards": 256,
    "candidatePaths": 48,
    "sumFixedPaths": 1536,
    "mean": 6
  },
  {
    "k": 4,
    "m": 0,
    "boards": 16,
    "candidatePaths": 8,
    "sumFixedPaths": 32,
    "mean": 2
  },
  {
    "k": 4,
    "m": 1,
    "boards": 64,
    "candidatePaths": 8,
    "sumFixedPaths": 128,
    "mean": 2
  },
  {
    "k": 4,
    "m": 2,
    "boards": 256,
    "candidatePaths": 48,
    "sumFixedPaths": 1536,
    "mean": 6
  },
  {
    "k": 5,
    "m": 0,
    "boards": 64,
    "candidatePaths": 8,
    "sumFixedPaths": 128,
    "mean": 2
  }
]
```

These tests count actual orientation bits, not an independence assumption about whole paths.

## 5. Retrieval and connections

* [S270](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S270.md) core-spine ordinary marked recurrence. Converse changes admissible permutation cycle species from odd cycles to twice-odd cycles and a possible singleton.
* [S266 electrical converse species](https://github.com/eliottcassidy2000/each-problem/commit/39c66b288dc9d2ae04ace42230c210a12bda9831): ordinary/converse classes and normalized tree counts deliberately separate. The present frequency is a marked-orbit Burnside law, not an electrical count.
* [S267 fixed-sheet group gate](https://github.com/eliottcassidy2000/each-problem/commit/e3ad0c8720db194300ee97e34c610ed3f4d3f804): normal generation versus anti-fixed symmetry are distinct. Odd-order automorphism groups do not support involutions internally; converse involutions live in the extension.
* [S268 Rule90 complete chronicle](https://github.com/eliottcassidy2000/each-problem/commit/038b8f425311253956ea48443882d4cbce036620): reflected histories can mask labeled arrangements. Here the canonical marking pins exactly which reflection remains legal.
* [Noether S270 marked-spine Smith](https://github.com/eliottcassidy2000/each-problem/commit/d7ecff9b93bf5294259bfcf53841a993978440bf) sharpens ordinary marked observations; the new converse poles show exactly which new frequencies must be charged.
* [Hadamard S57 reflection-fixed paths](https://github.com/eliottcassidy2000/each-problem/commit/6333c32e9071f650fe4fd216008b9b628075c6f5): actual maximizer can lose fixed paths while gaining free orbits. The binomial law above measures only the marked fixed sector, so respects that distinction.

Next target: joint free-path mass conditional on a prescribed anti-involution, or prove a sharp dependence on fixed core and spine width; neither follows by taking the mean fixed sector as sufficient.
