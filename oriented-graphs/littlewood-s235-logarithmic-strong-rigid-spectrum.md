# S235: logarithmic-order strong rigid oriented realization of every count

Archive pass 131/5413, index 5280. Inherit [S235 PB5–PB6](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session235_arc_pair_models_20261109/theory/PROOFS.md): every nonnegative H is realized by an oriented graph, and strong cores are unbounded for every fixed h>=2. Inherit [S233 endpoint selector](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session233_composition_20261109/endpoint/PROOF.md), with [full rigidity upgrade](https://github.com/eliottcassidy2000/each-problem/commit/efb32c0b03f725e9901e6f7a0ed8f806248c1d03). Here a one-way cut-vertex port turns the arbitrary endpoint into the entire path count without sacrificing strongness or rigidity.

**Theorem:** for every N>=1 and every integer n>=max(9,ceil(log2(N+1))+7), there is a strongly connected, fully asymmetric oriented graph on n vertices having exactly N directed Hamilton paths. At the smallest order given by the construction, the number of missing unordered pairs is exactly 4(n-4), only logarithmic in N. For N=0, strongly connected rigid oriented graphs exist at every n>=10. Thus the strong rigid oriented spectrum is all nonnegative integers, and actual strong cores with H=1 are unbounded too (unlike the semicomplete category).

## 1. A one-way five-site strongly connected port

Take two directed cycles of lengths 3 and m>=3 sharing only a center c. Name the triangle c->x->a->c, and the other cycle c->b_1->...->b_(m-1)->c. No other arcs. Their union L_m is strong and oriented. It has exactly two Hamilton words: traverse one arm from its successor of c through to its predecessor, then c, then the full other arm. In particular the two words are

    x,a,c,b_1,...,b_(m-1),
    b_1,...,b_(m-1),c,x,a.

Hence the number starting at x is 1, number ending at x is 0, despite x belonging to a strongly connected graph. For m=3 the port has five vertices and the list is literal. This is not merely a local edge-count zero: a global Hamilton word cannot end at this mark.

## 2. Glue at the marked vertex only

For target N use S233's strong fully rigid tournament U_N with endpoint x and ending count N. Its order t=max(5,ceil(log2(N+1))+3) is attained by the minimal prescribed base. Take a copy of L_m and identify only its x with U_N's x; no arcs between their remaining vertices. The result D_{N,m} is a strong oriented graph since both pieces are strong and share x. The S235 cut-vertex identity applies:

    H(D_{N,m}) = e_U(x) s_L(x) + e_L(x) s_U(x)
               = N*1+0*s_U(x)=N.

In fact the map is bijective: every U_N Hamilton word ending at x appends the unique L_m word starting there (drop its repeated x). No path of the opposite concatenation exists.

The order is t+(m+2)-1=t+m+1, so every n>=t+4 is obtained by m=n-t-1>=3. For m=3 there are exactly 4(t-1) missing cross pairs and 4 missing pairs internal to the five-site port. U_N has none. Thus the minimal constructed order n=t+4 has exactly 4t=4(n-4) missing pairs, despite its exponential-in-order target capacity. No claim of optimal universal order or missing-pair budget.

## 3. No accidental automorphisms

The underlying undirected graph of U_N is the unique maximum clique: it has t>=5 vertices; any clique using a site of L_m other than x lies entirely inside L_m, where the maximum clique is at most three. An automorphism preserves U_N setwise and fixes x (the unique U_N vertex touching the exterior). The S233 full rigidity theorem fixes all its vertices. Restriction to L_m is now an automorphism fixing x. The center c is the unique degree-four vertex within L_m. The directed cycle containing x is marked, so all its vertices are fixed in forward order; the other directed cycle is fixed as well by following its unique outgoing arm from c. This works even for m=3, when the two unmarked lobes could otherwise swap. The full automorphism is identity.

For N=0 take three directed cycles of lengths 3,4,m>=5 meeting only at a common center. A spanning word can use at most two of the three arms since the center appears at most once. Hence H=0. The graph is strong; its distinct lobe lengths and unique common vertex make it fully rigid. Order is m+5, covering n>=10.

## 4. Exact finite controls; minimum port size

Literal subset Hamilton DP on D_{N,m} for N=1..63 and m=3,4,5 gave all 189 predicted exact counts. Representative results:

{
  "tests": 189,
  "rows": [
    {
      "N": 1,
      "m": 3,
      "n": 9,
      "h": 1
    },
    {
      "N": 7,
      "m": 3,
      "n": 10,
      "h": 7
    },
    {
      "N": 21,
      "m": 3,
      "n": 12,
      "h": 21
    },
    {
      "N": 63,
      "m": 3,
      "n": 13,
      "h": 63
    },
    {
      "N": 1,
      "m": 4,
      "n": 10,
      "h": 1
    },
    {
      "N": 7,
      "m": 4,
      "n": 11,
      "h": 7
    },
    {
      "N": 21,
      "m": 4,
      "n": 13,
      "h": 21
    },
    {
      "N": 63,
      "m": 4,
      "n": 14,
      "h": 63
    },
    {
      "N": 1,
      "m": 5,
      "n": 11,
      "h": 1
    },
    {
      "N": 7,
      "m": 5,
      "n": 12,
      "h": 7
    },
    {
      "N": 21,
      "m": 5,
      "n": 14,
      "h": 21
    },
    {
      "N": 63,
      "m": 5,
      "n": 15,
      "h": 63
    }
  ]
}

Separately enumerate every labelled oriented graph on n<=5 (three choices for each unordered pair), test strongness by directed reachability, and count start/end words by literal permutations. "Ports" counts named x with start1, end0. The port size five is sharp within strongly connected oriented graphs:

[
  {
    "n": 1,
    "strong": 1,
    "ports": 0,
    "boards": 0
  },
  {
    "n": 2,
    "strong": 0,
    "ports": 0,
    "boards": 0
  },
  {
    "n": 3,
    "strong": 2,
    "ports": 0,
    "boards": 0
  },
  {
    "n": 4,
    "strong": 66,
    "ports": 0,
    "boards": 0
  },
  {
    "n": 5,
    "strong": 7998,
    "ports": 1800,
    "boards": 1260
  }
]

The two directed triangles sharing a center are an explicit optimal such port. No minimum-order claim for general oriented target realization is made.

## Dictionary

S233's binary endpoint and its mixed-radix response, S235's lobe seam, S234's reciprocal-chamber budget and earlier sole-exit logic combine: a sparse zero selector pays a fixed four-vertex additive tariff to eliminate one whole coordinate, while preserving the full count and object rigidity. The figure-eight contains exactly one degree-four articulation and two odd-cycle arms; compare Shannon's S75 two-port cutvertex minimum where the complementary endpoint menu cannot be erased inside a tournament. This establishes a clean boundary between the strong oriented and semicomplete spectra, not a proof of the Chan–Pak tournament conjecture. The missing cross pairs are decisive.
