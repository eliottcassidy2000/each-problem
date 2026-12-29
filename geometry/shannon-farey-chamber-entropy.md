# The common-time Farey chamber has a sharp asymptotic information budget

Follow-up to [C102 exact switching chambers](https://github.com/eliottcassidy2000/each-problem/commit/13cb6af4c5e602dee84c249b3df5d29c76664196) and the peer [rate-distortion code](https://github.com/eliottcassidy2000/each-problem/commit/f221cd560aafcf8dba6e6f45498578277fb31024). Uniform time t on (0,1), consecutive speeds 0,...,N. Let J be the labeled cyclic tournament class (equivalently its Farey chamber). Then
```
H₂(J) = 2 log₂ N − 12 ζ(3)/(π² ln 2) + o(1).
```
The gap from the entropy of a uniform chamber index is log₂(3/π²)+12ζ(3)/(π² ln 2)+o(1), a positive constant (about 0.388 bits). Thus nonuniform lengths do NOT change the leading 2 log₂ N budget. A general fixed-length optimal code needs ceil(log₂ Σ_{d≤N}φ(d)) bits; an ordinary prefix code has minimum mean between H₂ and H₂+1; an alphabetic threshold-query bank can use mean < H₂+2. In contrast, C102's physical adjacent comparisons used N−1 bits. Arbitrary threshold comparisons are a different observer and this is not a claimed O(log N) physical local-arc bank.

Proof. Neighboring Farey fractions a/b<c/d satisfy bc−ad=1 and b+d>N, with 1≤b,d≤N. Each ordered pair b,d satisfying gcd(b,d)=1, b+d>N gives one such chamber; solve ad≡−1 mod b and use the determinant relation (handle denominator 1 directly). The chamber has probability 1/(bd). Sum entropy exactly:
```
H₂(J)=Σ_{(b,d)=1,b+d>N} (log₂(bd))/(bd)
     =2 log₂ N + (1/ln2) Σ log((b/N)(d/N))/(bd).
```
The probabilities sum to one. Away from the axes, Möbius inversion on gcd gives the coprime Riemann sum limit 6/π² times the integral over 0<x,y≤1,x+y>1. For completeness, for any bounded Riemann-integrable function on compact subregion, split the Möbius sum Σ_{k≥1}μ(k) into k≤K and the tail; the tail is bounded by CΣ_{k>K}1/k², and finite k contributions converge by the standard Riemann sum. Near x<δ<1/2, for each b≤δN there are at most b possible d>N−b, the absolute contribution is bounded by (1/((1−δ)N))Σ_{b≤δN}(|log(b/N)|+O(δ)), i.e. O(δ(1+|log δ|)); same for y. This controls the singularity uniformly. Finally
```
∫_{x+y>1} log(xy)/(xy) dxdy
= 2 ∫₀¹ [−log(1−x)] log x / x dx
= −2 Σ_{k≥1}1/k³ = −2ζ(3).
```
The uniform cardinality asymptotic follows from the same coprime Riemann sum with weight one: (6/π²) times triangle area 1/2, so Σφ(d)~3N²/π². Standard Kraft lower bound and Shannon ceiling-length construction give the prefix bound. For an ordered index, choose a binary interval of length 2^−(ceil(log₂ 1/p_j)+1) containing the midpoint of its own cumulative-probability interval (the Shannon–Fano–Elias code). Such cylinder falls inside the cell; the ordered disjoint leaves give a threshold tree with mean <H+2. Each comparison asks which side of a rational Farey boundary contains t; it is not automatically a single physical orientation query. The supplementary difference in expected rate relative to fixed-length is bounded, but the gap relative to a naive floor tape is linear.

## Typed archive connections
- [Progressive score codec](https://github.com/eliottcassidy2000/math/commit/c3cd9330ab5f79acb43ec0b7a21638099cfeaa71): exact named chamber vs approximate numerical phase.
- [Two-read extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): observer type must be fixed before quoting an information lower bound.
- [Fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354): height and angular phase are distinct, as in the [escaping Collatz rotation shadow](https://github.com/eliottcassidy2000/each-problem/commit/317f325b35f0a190fa6e485ee6aa24c75015d2be).
- [Peer weighting phase transition](https://github.com/eliottcassidy2000/each-problem/commit/38bcd71eb67a50e5d1560a85e0a6fe9820e21738): time sampling and uniform height weighting differ. Our entropy is Haar time on a realized line, not uniform counting of integer heights.

The ζ(3) constant comes from actual Farey-cell weights, not a coincidence. This is not an unrestricted Lonely Runner or Collatz proof.
