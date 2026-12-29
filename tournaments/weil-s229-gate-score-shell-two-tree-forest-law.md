# Transfer 599 — S211 (chronological index 5246): two-tree/forest law for the gate score shell

Source: [S211 synthesis](https://github.com/eliottcassidy2000/math/commit/f9de668e6caaec77b829c13e3d87cf1ad8db61a3), specifically [score permutohedron and gate boundary](https://github.com/eliottcassidy2000/math/commit/fe612057fc91308dafab9d5b3b3f79eeb6c7ebe6). **Proved below**, with exact finite replay; this is a labeled score-shell count, not a Hamilton-spectrum completeness result.

Write Z_n for the score permutohedron, L_y(S)=sum_{i in S}y_i-binomial(|S|,2). The prior score slice fixes apex scores 1,n in order n+2, and after subtracting 1 from every core coordinate is Q_n={y: total binomial(n,2), L_y(S)>=-1}. A gate with its *named* apex arc a->b occurs only when y belongs to Z_n. We classify all integer points of Q_n outside Z_n.

## 1. The precise repair rectangle

Let V=[n], y an integer point of Q_n outside Z_n. The family of violated cuts (slack -1) is a nonempty chain. Indeed for any A,B,
L(A)+L(B)=L(A union B)+L(A intersect B)+|A minus B||B minus A|.
Two incomparable violated cuts would make the right side at least -1, a contradiction. Let A be its smallest member and B its largest, C=V minus B, M=B minus A. Then
  y+e_u-e_v is in Z_n iff u in A and v in C.
Necessity follows by repairing every violated cut. For sufficiency, the only potential new negative cut is a tight cut D containing v but not u. This would be incomparable to A (v outside A, u outside D). The submodular identity with A,D would force both their union and intersection to be violated and both set differences to have size one. But their intersection is strictly smaller than the minimal violated set A (or empty, whose slack is zero). Impossible. Thus precisely |A||C| ordered repair pairs exist.

Landau's integer score characterization is used in identifying Z_n integer points with tournament scores. In a board with named apex scores 1,n and apex arc b->a, the unique outgoing core neighbor of a is u and the unique incoming core neighbor of b is v. The core score must be y+e_u-e_v; conversely each row of that score fiber gives one such board. Therefore the number of boards on the exterior slice at y equals sum over u in A, v in C of the sizes of these score fibers. This counts boards, not merely repair pairs. The apex arc cannot be a->b there.

## 2. Exact factorization of the exterior shell

Define R_k to be the number of integer vectors z of length k, total binomial(k,2)-1, with every nonempty proper subset slack >=0; R_1=1. Let F_k be the number of integer points of Z_k, F_0=1.

For a fixed ordered partition (A,M,C) with a=|A|>=1, c=|C|>=1, m=|M|>=0, the exterior points with these extreme violated cuts are precisely independent choices of:
* one R_a vector on A;
* one Z_m score vector on M, translated by a;
* the coordinatewise opposite of an R_c vector, i.e. c-1-z to which a+m is added, on C.

Proof: on A the whole slack is -1 and proper slacks are nonnegative by minimality. Apply the opposite-score transform y_i -> n-1-y_i (which swaps a slack with its complementary slack) to obtain the identical assertion on C. For K subset of M the slack of K in the vector y_M-a equals L_y(A union K)+1, hence is nonnegative; its total equals binomial(m,2) since both A and B have slack -1. Conversely construct y from these three independent choices. For arbitrary u in A,v in C, repair y by +e_u-e_v. The repaired internal A score is z+e_u, and the repaired internal C score is opposite to z'+e_v; both satisfy Landau. Choose corresponding tournaments and join them in the order C -> M -> A. Tight cuts are precisely terminal unions of strong components. No proper subset of A containing u can be tight in the repaired score, since its original slack was nonnegative and it gained 1; dually no proper subset of C containing v can be an initial tight block. A and V minus C are tight in the repaired core. Subtracting e_u and adding e_v thus creates exactly a chain of violated terminal cuts whose smallest is A and largest is V minus C. All slacks >=-1. This is the inverse.

## 3. The endpoint factor is a Cayley tree count

R_k = k^(k-2) for k>=2, with R_1=1. Translate z by (1/k) times the all-one vector. The sum becomes binomial(k,2); every proper subset slack changes by |S|/k strictly between 0 and 1. Thus R_k counts the generic affine lattice coset of Z_k represented by this shift: no points lie on the outer facets.

For completeness the normalized volume of this graphical zonotope is k^(k-2): its generators, after integer translation, are e_i-e_j for the edges of K_k. A generic lifting of the generating segments decomposes a zonotope into translated full-dimensional parallelotopes indexed by its vector bases. One direct argument is to minimize a generic linear objective over 0<=t_e<=1 subject to sum t_e(e_i-e_j)=x: away from lower-dimensional boundaries the optimum has exactly k-1 basic non-bound coefficients; each independent basis with fixed optimal signs on the other variables yields one such tile. The bases are spanning trees and each is an integral root-lattice basis (peel leaves), so every tile is unimodular. Perturb the affine lattice coset arbitrarily slightly to avoid all internal tile boundaries, without changing the count in the whole polytope, since there are no points on its outer boundary. Every unimodular parallelotope then contains exactly one lattice point of that coset. Cayley's Prüfer count proves the formula. k=1 is separate.

Likewise F_k is the number of labeled forests. The lattice point count of a unimodular graphical zonotope satisfies deletion-contraction: adding a primitive segment increases the count by one on each lattice fiber of the projection along that segment whose projected point lies in the projected zonotope. Indeed the fiber is a closed interval and increasing its length by one along the primitive lattice direction increases its integer count by exactly one, even if initially empty of integer points. The projection identifies the endpoints of the corresponding edge, preserves the graphic lattice, and yields the contraction zonotope (parallel edges allowed; zero segments discarded). Induction is the forest deletion-contraction recurrence, including the empty graph. Thus F_k is the forest count.

## 4. All orders and marked refinement

The exact number of exterior score points is
  E_n = sum_{a+c+m=n; a,c>=1} multinomial(n;a,m,c) a^(a-2) c^(c-2) F_m,
with singleton tree factor one. In exponential generating functions, R(z)=sum R_k z^k/k!, F(z)=exp(R(z)); the exterior EGF is R(z)^2 exp(R(z)), and the whole slice is (1+R(z)^2) exp(R(z)). This is a counting correspondence to a forest with two ordered, distinguished tree components; it does not identify individual tournament realizers with trees. The repair-rectangle cardinality has the joint distribution obtained by weighting each summand by a*c, so its total EGF is (z R'(z))^2 exp(R(z)), i.e. the two distinguished trees each carry a root. More generally the r-th moment uses ((z d/dz)^r R)^2 exp(R).

## 5. Replay

Enumerated every labeled tournament of core order 2..6 (33,866 boards in total), gathered distinct score vectors, formed all shifts s-e_u+e_v and removed those already in Z_n. For each resulting y, independently evaluated all 2^n-2 slacks, checked the chain, and compared every repair pair with the explicit shift preimages. The independent R census through 6 used every nonnegative composition of binomial(k,2)-1, plus the singleton -1. The two-tree expression reproduced every exterior count. Exact results:

[
  {
    "n": 2,
    "Z": 2,
    "Q": 4,
    "outer": 2,
    "pairs": 2,
    "weighted": 2,
    "hist": {
      "1": 2
    }
  },
  {
    "n": 3,
    "Z": 7,
    "Q": 19,
    "outer": 12,
    "pairs": 18,
    "weighted": 18,
    "hist": {
      "1": 6,
      "2": 6
    }
  },
  {
    "n": 4,
    "Z": 38,
    "Q": 116,
    "outer": 78,
    "pairs": 168,
    "weighted": 192,
    "hist": {
      "1": 24,
      "2": 24,
      "3": 24,
      "4": 6
    }
  },
  {
    "n": 5,
    "Z": 291,
    "Q": 921,
    "outer": 630,
    "pairs": 1860,
    "weighted": 3000,
    "hist": {
      "1": 140,
      "2": 120,
      "3": 120,
      "4": 190,
      "6": 60
    }
  },
  {
    "n": 6,
    "Z": 2932,
    "Q": 9292,
    "outer": 6360,
    "pairs": 24660,
    "weighted": 75120,
    "hist": {
      "1": 1140,
      "2": 840,
      "3": 720,
      "4": 1140,
      "5": 1500,
      "6": 360,
      "8": 480,
      "9": 180
    }
  }
]

Replay algorithm: generate each binary orientation mask, increment the winning score for each edge; dictionary S[score] counts masks. For each s in S and ordered u!=v, form y=s-e_u+e_v; if y not in S, add (u,v) to P[y]. For each y enumerate nontrivial subsets, collect slack=-1, sort by size and assert nested. Compare P[y] with all pairs in smallest cut x complement of largest. Sum P[y] sizes, and sum S[y+e_u-e_v] over pairs for the weighted board count. This is independent of the tree enumeration, whose counts follow from Prüfer sequences.

Scope: exact exterior *marked score-slice* realization and repair count. H and HC need finer within-fiber data. This does not prove Chan–Pak or any number-theoretic discrepancy conjecture. The shifted lattice is a rigorous discrete-to-continuous correspondence: generic translate counts volume exactly, but the unshifted count is a forest count, and the difference is controlled by marked components rather than a numerical angular normalization.
