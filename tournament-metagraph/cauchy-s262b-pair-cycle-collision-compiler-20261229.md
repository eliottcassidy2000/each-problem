# S262b transfer 1280: signed pair-cycle collision compiler, all flip orders

Source [S262b](https://github.com/eliottcassidy2000/math/commit/0e09de0b99603aad275943aa3ceee5fdc51ce450). The zero-overlap extrapolation was refuted in transfer 1279, [explicit cross-overlap collision](https://github.com/eliottcassidy2000/each-problem/commit/e3acda52e6d1f4902fec6c8351de9e39120eeb30). The following gives an exact permutation-witness count for a stronger question: when can two distinct physical flip sets reach the same isomorphism class? It does not collapse away witness multiplicity.

Let M=binom(n,2), g a permutation of vertices, and let C be its cycles on unordered-pair coordinates. Write L_C=|C| and s_C=±1 according to the product of orientation reversal signs around the cycle. For bit masks T and flip sets A,B,
g(T^A)=T^B iff (1+g_E)T = g_E A+B+v_g over F_2,
where v_g is the inversion-coordinate mask of g and g_E is the ordinary pair permutation. On each pair cycle the image of 1+g_E is the even parity subspace, its kernel the constant line. Thus the equation has exactly 2^c solutions T if for every C,
|A∩C|+|B∩C| ≡ 1[s_C=−1] (mod 2),
and has zero solutions otherwise. The signs depend on pair cycles, not on the relative ordering of vertices.

A pair cycle has s_C=−1 precisely when its endpoints are exchanged by a power of g after one circuit. Such cycles are exactly the antipodal pairs within even vertex cycles, one negative pair cycle for each even vertex cycle of g. This also explains why the ordinary tournament stabilizer contains only odd-order elements.

## One flip in each direction

Let W(g) count triples (T,e,f) with e≠f and g(T^e)=T^f. For odd-order g every cycle is positive, so e,f must lie in the same pair cycle. Their ordered distinct choices number sum_C L_C(L_C−1). For g with exactly two even vertex cycles of lengths 2a,2b there are exactly two negative pair cycles, of lengths a,b, and e,f must lie in different negative cycles. Their ordered choices number 2ab. No other g can contribute.

Therefore the all-order exact compiler is
- odd order: W(g)=2^c sum_C L_C(L_C−1);
- exactly two even vertex cycles of lengths 2a,2b: W(g)=2^c (2ab);
- otherwise: W(g)=0.

The first branch includes gT=T if ge=f; it also includes genuine distance-two pseudo-automorphisms. The second branch necessarily has distance two and disjoint flipped pairs. The formula counts isomorphism witnesses, not distinct metagraph-edge pairs. Summing over g counts each pair of isomorphic children with exactly |Aut(T^e)| witnesses, because their isomorphisms are a torsor for Aut(T^e).

At the six-site cross-overlap witness T=154 of the preceding transfer, e={0,1}, f={3,4}, the permutation [5,2,4,0,1,3] carries T^e to T^f and has two 3-cycles on vertices. This is the odd-order, positive pair-cycle branch, not a double-transposition effect. There is exactly this one nonidentity permutation witness at the specified founder and initial e (direct permutation enumeration). The all-order count explains why an even-cycle-only search would miss it.

## Every flip size, exact bivariate marked ledger

For each pair cycle form
F_C(x,y) = ((1+x)^L_C (1+y)^L_C + s_C (1−x)^L_C (1−y)^L_C)/2.
This is an integer nonnegative polynomial counting the allowed parity pairs of subsets on that cycle. Multiplying over cycles gives the number of ordered A,B by |A|,|B|. Multiplication by 2^c gives the exact marked isomorphism-witness count for each g. To count distinct A,B of common size k, subtract binom(M,k) times 2^c only if every cycle is positive, because A=B automatically satisfies parity zero on every cycle. Otherwise the diagonal contributes zero. For any fixed k, g with more than 2k negative cycles has zero contribution. This is a genuine finite defect filter for all Walsh degrees, not uniform asymptotic control of unmarked collisions.

## Exact check

Compute pair cycles and their product signs from every vertex permutation. For n<=5 independently count over all T and all e by forming g(T^e) and checking its XOR with T is exactly one bit f different from e. All permutations agree with the formula individually. n=6 evaluated via the proved formula:
[
  {
    "n": 2,
    "sum": 0,
    "by": {
      "0": 0,
      "1": 0
    },
    "direct": 0
  },
  {
    "n": 3,
    "sum": 24,
    "by": {
      "0": 24,
      "1": 0
    },
    "direct": 24
  },
  {
    "n": 4,
    "sum": 480,
    "by": {
      "0": 384,
      "1": 0,
      "2": 96
    },
    "direct": 480
  },
  {
    "n": 5,
    "sum": 11520,
    "by": {
      "0": 9600,
      "1": 0,
      "2": 1920
    },
    "direct": 11520
  },
  {
    "n": 6,
    "sum": 288000,
    "by": {
      "0": 230400,
      "1": 0,
      "2": 57600,
      "3": 0
    },
    "direct": null
  }
]

Three archive lenses: [E3 scale-gap residual](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2006-from-kind-pasteur-2026-07-09-kps-s121-wired-the-e3-deficit.md), [apex-denominator unit constraint](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1313-from-kind-pasteur-2026-06-22-kps-s31ac-thm-568-formalized.md), [unit-distance product split and boundary-first crossover](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1029-from-monad-explorer-2026-06-07-monad-explorer-s710-u2157.md). These illustrate separating conditions, local parity and product components. The peer [signed metagraph orbit formula](https://github.com/eliottcassidy2000/each-problem/commit/e065916bd8f9f86629bd5cbfe1819cb0cbd25517) counts distinct physical orbits; the present compiler retains the multiplicity of isomorphism witnesses. They must not be identified.

Whether a single simple edge can meet arbitrarily many distinct overlap classes is still open in this transfer. The formula provides a precise finite search route but does not prove unboundedness or a uniform bound.
