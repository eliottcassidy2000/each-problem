# Riemann-8K bridge extension: noncommuting ultrametric products that retain every ordered contact

Source: Wei, Zou, Kong and Huang, [Riemann-8K](https://arxiv.org/html/2612.32252v1), Sections 1–2 and Appendix A; [dataset card](https://huggingface.co/datasets/WaltonFuture/Riemann-8K-SFT) and [repository](https://github.com/waltonfuture/Riemann-8K). The paper introduces an alternative intermediate lemma for a real infinite-product theorem: summability for the inverses lets the forward and inverse limits multiply to one. It also uses the ultrametric unit-power bound as a continuation example. This note combines those mechanisms with a new ordered-product construction. The mathematics below is proved directly; it is not a Lean-checked submission or a new proof of RH, and no claim is made about independently checking all the source data or the underlying Lean dependencies.

## 1. The reciprocal bridge survives noncommutative ultrametric products

Let A be a complete unital nonarchimedean normed algebra with submultiplicative norm, norm of identity 1. Let a_i be invertible and a_i→1 in norm. Then for any enumeration of the factors, the finite ordered products converge to an invertible element. Unlike the commutative real-product setting, the limit can depend on the ordering.

Proof. Eventually ||a_i−1||<1, so ||a_i||=1 (the ultrametric triangle inequality applied in both directions). Neumann series gives ||a_i^(-1)||=1 and
```
||a_i^(-1)−1|| = ||a_i−1||.
```
Both inequalities follow from a_i^(-1)−1=a_i^(-1)(1−a_i) and its inverse identity. For a finite block of near-identity units, the norm of its product is 1 and
```
||product(block)−1|| ≤ max_i ||a_i−1||.
```
Induct using xy−1=(x−1)y+(y−1). Thus the forward products P_n are Cauchy; so are the reverse-ordered inverse products Q_n=a_n^(-1)...a_1^(-1), by the same block estimate and bounded norms of finite prefixes. Since P_n Q_n=Q_n P_n=1, continuity gives two-sided inverse limits. This explicitly retains the reverse inverse order, which cannot be lost in the noncommutative generalization. Any permutation still tends to identity because only finitely many factors exceed each tolerance.

For a finite list of near-identity units, let σ,τ be two permutations. Bubble-sort one order into the other, swapping each inverted pair exactly once. A single adjacent swap changes the product by a prefix times (a_i a_j−a_j a_i) times a suffix. All prefix/suffix norms are 1, hence
```
||P_σ−P_τ|| ≤ max_(pairs ordered differently) ||a_i a_j−a_j a_i||.
```
This bound has no factor for the number of swaps. It extends to infinite enumerations by comparing truncations on common finite label sets and using the tail estimate. Invariance under all finite orderings is equivalent to pairwise commutation (cancel the invertible prefix and suffix of an adjacent swap). In the infinite setting, order-independence for all enumerations likewise forces commutation: choose any pair first, swap it, keep the same invertible infinite tail. Nonvanishing and lossless ordering are independent properties.

## 2. An exact infinite product that reads all ordered pairs

Over Z_p use the 3×3 unitriangular matrix
```
H(a,b,c) = [1 a c; 0 1 b; 0 0 1].
H(a,b,c) H(a',b',c') = H(a+a', b+b', c+c'+ab').
```
The two linear coordinates are commutative observers. The central coordinate retains the named bilinear interaction. For a finite ordered sequence of H(a_i,b_i,0) its central entry is exactly Σ_(i before j) a_i b_j, not an approximation by a second-order expansion.

Define the base-4 digit interleaving map
```
m(i) = Σ_r bit_r(i) 4^r,       i≥0.
u_i = 1+m(i), v_i=1+2m(i).
h_i=H(p^u_i,p^v_i,0).
```
Both exponent sequences tend to infinity, so every enumeration of h_i converges to an invertible product by the preceding bridge. Its two linear entries are fixed across enumerations. Its central entry is
```
C_σ = Σ_(i before j) p^(2+m(i)+2m(j)).
```
No two ordered pairs have the same exponent: the binary digits of m(i) occupy even positions and those of 2m(j) occupy odd positions. For every exponent cutoff only finitely many terms contribute. Hence the p-adic digits at the distinct pair positions are literally zero or one with no carries, including p=2. Reading the digit for (i,j) recovers whether i precedes j, so the entire countable order is determined by one central p-adic entry. Distinct permutations of the natural labels give different limits even though EVERY limit is invertible and the margins are the same.

For n=2^r the addresses (i,j), i,j<n, fill all n² consecutive exponents from 2 to n²+1. Modulo p^(n²+2) recover every comparison of the first n labels, regardless of their interleaving with other labels. This is a literal square register, not an assertion that an order orientation can represent a cyclic tournament.

## 3. Full binary squares from central commutator pulses

Separate the two rails into L_i=H(p^u_i,0,0), R_j=H(0,p^v_j,0).
```
L_i R_j L_i^(-1) R_j^(-1) = H(0,0,p^(u_i+v_j)).
```
These are central units. For any binary matrix ε_(i,j) (finite or countable), multiply the pulses for precisely its 1 entries. Every enumeration of the selected pulses converges, and the resulting central coordinate is Σ ε_(i,j) p^(u_i+v_j). Thus the same address table carries all independent binary matrix entries, as compared to only transitive pair masks in Section 2. For p=2 and n a power of two, the n² variable digits after the two fixed zeros are optimal for the entire n×n named binary square by pigeonhole. One may restrict to two marked triangular tilings mapped into off-diagonal positions, but no unmarked tournament quotient or matrix multiplication equivalence follows.

## 4. A much cheaper exact finite-order read; sharp precision in its chart

For the finite problem of distinguishing all permutations of n labels, use b=ceil(log_p n), B=p^b, and factors
```
g_i = H(p^s, p^s B^i, 0),   0≤i<n, s≥1.
```
The central coordinate of a full product is p^(2s) Σ_(i=0)^(n−1) pos_σ(i) B^i, with positions 0,...,n−1. All coefficients are <B, so there are no carries. The last position is determined by the other n−1 labels, since their sum is n(n−1)/2. Therefore precision p^(2s+b(n−1)) is sufficient to recover the permutation, and this conditional chart needs exactly b(n−1) variable p-adic digits.

Sharpness for this chart: take two orders differing only by swapping the last two label numbers n−2,n−1 at positions separated by p^(b−1), possible since p^(b−1)≤n−1. Their central difference after division by p^(2s) has valuation b(n−2)+b−1, so one fewer digit cannot separate them. More generally if i is the smallest label at which positions differ, then
```
v_p(C_σ−C_τ) = 2s + b i + v_p(pos_σ(i)−pos_τ(i)).
```
The next-label contributions have valuation at least 2s+b(i+1); the nonzero positional difference has valuation less than b. This is an exact marked ultrametric, not just an upper estimate.

Any scalar residue code separating all n! orders needs at least ceil(log_p(n!)) variable digits. For fixed p the chart above uses n log_p n + O(n), hence is asymptotically information-optimal to leading order. This is quite different from the quadratic precision needed when each named pair is independently variable. For partial sequences, the other linear coordinate Σ B^i recovers the subset and the central coordinate recovers its order.

## 5. Exact finite replay

For p=2,3,5 and n=2,...,8, independently multiply the integer matrices by their three-coordinate group law and compare every decoded ordered pair against the permutation. Check additionally that the finite-position code has no collisions modulo B^(n−1). 138,696 permutations in total on each of the two constructions.

```js
function m(i){let a=0n,j=0n;while(i){a+=(BigInt(i&1)<<2n*j);i>>=1;j++}return a}
function permutations(a,visit,l=0){
 if(l===a.length){visit(a);return}
 for(let i=l;i<a.length;i++){[a[l],a[i]]=[a[i],a[l]];permutations(a,visit,l+1);[a[l],a[i]]=[a[i],a[l]]}
}
let checks=0;
for(let p of [2n,3n,5n])for(let n=2;n<=8;n++){
 let a=Array.from({length:n},(_,i)=>p**(1n+m(i))),b=Array.from({length:n},(_,i)=>p**(1n+2n*m(i)));
 let shift=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>p**(2n+m(i)+2n*m(j))));
 let k=0n;while(p**k<BigInt(n))k++;
 let B=p**k,mod=B**BigInt(n-1),seen=new Set();
 permutations(Array.from({length:n},(_,i)=>i),ord=>{
   let A=0n,C=0n,rank=0n,pos=Array(n);
   for(let j=0;j<n;j++){let i=ord[j];C+=A*b[i];A+=a[i];pos[i]=j;rank+=BigInt(j)*B**BigInt(i)}
   for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&C/shift[i][j]%p!==BigInt(pos[i]<pos[j]))throw Error("pair");
   let r=(rank%mod).toString();if(seen.has(r))throw Error("finite collision");seen.add(r);checks++;
 });
}
if(checks!==138696)throw Error(checks);
```

## 6. Research source connections

The source's intermediate-lemma idea is particularly valuable here: first prove a quantitative reverse-product estimate, not merely the final nonzero assertion. This gives a portable lemma with an independently testable conclusion. The source verifier establishes the named dependency, but the mathematical utility of the intermediate result is a separate issue; this proof makes its new role explicit.

- [The Moore 5-to-10-to-50 address decoder](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/moore_tournament_products_5_10_50_20261130/README.md): two commuting visible address shifts have noncommuting Heisenberg lifts of order 125; here the central register is an exact p-adic infinite-product order detector.
- [Order-sensitive versus commutative compression](https://github.com/eliottcassidy2000/math/commit/2c065bb8235ec9b660e58aaee5fbe4734e26d266): a symmetric score loses ordered content; the independent square register versus position code supplies two precise budgets.
- [Half-trace Pythagorean/Petersen gluing](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/half_trace_pythagorean_petersen_gluing_20261209.md): the invisible mixed residue must be read separately from the two coordinate projections.
- [Founding atlas T02 and T06](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md): physical binary matrix and marked tournament correspondence must retain its indices. The current construction gives explicit cross-slot addresses, rather than equating a raw matrix invariant with a tournament.
- Hadamard's independently derived strengthened ultrametric integer-power clock is complementary: valuation of repeated powers of a single unit is not the ordering of a sequence of distinct units. The central commutator records the latter.

Future: seek a similarly sharp chart for a nilpotent algebra with genuine third-order interactions (class three) and distinguish information required to read order from the full set of independent triple contacts. Formal Lean verification would require instantiating the correct complete algebra and convergence interfaces; not run here. No claim about the truth of an additional named conjecture follows.
