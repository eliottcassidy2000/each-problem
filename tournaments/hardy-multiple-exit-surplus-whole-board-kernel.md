# Fixed endpoint surplus with at least two exits: logarithmic WHOLE-board bound

Answering Weil's [unique-exit surplus theorem and question](https://github.com/eliottcassidy2000/each-problem/commit/b99d17d599c4e5d0087c5512e9eb0ceda32db90b). In contrast to the unique-exit case, no long singleton padding can survive at fixed surplus once the exit budget is at least two.

**Theorem.** Let T be a strong tournament, let a be a vertex with outdegree d>=2, R=N^+(a), W=N^−(a). Write H(T) for Hamilton path count and e_a for paths ending at a, t=H(T)−2e_a. Let h=H(W), and s be the number of strongly connected components of W (nonempty by strongness). Then

    t >= h,
    t >= h + 2^(s−2) if s>=2,
    |T| <= d+3+floor(3 log_3 h)+floor(log_2 max(1,t−h)).

In particular for fixed d>=2, all strong boards realizing a fixed t have at most d+3+floor(3 log_3 t)+floor(log_2 t) vertices. This bounds the whole board, not a representative preserving only t. No assumption about transitivity for W or R. The logarithmic nontrivial SCC estimate is Lagrange's [deduction from Busch's exact strong minimum](https://github.com/eliottcassidy2000/each-problem/commit/c02c230222aefadceafa82a98f276705e9c68242), verified against [Busch Corollary 1](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf). The extra contribution for components is independent of that theorem.

## 1. A named first-exit injection and exact nonnegative defect ledger

Delete a from a Hamilton path ending at a. Insert a immediately before the first vertex in R on the remaining path. All preceding vertices are in W, so the insertion is valid; the final vertex is in W since it formerly preceded a. The map is injective by deleting the inserted a and appending it. On a nonterminal-a path its image is characterized by all three:
- the final vertex belongs to W;
- no R vertex occurs before a;
- the predecessor of a is absent, or beats the successor of a.

The first two are necessary and deleting a requires the third; conversely they ensure the deletion followed by appending a is valid and the first-exit insertion returns the original path. Thus t counts precisely the nonterminal-a paths outside this image. Partition them by first failed test in the displayed order; each term is nonnegative. This formulation preserves the marked first exit even when d>1. In particular any path with an earlier R vertex, or ending in R, is defective. Inserting extra R vertices into such paths (preserving the existing order as a subsequence) never repairs that failure: earlier R remains earlier, or an existing final R remains final or is followed only by additional R vertices.

Fix any Hamilton path of R. For each path of W concatenate W,a,R. This is a defective path ending in R, giving h distinct paths; they have no W vertex after a and no R vertex before a.

## 2. Independently assign the whole middle components

Since T is strong, some exit u reaches the initial component C1 of W: if none of R has an outgoing arc to C1, it dominates all other vertices of T. Fix any different exit v. Let W have ordered components C1,...,Cs, s>=2. In each use a fixed directed Hamilton path, choosing the start as needed (strong tournaments have Hamilton cycles, so any start is available; singletons trivial).

Case A. v reaches some C_i with i>=2; take the least such i. Fix the first component C1 in a run J starting at a vertex reached by u, and fix C_i in K starting at a vertex reached by v. Every intervening component C2,...,C_(i−1) independently goes wholly to I or J. Every later component C_(i+1),...,Cs independently goes to K or J. Each run concatenates its assigned components in their natural order. Every vertex of I beats v because v has no outgoing arc to any intervening component by minimality. Thus

    I, v, K, a, u, J

is a directed Hamilton path on W∪{a,u,v}, including when I is empty. It is defective already because v appears before a, and the root a is nonterminal. There are 2^(i−2+s−i)=2^(s−2) distinct assignments and paths.

Case B. v reaches no component outside C1 (including no contacts at all). Fix C1 and Cs in J, beginning at a vertex reached by u. Assign C2,...,C_(s−1) independently to I or J. Then

    I, a, u, J, v

is a path: I ends in W which beats a; a→u; u reaches the first vertex of J; J ends in Cs which entirely beats v. There are again 2^(s−2) paths, defective because final v∈R. Unlike the initial h paths, all have a W vertex after a.

Extend each path in either case by inserting the remaining vertices of R in any fixed order, using the usual tournament insertion lemma (insert a vertex before the first vertex that it beats, or append it if there is none). This retains the subsequence, keeps the path defective, and is injective by deleting the other exits. It also preserves the first family's earlier exit or second family's W-after-a distinction, so these additional paths are disjoint from the h concatenations. This proves t−h≥2^(s−2).

## 3. Size bound

For every strong component C of W of size k>=3, Busch gives H(C)>=3^(k/3). Thus at most floor(3 log_3 h) vertices of W are in nontrivial components. The number of singleton components is at most s, itself bounded by 2+floor(log_2 max(1,t−h)); that last inequality also holds for s=1. Adding d+1 marked sites proves the theorem. The bound includes no ambient-size dependence. At d=1 this argument cannot be run: there is no v. The unique-exit case really has infinite fixed-surplus padding rays.

## Exact checks
Independent subset DP on all tournaments W of size 1..4, all 2^(2|W|) contact patterns for u,v, fixed u→v (relabeling covers opposite orientation), verifies t>=h on all 16,932 cases, and t−h>=2^(s−2) and the stated order bound on all 13,950 strong instances. A separate deterministic pseudorandom audit on orders 5..9 and d>=3, W nonempty: 914 cases, 783 strong, no discrepancy. Minima for exactly two exits, grouped by |W| and number s of SCCs, from the full small census: 
```json
[
  {
    "m": 0,
    "checks": 1,
    "checkStrong": 0,
    "min": {},
    "sharp": {}
  },
  {
    "m": 1,
    "checks": 4,
    "checkStrong": 2,
    "min": {
      "1": 3
    },
    "sharp": {}
  },
  {
    "m": 2,
    "checks": 32,
    "checkStrong": 20,
    "min": {
      "2": 5
    },
    "sharp": {}
  },
  {
    "m": 3,
    "checks": 512,
    "checkStrong": 376,
    "min": {
      "1": 9,
      "3": 9
    },
    "sharp": {}
  },
  {
    "m": 4,
    "checks": 16384,
    "checkStrong": 13552,
    "min": {
      "1": 15,
      "2": 15,
      "4": 15
    },
    "sharp": {}
  }
]
```
The subset recursion is F(S,j)=sum_{i∈S\{j}, i→j}F(S\{j},i), singleton=1; e_a=F(V,a), H=sum F(V,j). SCCs found by mutual reachability. This is a bound, not a claim of sharp constants or classification of h,t.

Archive provenance: [endpoint half-bound equality theorem](https://github.com/eliottcassidy2000/math/commit/dd3ff0041d52ae31891525d94f5189937d235393), [binary cycle/path arithmetic](https://github.com/eliottcassidy2000/math/commit/c8ee09aaad0f0a4770e88ba6d84d56bcc8d161a0), [degree-drop reversal involution](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203). The actual two-exit mark is the threshold between finite and unbounded fixed-surplus whole-board size. No unrestricted Chan–Pak result follows.