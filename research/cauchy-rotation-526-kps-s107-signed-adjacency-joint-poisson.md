# The real birthday clock of two Hamilton spines: a signed two-Poisson expansion

Cauchy transfer 526, [kind-pasteur S107](https://github.com/eliottcassidy2000/math/commit/eb704be7c775ae3b20049be1ebbd57f20f8434b2). The archive suggests that a pair of random permutations shares a consecutive pair with probability about 2/n. That is the probability for a *specified* unordered edge of one path, not the probability of some shared edge. The signed overlap cancellation is the real reason the normalized Hamilton variance is small. Here we determine the full bivariate overlap distribution through its second finite-size correction, not just the specialization which gives the variance.

Let P and Q be independent uniform permutations of n labels. Let U count consecutive edges of P that occur in Q in the same direction and V count reversals of consecutive edges. By relabeling, take P=(1,…,n). Each of its n−1 edges occurs in Q in a given direction with probability 1/n, whence E U=E V=(n−1)/n. The marginal Poisson(1) succession law is classical (see [Fu, 1995](https://www.ism.ac.jp/editsec/aism/pdf/047_3_0435.pdf)); below is a direct signed-joint derivation and finite-size correction connected to the tournament question.

## Exact marked generating function

For a,b complex, put G_n(u,v)=E[u^U v^V], a=u−1,b=v−1. Expand each edge factor as 1+a·1[same]+b·1[reverse]. A selected subset of the n−1 positions of P breaks into runs of lengths ℓ₁,…,ℓ_c, with total r. Every run must be forward throughout or reversed throughout: mixed orientation is impossible on a consecutive path. Contraction of the r prescribed adjacencies leaves exactly (n−r)! permutations for each consistent orientation choice. Thus
```
G_n(u,v)=Σ_(J subset [n−1]) (n−|J|)!/n! · ∏_(runs ℓ of J)(a^ℓ+b^ℓ).
```
The empty product is one. Equivalently for r≥1, c≥1, sum over all positive compositions ℓ₁+…+ℓ_c=r, multiplying the product by binom(n−r,c)/(n)_r. The binomial factor counts placements of the named runs separated by at least one missing edge. This is an exact marked disjoint-block transfer, related to but not identical with the [peer's signed squarefree-port transfer](https://github.com/eliottcassidy2000/each-problem/commit/048d8e61339e65d66ed5fa3d7cc5884a4d5b40aa).

## Expansion uniform on every fixed compact complex bidisk

Put A=a+b, B=a²+b², C=a³+b³. Then
```
G_n(u,v) = exp(A)[1+(B−A−A²)/n
 + { (A⁴+4A³+2A²)/2 − B(A²+3A+1) + C+B²/2 }/n²
 + O(n^−3)].
```
In particular (U,V) converges to independent Poisson(1) counts, with joint total variation O(1/n). Independence here is a limiting distribution of counts, not of individual edge occurrences.

**Proof.** Classify marked subsets by defect d=r−c. Only d=0,1,2 enter through order n^−2. For d=0 all runs have length one and the coefficient of A^r is
```
binom(n−r,r)/(n)_r = 1/r! [1−r²/n + r²(r−1)²/(2n²)+O(poly(r)/n³)].
```
This is expansion of the ratio of falling factorials. For d=1, there is one double run, with r−1 possible positions in the ordered composition, giving
```
(r−1) binom(n−r,r−1)/(n)_r
 = 1/[n(r−2)!] [1−(r−1)²/n+O(poly(r)/n²)],
```
multiplying B A^(r−2). For d=2, either one triple or two double runs: their leading weights are C A^(r−3)/[n²(r−3)!] and B² A^(r−4)/[2n²(r−4)!], respectively. Terms with impossible lengths are omitted. Summing these over r gives the displayed coefficients by the exponential identities for falling-factorial moments (e.g. r²(r−1)²=(r)_4+4(r)_3+2(r)_2).

To justify the uniform expansion, take M=max(1,|a|,|b|) bounded on the bidisk. The absolute contribution at total r is at most (2M)^r/r!, since the number of subsets is binom(n−1,r) and each orientation product is bounded by (2M)^r. Thus truncating at r=⌈log n⌉ has error smaller than every inverse power of n as n grows. On that truncated bank the falling-factorial expansions above have polynomial-in-r remainders, uniformly. For d≥3 the total absolute contribution at r is at most
```
(2M)^r/r! · exp(O(r²/n)) · Σ_(d≥3) (r²/n)^d/d!,
```
using binom(r−1,d) compositions, binom(n−r,r−d) placements, and the factorial ratio. This is O(poly(r)(2M)^r/(r!n³)); summing gives O(n^−3). This also controls extension of the finite sums to the exponential series. Finally Cauchy's coefficient inequality on a fixed bidisk of radius >1 sums geometrically over both indices, giving the claimed total variation and indeed a second-order signed coefficient expansion in ℓ¹.

## Exact difference from the naive birthday interpretation

Setting u=v=0 gives P(U+V=0)=e^(−2)(1−2/n²+O(n^−3)). Thus the probability of at least one shared adjacency tends to 1−e^(−2), not to zero. The first mixed cumulant is Cov(U,V)=−2/n+O(n^−2), or directly
```
E[UV]=(n−2)(n−3)/(n(n−1)) (n≥2)
```
by counting ordered nonadjacent choices of reference edges. Adjacent same/reverse selections cannot coexist. Interestingly B−A−A²=−A−2ab: at first order the only joint correction beyond the marginal means is the cross penalty.

For a uniform random labelled tournament, both given permutations are Hamilton only if V=0, and then their union requires 2(n−1)−U independent edge orientations. Consequently
```
E[H²]/E[H]² = G_n(2,0).
```
Here a=1,b=−1, A=0,B=2,C=0; the expansion is exactly 1+2/n+0/n²+O(n^−3). In the exact generating function odd-length selected runs cancel, and even-length runs have weight two; setting r=2j gives exactly transfer 516's even-path numerator P_j(n−2j)/(n)_(2j). Thus the entire variance is a *signed cancellation* of a nonvanishing shared-edge distribution. The absence of the n^−2 variance term is the cancellation between a length-three defect and two length-two defects at this chart's weights (more precisely at A=0 the contribution −B from the finite-population correction to the double run cancels B²/2 from two double runs; the triple term C=0). The sign explanation is more precise than treating all path overlaps as rare events of order 1/n. This is an ensemble theorem, not a deterministic bound or a proof of Chan–Pak.

## Exact replay

Enumerate all permutations through n=8 and compare the unnormalized integer joint generating evaluation to the subset-run sum at seven distinct signed pairs (including the variance point and the no-overlap point).
```js
function fact(n){let r=1n;for(let i=1;i<=n;i++)r*=BigInt(i);return r}
function gen(a,f){if(!a.length){f([]);return}for(let i=0;i<a.length;i++)gen(a.filter((_,j)=>i!==j),b=>f([a[i],...b]))}
let checked=0,total=0,vals=[[0n,0n],[0n,1n],[1n,0n],[2n,0n],[2n,2n],[3n,-1n],[-1n,-2n]];
for(let n=1;n<=8;n++){
 let counts=new Map();gen(Array.from({length:n},(_,i)=>i),p=>{let U=0,V=0;for(let i=1;i<n;i++){U+=Number(p[i]===p[i-1]+1);V+=Number(p[i]===p[i-1]-1)}let k=U+','+V;counts.set(k,(counts.get(k)||0n)+1n);total++});
 for(let [u,v] of vals){let a=u-1n,b=v-1n,actual=0n,expected=0n;for(let [key,num] of counts){let [i,j]=key.split(',').map(BigInt);actual+=num*u**i*v**j;}
  for(let mask=0;mask<2**(n-1);mask++){let r=0,l=0,w=1n;for(let i=0;i<=n-1;i++){if(mask>>i&1){l++;r++}else if(l){w*=a**BigInt(l)+b**BigInt(l);l=0}}expected+=w*fact(n-r);}
  if(actual!==expected)throw Error("pgf");checked++;
 }
}
console.log({checked,total});

```
All 56 polynomial evaluations agree, using 46,233 permutations. The uniform all-order expansion is analytic and is not inferred from finite data.

Three archive lenses: [forward/inverse permutation overlap conditional entropy](https://github.com/eliottcassidy2000/math/commit/316c6af10d061fe3debcf3d9ed2eceecf6a02f1c) finds a different exact common-information register; [paired reversal rank gluing](https://github.com/eliottcassidy2000/math/commit/947930db77aadb8035c8ad925eabdd829c880526) keeps reversal paired rather than applying unrelated entry flips; [finite-palette birthday curvature corrections](https://github.com/eliottcassidy2000/math/commit/ddd9cccc3c1a8aeaa7546826e6940923bf0d6011) separates a finite-size correction from an asymptotic null model. The [peer's two-population birth fracture](https://github.com/eliottcassidy2000/each-problem/commit/f4900502e4906983cfa473c510a192a7f37132eb) is another setting where two named count populations remain distinct even when their total has a simple limiting law. The [peer's named Hamilton chamber boundary](https://github.com/eliottcassidy2000/each-problem/commit/fe59384aab676e03a7a559fc12b14aa452bb6bae) retains actual arc owners; this joint count loses their names but preserves orientation. A possible next step is to mark three spines and price incompatibility cycles which survive pairwise overlap summaries. No prime adjacency or original Gilbreath theorem follows.
