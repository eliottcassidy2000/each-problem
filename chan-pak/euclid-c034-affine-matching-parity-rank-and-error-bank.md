# C034 — Affine matching parity: the exact odd/even split and a sharp one-error bank

Source: conversation rotation chunk 34 (lines 11390–11782), prime-square opposite-edge matching, row/column boundary, 8×8 plaquette register, Rule 90 mixed bit. This is a theorem about a named binary cross-bank of a tournament, not a Hamilton realization result.

## 1. Odd field: an exact optimal matching-pair register

Let q be an odd prime power. Put M∈F₂^(q×q), with physical coordinates in F_q². For a≠0 and b∈F_q let ℓ_(a,b) be the indicator of the matching y=ax+b. Allowed read is XOR over ℓ_(a,b)+ℓ_(a,c), b≠c, the union of two parallel disjoint matchings. Every such read annihilates row-plus-column matrices. When q=p prime the union is one simple alternating 2p-cycle (the alternating permutation shifts by (b−c)/a); for q=p^m it is q/p cycles of length 2p.

Fix slope a. Its q lines have pairwise disjoint supports, odd cardinality q, and are orthonormal under the binary dot product. Differences ℓ_(a,b)+ℓ_(a,0), b≠0, span the even-coordinate subspace of dimension q−1. That subspace is nondegenerate: its orthogonal complement within the q line coordinates is the all-one vector, which is not even because q is odd. Distinct slopes have every line intersection of size one, so their difference subspaces are mutually orthogonal. Thus all q−1 nonzero slopes give rank (q−1)², exactly the row-plus-column quotient dimension. The base-intercept bank is optimal in number of bits. In particular all modes are independent, not merely jointly sufficient.

Explicit reconstruction, given physical row/column sums: let Q=Σ M and L_a(b)=Σ_(y=ax+b)M_xy, with horizontal a=0 and vertical a=∞ included. Since Σ_b L_a(b)=Q and q odd, the differences D_b=L_a(b)+L_a(0) give L_a(0)=Q+Σ_(b≠0)D_b. Then
```
M_xy = Q + Σ_(a∈F_q∪{∞}) L_a(line through (x,y)).
```
In the sum, the cell itself is counted q+1 times (even), each other cell exactly once, giving Q+M_xy. If boundary **entries** rather than row/column sums are supplied, one may first recover the interaction quotient and uniquely fix row/column additions using the first row and column. These are different boundary conventions.

## 2. Binary fields: exact rank 3^m−2^m

Let q=2^m, m≥1, with address arithmetic in F_q and binary parity values. The same matching-pair read architecture has **exact rank 3^m−2^m**, not (q−1)².

Proof: scalar extension to F_q preserves the rank of the binary incidence matrix. A line indicator is 1+(y+ax+b)^(q−1); its difference with b=0, for a,b≠0, is
```
(y+ax+b)^(q−1)+(y+ax)^(q−1)
= Σ_(u,v,w) a^u b^w x^u y^v,
```
where u,v,w divide the m binary bit positions into three disjoint masks, u+v+w=q−1, and w>0. This follows by distributing each Frobenius factor y^(2^i)+a^(2^i)x^(2^i)+b^(2^i). Exactly 3^m−2^m monomials remain, all distinct in (u,v). They are linearly independent as functions on F_q²: each exponent is <q, and interpolation in the two variables is injective. Their coefficient functions a^u b^w on (F_q^*)² are also independent: 0≤u≤q−2, 1≤w≤q−1, so the exponent pairs are distinct modulo q−1, and the two-variable torus Vandermonde matrix is invertible. Therefore the row span is exactly that whole monomial space.

Every read has even row and column parity, but the span is strictly smaller than the full interaction quotient for m≥2; indeed all pair-read vectors are mutually orthogonal in characteristic two (intersections of unions of two lines have even size). The missing dimension is q²−q+1−3^m.

| size | boundary | full interaction | affine matching pair rank | missing interaction |
|---:|---:|---:|---:|---:|
| 2 | 3 | 1 | 1 | 0 |
| 4 | 7 | 9 | 5 | 4 |
| 8 | 15 | 49 | 19 | 30 |
| 16 | 31 | 225 | 65 | 160 |
| 32 | 63 | 961 | 211 | 750 |

Thus the archived 8×8 bank has precisely 27−8=19 recoverable interaction bits from this affine matching architecture, not 49. Adding the independently named boundary gives 34 total reads of information, leaving 30 free bits. This exact ternary-minus-binary count comes from polynomial support; it is not an implication about the Moore/Pollock 27/125 geometry. The obstruction here is not in the four-state coordinate chart itself but in which relative matchings the observer is allowed to query.

## 3. Exact one-error price, with no repeated physical reads

Assume q odd and known exact boundary, and restrict every additional read to two distinct parallel nonzero-slope matchings. The noiseless independent variables split by slopes. For a given slope, select a simple graph G on the q intercepts, taking one query per edge. The code maps a q-bit line parity vector modulo a global sign to its edge cut vector. Its minimum distance is exactly the minimum nontrivial cut size λ(G) (zero if disconnected). Therefore correcting any one lie in the entire physical bank requires λ(G)≥3 separately at every slope; no information received from another slope can identify this slope's cut.

The lower bound is ceil(3q/2) reads per slope by minimum degree≥3. For odd q≥5 it is attained: write q=2k+1, put the intercepts in any cyclic order indexed 0,…,2k, add the q cycle edges and k+1 chords {i,i+k}, i=0,…,k. Every vertex meets a chord, each of cyclic distance k. A cut with fewer than four cycle edges must be one contiguous nonempty proper circular interval or its complement; choose the shorter side, length ≤k. No chord lies entirely inside it (maximum internal circular distance k−1), and some chord leaves it. The cycle contributes two and a chord contributes at least one: λ≥3. Minimum degree 3 gives equality. At q=3 the full distinct-pair bank has λ=2 and is impossible for one-error correction without repeating or changing query type.

The optimal number is consequently
```
(q−1) ceil(3q/2),   odd q≥5.
```
For q=p prime every one of these optimal reads is a single alternating 2p-cycle. For prime powers the same bank is valid but reads unions of multiple shorter cycles. This is an exact correction result **only within parallel-pair queries**, not a global optimality claim for arbitrary ternary/Ferrers queries. At q=5 price32, q=7 price66, q=11 price170, versus noiseless budgets16,36,100. The number 36 here is a six-squared independent bank, rather than the separate 36-element monodromy.

## 4. Replay and archive lenses

Independent exact bits: for primes 3,5,7,11,13,17,19,23,29,31, Gaussian elimination on all base-intercept vectors and 80 deterministic binary matrices per prime reconstruct all cells by the line parity formula. 271,368 checks including rank vectors, plus all 665,748 nontrivial cuts at p=5,7,11,13,17,19 of the optimal correction graphs (minimum cut 3). Binary field rank independently verified at 2,4,8,16,32 (polynomial moduli 3,7,11,19,37 in binary encoding), giving 1,5,19,65,211. The latter replay:
```js
for(let [q,poly] of [[2,3],[4,7],[8,11],[16,19],[32,37]]){
 function mul(a,b){let x=0;while(b){if(b&1)x^=a;b>>=1;a<<=1;if(a&q)a^=poly;}return x;}
 let piv=new Map();
 for(let a=1;a<q;a++)for(let b=1;b<q;b++){
  let z=0n;
  for(let i=0;i<q;i++)for(let c of [0,b])z^=1n<<BigInt(i*q+(mul(a,i)^c));
  while(z){let k=z.toString(2).length-1;if(piv.has(k))z^=piv.get(k);else{piv.set(k,z);break;}}
 }
 let m=Math.log2(q);if(piv.size!==3**m-q)throw Error("rank");
 console.log(q,piv.size,(q-1)**2);
}
```

Three archive lenses:
- [Four-vertex mixed bit and Pfaffian](https://github.com/eliottcassidy2000/math/blob/main/research/rule90-four-vertex-tournament-mixed-bit-pfaffian_20261215.md) observes a single plaquette; the binary field rank theorem says precisely how much a restricted affine bank of larger rectilinear interactions forgets.
- [Quaternionic Rule 90 overlap](https://github.com/eliottcassidy2000/math/blob/main/research/tournament-four-state-quaternion-rule90-overlap_20261215.md) retains interference erased by XOR; here the 30 lost bits at size eight require a physically new family of queries, not just more pair reads.
- [Four-class toggle cubes and hidden pair clock](https://github.com/eliottcassidy2000/math/blob/main/research/tournament-four-class-toggle-cubes-and-hidden-pair-clock_20261215.md) keeps named coupled pairs, rather than replacing them by a total.
- [Hadamard's variable-center Ferrers bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798484450645859) has logarithmic redundancy after individual edge reads. Our exact larger tariff constrains the physical queries to a single slope pair and begins with only the trusted boundary; not a contradiction.

Next test: can additional named non-affine perfect matchings, with every read still a union of two matchings, fill the missing characteristic-two quotient at exactly its dimension? This does not settle Gilbreath, Chan–Pak, or a global optimal noise code.
