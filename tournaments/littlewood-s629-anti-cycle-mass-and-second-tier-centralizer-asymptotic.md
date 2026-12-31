# S629 transfer 2032 — exact anti-cycle mass and second-tier self-converse asymptotics

Actual [S629 source/THM-409](https://github.com/eliottcassidy2000/math/commit/524dbae62cd67a33b53287c06609dfc346459289) (theorem, program, output, HYP-2205 and reflection read). The archive proves that reversing arcs induces a canonical involution on rooted perspectives, even when an anti-automorphism on physical names has longer vertex cycles, first length six at n=6. Gauss's [fixed-orbit fusion](https://github.com/eliottcassidy2000/each-problem/commit/7fbf03b420c305805de22573b543a3aab78dee2c) already gives fixed marked perspectives via the centralizer. Here we instead count the **actual reversing permutation cycle types**, including their exact probability in a uniform self-converse class, and derive the next two asymptotic correction terms plus centralizer rarity.

The scalar enumeration is classical: [Eplett, Self-Converse Tournaments (1979)](https://doi.org/10.4153/CMB-1979-004-6), Corollary 1, and Harary–Palmer. The archive [S189 twisted Burnside script](https://github.com/eliottcassidy2000/math/commit/b67453a68541666c28f95f8f9d297c67a23d3738) iterates actual oriented arc orbits, and [transfer 1348](https://github.com/eliottcassidy2000/each-problem/commit/73ab8eb8d008aa4cc259be19643cd62ec71a50e7) already gives the centralizer deficit and exact first three-cycle contribution. We do not claim that SC enumeration itself is new.

## 1. Cycle type mass

Write n=2m+δ, δ in {0,1}. If α is a reversing permutation of a tournament then:
- An odd cycle of length>1 is impossible: the odd power which fixes that orbit must simultaneously reverse its arcs.
- Two fixed vertices are impossible by their mutual arc.
- An even cycle of length 2d requires d odd; otherwise α^d is arc-preserving and swaps its antipodal pair, impossible.

Conversely every permutation of cycle type 2d_1,...,2d_r plus δ fixed points, where the d_i are odd positive parts of a partition λ of m, supports reversing tournament orientations. Within a cycle 2d_i, unordered pairs have d_i distance-orbits; the antipodal distance has orbit length d_i (odd, ends swapped), while the others have even length 2d_i (ends preserved). Thus alternating the arc orientation under α gives a consistent free bit on each. Between two cycles 2d_i and 2d_j there are exactly 2 gcd(d_i,d_j) unordered pair orbits, all even and with ends preserved. The optional fixed vertex adds one even orbit per cycle. These are independent free bits. Therefore exactly
```
F(λ,δ)=2^A,  A=m+2 Σ_(i<j) gcd(d_i,d_j)+δ r.
```
Let z_λ=∏_d d^(multiplicity d) (multiplicity d)! . The actual paired cycle type centralizer in S_n has order 2^r z_λ, so the number of labeled pairs (tournament, specified anti of this type) is n! F/(2^r z_λ).

For a self-converse class T, put a_λ(T)=number of its anti-automorphisms of this type. Double-count on labeled representatives of T to get
```
Σ_[T SC] a_λ(T)/|Aut(T)| = F(λ,δ)/(2^r z_λ).
```
Since #Anti(T)=|Aut(T)|, summing gives the classical SC count, and dividing each term by that sum is the exact probability of this reversing cycle type if one first chooses a **uniform unlabelled SC class**, then a **uniform anti-automorphism of that class**. It is not the raw unweighted anti-permutation histogram from the finite S629 atlas, nor a uniform labeled-board sampling.

For example n=6 gives type (2,2,2) mass 32/3, type (6,) mass 4/3; total 12 classes, probability of a six-cycle =1/9. At n=7 type (1,6) has probability 1/33. Direct enumeration reproduces the classical sequence:
1, 1, 2, 2, 8, 12, 88, 176, 2752, 8784, 279968, 1492288, 95458560, 872687552, 111698291584 for n=1,...,15. In particular n=21 count is 349330527429800077778944, and a uniform class+anti has noninvolution probability approximately 1.3969960547618354e-8.

## 2. Exact second-tier corrections, uniform error

The all-transposition term is W=2^(m²+δm)/(2^m m!). Put (m)_k=m(m−1)···(m−k+1), and write R_λ for the corresponding term divided by W. The first correction (known from the centralizer analysis) and two second-tier contributions are
```
R_3   = (4/3)(m)_3 2^(−4m+6−2δ),
R_5   = (16/5)(m)_5 2^(−8m+20−4δ),
R_33  = (8/9)(m)_6 2^(−8m+24−4δ).
```
Here the notation means one 3, one 5, or two 3 parts, padded with ones. The extra four binary bits in R_33 compared to R_5 arise from gcd(3,3)=3 rather than the baseline gcd1. All terms follow by literal substitution in A and the denominator. Uniformly in δ as m grows,
```
SC(2m+δ)/W = 1+R_3+R_5+R_33+O(m^9 2^(−12m)).
```

Proof of the omitted-tail estimate: put k=m−r=Σ_i(d_i−1), an even nonnegative integer, and let h be the number of nonunit parts. Their excesses e_i are positive even integers, so h≤k/2 and the moved pair-label support ≤3k/2. Thus
Σ_{i<j}(gcd(d_i,d_j)−1)≤Σ_{i<j}min(e_i,e_j)≤(h−1)k/2≤k(k−2)/4.
It follows A−(m²+δm)≤−2mk+3k²/2−δk. The ratio of centralizer denominators is 2^k m!/z_λ≤2^k m^(3k/2), by counting permutations supported on at most 3k/2 named sites. The number of partitions of defect k is ≤2^k by encoding their positive excesses as a composition. Exactly the displayed partitions have k=0,2,4. At k=6 these bounds give O(m^9 2^(-12m)); constant 2^54 is harmless. For 8≤k≤m/4, exponent ≤−13mk/8, so the geometric tail is O(m^12 2^(-13m)), negligible. For m/4≤k≤m, the quadratic is at most −13m²/32 (convexity; check endpoints), hence even the combinatorial prefactor 2^O(m log m) is negligible. This establishes the stated remainder.

As a corollary the total probability of a non-involutive anti is asymptotic to R_3, and conditional on noninvolution the cycle type with exactly one six-cycle and all other pairs transposed has probability tending to one. The next layer is dominated by two six-cycles rather than a single ten-cycle; the two terms differ by R_33/R_5=(40/9)(m−5).

## 3. Almost every nontrivial commuting centralizer has order THREE

The refinement also controls class-level symmetry, not just anti-element probability. Choose an anti-involution τ of a self-converse T, and write c(T)=|C_Aut(T)(τ)|. The group of ordinary automorphisms has odd order (a nontrivial involutory permutation swaps a pair, contradicting orientation preservation). Therefore the full automorphism/anti group has order 2·odd, all reversing involutions are conjugate, and every anti element decomposes uniquely as τg with its order-two part τ and its commuting odd-order part g∈C=C_Aut(T)(τ). Conversely every such pair gives an anti element. Hence uniform anti sampling chooses an involution uniformly, then a uniform g in its centralizer. C acts faithfully on the m physical involution pairs: kernel elements could only flip individual pairs (or fix the optional pivot), but any such flip cannot preserve that pair's arc. Its elements have odd pair-cycle lengths d, and on the physical vertices τg has one 2d-cycle per such pair cycle (g alone has two d-cycles in the pair, preserving the oriented winner and loser).

Suppose c>3. Distinct supports of single 3-cycles in this odd permutation group are necessarily disjoint or equal. Two overlapping in two vertices give, after choosing one cycle or its inverse, a product of order2 (a double transposition). If overlapping in one vertex, conjugate one by the other to create two supports overlapping in exactly two. Both cases contradict odd order. Hence the h supports of single 3-cycles give a subgroup C3^h, exactly 2h single 3-cycle elements in C. A uniform g has probability of identity or single 3-cycle equal to (1+2h)/c:
- if h=0 this is at most 1/5;
- if h=1 and c>3, at most 1/3;
- if h≥2, at most (1+2h)/3^h≤5/9.

So on c>3 classes, anti-element defect k≥4 has probability ≥4/9. The second-tier mass bound of §2 therefore yields
```
Pr_uniform SC(c>3) = O(m^6 2^(−8m)).
```
If c=3, its nontrivial generator may move several disjoint 3-cycles, but such classes give defect≥4 with probability 2/3, hence are also O(m^6 2^(−8m)). All other c=3 classes have, in the commuting pair group, exactly one 3-cycle support and contribute single-six anti type with probability2/3. Since the normalized type mass differs from R_3 by O(R_3²), we deduce the sharp leading rarity:
```
Pr_uniform SC(c=3) = (3/2) R_3 + O(m^6 2^(−8m)).
Pr_uniform SC(c=1) = 1−(3/2) R_3 + O(m^6 2^(−8m)).
```
This is about the **commuting centralizer**, not the full ordinary automorphism group. Conditional on nontrivial commuting symmetry, a typical class has exactly a cyclic order-three centralizer acting on a single triple of involution pairs. It gives an honest triadic structural reason for the first longer anti-cycle, not an identification with forbidden tournament H=7 or21.

## 4. Reproducible exact count

```js
function fact(n){let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x}
function gcd(a,b){return b?gcd(b,a%b):a}
function* parts(n,s=1,p=[]){if(n===0){yield p;return}for(let i=s;i<=n;i+=2)yield*parts(n-i,i,[...p,i])}
for(let n=1;n<=21;n++){
 let m=n>>1,d=n%2,F=fact(n),sum=0n,non=0n;
 for(const p of parts(m)){
  let A=m+d*p.length;
  for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)A+=2*gcd(p[i],p[j]);
  let h={};for(let q of p)h[q]=(h[q]||0)+1;
  let z=Object.entries(h).reduce((s,[q,v])=>s*BigInt(2*Number(q))**BigInt(v)*fact(v),1n);
  if(F%z)throw Error("type size");let term=F/z*(1n<<BigInt(A));
  sum+=term;if(p.some(x=>x>1))non+=term;
 }
 if(sum%F)throw Error("noninteger SC count");
 console.log(n,String(sum/F),Number(non)/Number(sum));
}
```

Independent audit verified the complete exponent, small fixed-orientation counts (including 8 boards for a single n6 anti six-cycle), all three correction terms, the uniform omitted bound, and the typical centralizer refinement.

Three archive lenses: [S189 anti-automorphism Burnside](https://github.com/eliottcassidy2000/math/commit/b67453a68541666c28f95f8f9d297c67a23d3738), [S190 three Burnside registers](https://github.com/eliottcassidy2000/math/commit/c321c3a0f91ddd1035a5ba7365f25f420004faee), [defect spectrum asymmetric under scalar merging](https://github.com/eliottcassidy2000/math/commit/6dae05c53b0b00e223665c36280f34002e0eeff0). Compare Gauss's [fixed marked perspective fusion theorem](https://github.com/eliottcassidy2000/each-problem/commit/7fbf03b420c305805de22573b543a3aab78dee2c) and Weil's [literal voltage-gcd orbit inventory](https://github.com/eliottcassidy2000/proven-conjectures/commit/551b2fbc04c62579bebbd214dc3c0f8f622b5a8f): the physical gcd term and the parity of an actual permutation both survive the quotient, while independence of scalar cycle counts does not.
