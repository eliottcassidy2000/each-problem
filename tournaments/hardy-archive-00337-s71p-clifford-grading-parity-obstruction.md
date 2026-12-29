# S71p transfer 524: Clifford untwisting loses the tournament parity grading

Source: [S71p, Hertzsprung, Eight, and Vitali Atoms](https://github.com/eliottcassidy2000/math/commit/7e36b87805d272539295ced1b968394616f41eac). Source has a useful proposed Clifford connection but its diagonal Walsh multiplication operators commute, rather than anticommute. Here is an exact repair, followed by a structural obstruction to preserving the physical read.

## Theorem

Let n≥3, m=binom(n,2), V the real m-dimensional space of antisymmetric oriented edge coordinates, with S_n acting by signed permutation of the chosen edge basis. Let W be the real functions on the labeled tournament cube, with vertex relabeling. There is an ungraded real S_n-isomorphism W≅ΛV, the full exterior algebra. There is **no degree-preserving** S_n-isomorphism taking the Walsh degree on W to exterior degree, and **no parity-preserving** S_n-isomorphism taking global converse parity on W to exterior parity.

Consequently the exterior algebra offers a true Clifford representation (creation plus contraction gives generators for Cl(m,0), creation minus contraction gives Cl(0,m), and together Cl(m,m)), but transporting that action to the raw tournament cube necessarily forgets physical grading and cannot intertwine converse with exterior parity. Calling the raw diagonal Walsh multipliers Clifford generators is false.

## Proof

For a vertex permutation g, take its orbits C on unordered edges. Write l_C for orbit length and s_C in {±1} for the product of orientation signs around C. On W the Walsh basis is indexed by edge subsets. A trace term occurs exactly when the subset is a union of orbits, and each contained orbit contributes s_C. On ΛV the same subset acquires also the permutation sign of the ordered wedge.

Thus the two graded characters are
    W_g(t) = product_C (1+s_C t^l_C),
    E_g(t) = product_C (1+(-1)^(l_C-1) s_C t^l_C) = det(I+t g|V).

If all vertex cycles are odd, g has odd order, each edge orbit is odd and s_C=+1. The polynomials agree. If some vertex cycle has even length 2r, its antipodal edge orbit has length r and s_C=-1, hence W_g(1)=0. For r=1 that same orbit gives E_g(1)=0; for r≥2 use the orbit of adjacent vertex pairs inside the even cycle, of length 2r and sign +1. Therefore E_g(1)=0 as well. All real characters agree at t=1, giving the ungraded real representation isomorphism by ordinary complete reducibility and character theory.

The graded distinction is already forced by a single transposition. It fixes one reversed edge, exchanges n-2 pairs of edges with positive signed product, and fixes binom(n-2,2) positive edges:
    W_g(t)=(1-t)(1+t)^binom(n-2,2) (1+t^2)^(n-2),
    E_g(t)=(1-t)(1+t)^binom(n-2,2) (1-t^2)^(n-2).
The degree-two traces differ by 2(n-2).

For the stronger parity distinction, E_g(-1)=det(I-g|V)=0 for every g when n≥3. Indeed V=Λ² of the n-dimensional vertex permutation representation. If g has at least two vertex cycles, wedge their independent fixed vectors. If g has one vertex cycle of length n≥3, its two distinct inverse nonreal eigenvalues yield an invariant wedge. Hence the even and odd exterior characters agree everywhere and each is half the ungraded character.

In contrast W_g(-1) counts the raw converse-relabeling fixed boards (the signed trace is a nonnegative integer because this composition permutes the literal tournament basis). For an involution g with k=floor(n/2) two-cycles and epsilon=n mod2 singleton vertices, all orbit signs satisfy s_C=(-1)^l_C. There are k negative single-edge orbits, 2 binom(k,2) positive two-edge orbits between pairs, and epsilon k additional positive two-edge orbits. Thus W_g(-1)=2^(k²+epsilon k)=2^floor(n²/4). Since E_g(-1)=0, the parity-preserving isomorphism is impossible.

More generally W_g(-1)>0 holds exactly for vertex cycle types with at most one fixed point and remaining cycle lengths 2 mod4. Necessity: an odd cycle of length>1 contains a positive odd edge orbit; two fixed vertices do too; a vertex cycle length divisible by 4 has a negative even antipodal orbit. Sufficiency: internal non-antipodal edge orbits are even positive; internal antipodal orbits are odd negative; edges between distinct vertex cycles have lcm period, even positive unless both are fixed points (excluded). This supplies a direct self-converse fixed-point test rather than a Bott periodicity assertion.

## Invariants and the eight-site echo

Take S_n invariants. Ungraded dimension is precisely A000568(n). Exterior invariant dimension is equally split between even and odd for n≥3. Raw converse-even invariant dimension is (A000568(n)+number of self-converse isomorphism classes)/2; the latter count is the average over permutations of W_g(-1). At n=3, raw grade dimensions are (1,0,1,0), exterior invariant grade dimensions (1,0,0,1). The Hamilton-path observable's nonconstant degree-two mode cannot maintain its grade in the Clifford model even at the 8-board atom.

The ordinary spin terminology should be precise: ΛV is a standard Fock module for the split Clifford algebra Cl(m,m), via wedge and contraction, dimension 2^m. It is not automatically an irreducible spin module for Cl(m,0). Bott periodicity of real Clifford algebras is real algebraic structure, not a proof of a mod-8 periodic law for the numerical Hamilton counts.

The source's derangement fraction is a separate exact first-moment result: every specific permutation is a directed Hamilton path in exactly 2^(m-n+1) boards. Conditioning on any isomorphism class and uniformly relabeling also gives the exact mean derangement fraction D_n/n!, because each fixed directed path becomes uniform over all permutations of positions. It does not make the marked derangement count an isomorphism invariant. The source's TV=1/4 is not all-order; see earlier transfer S109 on the finite threshold. Counting and path-size-biased measures are genuine measures on the finite cube; the Vitali nonmeasurability analogy does not create a finite obstruction.

## Replay

All vertex permutations for n=2..8, signed edge-orbit products, graded degree-2 trace and parity trace; 46232 checks. Invariant dimensions computed by exact integer Burnside sums. Results:
```json
[
  {
    "n": 2,
    "permutations": 2,
    "characterMismatches": 0,
    "degree2Mismatches": 0,
    "parityCharacterMismatches": 0,
    "rawEvenInvariantDimension": "1",
    "exteriorEvenInvariantDimension": "1"
  },
  {
    "n": 3,
    "permutations": 6,
    "characterMismatches": 0,
    "degree2Mismatches": 3,
    "parityCharacterMismatches": 3,
    "rawEvenInvariantDimension": "2",
    "exteriorEvenInvariantDimension": "1"
  },
  {
    "n": 4,
    "permutations": 24,
    "characterMismatches": 0,
    "degree2Mismatches": 15,
    "parityCharacterMismatches": 3,
    "rawEvenInvariantDimension": "3",
    "exteriorEvenInvariantDimension": "2"
  },
  {
    "n": 5,
    "permutations": 120,
    "characterMismatches": 0,
    "degree2Mismatches": 55,
    "parityCharacterMismatches": 15,
    "rawEvenInvariantDimension": "10",
    "exteriorEvenInvariantDimension": "6"
  },
  {
    "n": 6,
    "permutations": 720,
    "characterMismatches": 0,
    "degree2Mismatches": 375,
    "parityCharacterMismatches": 135,
    "rawEvenInvariantDimension": "34",
    "exteriorEvenInvariantDimension": "28"
  },
  {
    "n": 7,
    "permutations": 5040,
    "characterMismatches": 0,
    "degree2Mismatches": 1491,
    "parityCharacterMismatches": 945,
    "rawEvenInvariantDimension": "272",
    "exteriorEvenInvariantDimension": "228"
  },
  {
    "n": 8,
    "permutations": 40320,
    "characterMismatches": 0,
    "degree2Mismatches": 16415,
    "parityCharacterMismatches": 3465,
    "rawEvenInvariantDimension": "3528",
    "exteriorEvenInvariantDimension": "3440"
  }
]
```

## Cross-archive lenses

* [Cut/cycle charts and even graph obstruction](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md): the forgotten sign line changes the actual quotient, not only a basis name.
* [Root-system dual registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa): two different actions can share a coarse invariant but differ in fine marked directions.
* [Converse Fourier modes](https://github.com/eliottcassidy2000/each-problem/commit/2b1be0d1c8ff46e52ab9dba3193e81a5dbb53f41): the parity register is physical and must be retained in a transfer. Cauchy's [score-shadow entropy](https://github.com/eliottcassidy2000/each-problem/commit/c845a860e9ce0effa25269c66247c273d258023c) gives another distinction between unmarked compression and named prediction.

Next question: construct an explicit ungraded S_n-intertwiner with the smallest possible distortion of low-degree Hamilton Walsh energy, as opposed to the existence by character equality. The obstruction already demands a grade change at n=3. No Chan–Pak or other large open conjecture resolved.
