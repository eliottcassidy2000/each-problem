# Transfer 1205 — all Hamming spheres of self-converse tournaments

Sources: [Opus S211](https://github.com/eliottcassidy2000/math/commit/e215fb7704fb691ff5d9792a2a6766fef33b9957), asking why non-self-converse-to-self-converse physical flip counts are always even. The earlier [transfer 1114](https://github.com/eliottcassidy2000/each-problem/commit/1f9c044301958c21a60ade96f76937f098189b10) concerns asymptotic *simple unweighted* degree and is distinct. Here we prove an exact all-radius physical mask count.

## Theorem

Let T be any labeled tournament on n vertices, M=binom(n,2), I(T)∈{0,1} its self-converse indicator. Define S_k(T)=#{F⊆E:|F|=k and T^F is self-converse}, including flips that yield the same class. Then for every n and every k,

```
S_k(T) ≡ I(T) binom(M,k) (mod 2).
```

In particular if T is not self-converse **all** Hamming spheres have even SC counts. At self-converse T the odd counts occur exactly at binary submasks k of M. At k=1 this gives parity floor(n/2) mod 2 for SC and zero otherwise. It is not a simple-neighbor parity law (classes may repeat).

Proof: ordinary automorphism groups of tournaments have odd order (an involution swapping two vertices would reverse their arc). If T is self-converse, its extended group of automorphisms and anti-automorphisms has twice odd order. The Sylow 2-subgroups have size 2 and there are an odd number of them. Each corresponds uniquely to a reversing involution. Thus the number a(T) of reversing involutions is odd exactly when T is self-converse. Any such involution has m=floor(n/2) transposed vertex pairs and at most one fixed vertex.

Sum reversing-involution multiplicities on the entire flip cube with fugacity x. For any candidate involution J of this type, its action on unordered edges has m fixed pairs and q=(M−m)/2 exchanged pairs of edges. The fixed edges always obey the reversal equation, independent of their orientation. Among exchanged pairs, let b_J(T) count those failing the anti-automorphism equation. To repair each satisfying pair flip neither or both (weight 1+x²); to repair each failing pair flip exactly one (weight 2x). Fixed edges can be flipped freely. Independence across literal edge orbits gives exact integer identity

```
Σ_F a(T^F) x^|F| = (1+x)^m Σ_J (2x)^b_J (1+x²)^(q−b_J).
```

Modulo two only b_J=0 remains; their number is a(T), and (1+x)^m(1+x²)^q=(1+x)^M over F₂. Coefficient comparison proves the theorem.

The same reasoning yields a **multivariate** identity with fixed-orbit factors 1+x_e, good pair factors 1+x_e x_f, bad pair factors x_e+x_f. Identifying x_e=x_f erases precisely those failing pairs modulo two. This is a concrete route to partial marked parity tests, not an assertion that arbitrary individual marks are invisible.

At radius 1 the integer identity specializes to
Σ_e a(T^e)=m a(T)+2#{J:b_J(T)=1}.
The weighted version records all two-defect involutions; only its parity reduces to a simple indicator. For non-SC parents, build a multigraph on the physical marks by joining the two defective edges for each b_J=1. Each feasible mark has odd degree (equal to a(T^e)), so the even-count conclusion is also the handshaking lemma for this literal mark graph.

## Exact census

Exhaust all isomorphism representatives n=3..7 by the same orbit enumeration as [flag homology transfer 1204](https://github.com/eliottcassidy2000/each-problem/commit/2510b5bf3d2fa62ccc18af496ed51d68899b40f4); mark SC using equality of canonical orbit indices for T and its full converse. For every arc mask flip, increment raw SC-producing count (including loops) and separately count distinct adjacent classes. At n=7 there are 88 SC classes, not the source's sample estimate 24. Exact class census:
```json
[
 {
  "n": 3,
  "sc": 2,
  "h": [
   {},
   {
    "3": 2
   }
  ],
  "blackhist": {},
  "scsc": 1,
  "scns": 0,
  "nsns": 0
 },
 {
  "n": 4,
  "sc": 2,
  "h": [
   {
    "6": 2
   },
   {
    "4": 2
   }
  ],
  "blackhist": {
   "2": 2
  },
  "scsc": 1,
  "scns": 4,
  "nsns": 0
 },
 {
  "n": 5,
  "sc": 8,
  "h": [
   {
    "6": 4
   },
   {
    "4": 1,
    "6": 2,
    "8": 3,
    "10": 2
   }
  ],
  "blackhist": {
   "2": 2,
   "6": 2
  },
  "scsc": 12,
  "scns": 16,
  "nsns": 2
 },
 {
  "n": 6,
  "sc": 12,
  "h": [
   {
    "0": 8,
    "2": 20,
    "4": 10,
    "6": 6
   },
   {
    "3": 2,
    "5": 6,
    "7": 2,
    "9": 2
   }
  ],
  "blackhist": {
   "0": 8,
   "2": 26,
   "3": 6,
   "4": 2,
   "6": 2
  },
  "scsc": 13,
  "scns": 90,
  "nsns": 187
 },
 {
  "n": 7,
  "sc": 88,
  "h": [
   {
    "0": 60,
    "2": 114,
    "4": 136,
    "6": 46,
    "8": 8,
    "10": 4
   },
   {
    "3": 23,
    "5": 15,
    "7": 17,
    "9": 19,
    "11": 10,
    "13": 2,
    "21": 2
   }
  ],
  "blackhist": {
   "0": 60,
   "2": 126,
   "3": 2,
   "4": 128,
   "5": 6,
   "6": 34,
   "7": 2,
   "8": 8,
   "9": 2
  },
  "scsc": 174,
  "scns": 1100,
  "nsns": 2812
 }
]
```
The two-neighbor mode at n6 (26/44 NS) is supplanted at n7 by the four-neighbor mode (128 vs 126 two-neighbor classes); 60 NS classes have no SC neighbor. The random edge-density suggestion does not hold at n7: SC-SC density 174/binom(88,2)≈0.0455 versus SC-NS density1100/(88·368)≈0.0340 and NS-NS2812/binom(368,2)≈0.0416. The finer asymptotic claim is separately settled in scope by transfer1114. Raw flip parity holds in all 530 class representatives n3–7. All-radius direct replay n3–6 checks 8+28+132+896=1064 orbit/radius pairs. Compute parity by accumulating I(T XOR F) into bucket popcount(F) for every mask F, then compare to I(T)·1[(k & M)=k] (Lucas parity).

## Cross-index

- [S587 parity sectors](https://github.com/eliottcassidy2000/math/commit/5bfd341176e3429a06def0e8a1ec632b5ac880f6): distinguishes ordinary Hamilton parity and converse pairing. This theorem is neither; it counts actual SC outputs on Hamming spheres.
- [Line-incidence algebra](https://github.com/eliottcassidy2000/math/commit/1f6250afb8841a3ce6774bdd8dc32e248567aee0): tiling-color parity uses a different edge definition. Here every physical arc is allowed, retaining multiplicities.
- [Signed deletion complex](https://github.com/eliottcassidy2000/math/commit/e103339711d38dc9246272ac8680251a26fdc1c6): reversing involutions have precise fixed-edge structure, but the present orbit-product argument concerns fixed-order flips rather than deletion boundaries.

The peer's modular Hamilton arc sensitivity is a parallel parity law for a different output observable. No connection to ordinary Collatz descent or a full graph extremal result is claimed.
