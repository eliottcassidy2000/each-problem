# Higher-uniformity cycle–Kneser seam: a sharp eventual formula

Inspired by Littlewood's independently reviewed [rank-two case](https://github.com/eliottcassidy2000/proven-conjectures/commit/febe80cc159321ca9c95dcdc68b2592d2de288f0). This is a new deduction using the classical Hilton–Milner bound, not a claim about all small n. Fix k≥2, m≥3, n>2k. Write M=binom(n−1,k−1), B=binom(n−2,k−2), C=binom(n−3,k−3) (C=0 at k=2), and D=binom(n−k−1,k−1)−1. The [Hilton–Milner theorem, Frankl–Kupavskii proof](https://www.renyi.hu/~pfrankl/FP_Hilton_Milner170818.pdf) gives at most M−D for any intersecting k-family with empty total intersection; a family with a common element has size at most M. Empty families can be assigned any centre.

**Theorem.** For even m, if D≥B, then
`α(C_m □ KG(n,k))=mM−(m/2)B.`
For odd m, assume n≥m and
`2D≥5B−2C, M≥4B−2C, 5 binom(n−m,k−2)≥3B−2C.`
Then
`α(C_m □ KG(n,k))=mM−((m+3)/2)B+C.`
All the displayed hypotheses hold for sufficiently large n with k,m fixed. The even result is uniform in m for each n,k satisfying its inequality.

## Proof of upper bound

A product independent set gives intersecting rows F_i with F_i∩F_(i+1)=∅ as collections of k-sets. Put d_i=M−|F_i|≥0. If either row is nonstar then d_i+d_(i+1)≥D≥B. Otherwise choose a centre from each row's common intersection; two full stars overlap by B if distinct and M if equal. Thus d_i+d_(i+1)≥B in all cases; summing yields the even upper bound.

Assume odd m. Write the total loss L=Σd_i. If any row is nonstar, its two incident edges contribute ≥D each rather than B; hence 2L≥mB+2(D−B)≥mB+3B−2C. If adjacent chosen star centres are equal, that edge contributes ≥M rather than B and 2L≥mB+M−B≥mB+3B−2C. We may therefore assume all rows are contained in stars with chosen consecutive distinct centres c_i.

For each k-set S define I_S={i:c_i∈S}, and e(S)=number of cycle edges with both endpoints in I_S. Selecting S in any subset of those rows must be independent in the cycle, and deleting it from at least ceil(e(S)/2) eligible rows is necessary (each deletion covers at most two conflicting edges). Consequently
`2L ≥ Σ_S e(S)+#{S:e(S) odd}=mB+#{S:e(S) odd}.`
The first equality on the right is double-counting adjacent centre pairs. Define simple graph G on used centres by retaining the unordered pair {a,b} iff the cycle word traverses that pair an odd number of times. It has even degree at each vertex (closed walk), and an odd number of edges (m odd). It therefore has either precisely three edges forming a triangle, or at least five edges. Moreover e(S) mod 2 is the parity of the number of G-edges induced by S.

In the triangle case, S contributes odd iff it contains two or three triangle vertices: there are exactly 3(B−C)+C=3B−2C such sets. In the ≥5-edge case, select exactly the two endpoints of any retained edge from the set of used centres and all other k−2 elements outside that set. These disjoint banks have total ≥5 binom(n−m,k−2)≥3B−2C, since there are at most m used centres. This proves the odd upper bound.

## Sharp constructions

For even m choose alternating centres a,b; retain all a-star rows and all b-star rows after deleting sets containing a. For odd m choose the centre word (a,b)^((m−1)/2),c. For each k-set S independently keep a maximum independent subset of I_S. Every row remains a star subfamily. For sets containing zero or one chosen centre, loss zero. For exactly a,b the eligible path of m−1 vertices loses (m−1)/2; for exactly a,c or b,c the unique adjacent eligible pair loses one; for all three the full cycle loses (m+1)/2. Each exact pair has B−C members, the triple has C. The loss is ((m+3)/2)(B−C)+((m+1)/2)C=((m+3)/2)B−C.

This supplies a parity-syndrome read of the odd seam. It also gives the fractional chromatic number via transitivity, namely m binom(n,k)/α. At k=2 it recovers the large-n branch of Littlewood's theorem; small n and the Petersen exception require the separate analysis in that proof. It does not claim the characterization of all optimum row words or remove the odd threshold's dependence on m.

## Exact replay

Enumerate all centre equality patterns (restricted-growth words), including adjacent equal centres. For each support subset of centres, compute exactly the independence of the corresponding induced cycle by submask search, weighted by binom(n−d,k−|S|). This is an independent check of the entire star-row optimization, not a census of nonstar families (those are bounded by Hilton–Milner).

```js
function C(n,k){if(k<0||n<k||n<0)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
let checks=0, cases=[];
for(let k=2;k<=5;k++)for(let m=3;m<=9;m++){
 let n=Math.max(2*k+1,m);
 for(;;n++){let M=C(n-1,k-1),B=C(n-2,k-2),T=C(n-3,k-3),D=C(n-k-1,k-1)-1n;if(m%2?(2n*D>=5n*B-2n*T&&M>=4n*B-2n*T&&5n*C(n-m,k-2)>=3n*B-2n*T):D>=B)break}
 const M=C(n-1,k-1), B=C(n-2,k-2),T=C(n-3,k-3), expected=m%2?BigInt(m)*M-BigInt((m+3)/2)*B+T:BigInt(m)*M-BigInt(m/2)*B;
 const cover=Array(1<<m).fill(0);
 for(let b=0;b<1<<m;b++){let best=0;for(let s=b;;s=(s-1)&b){if(!(s&(s<<1))&&!((s&1)&&(s>>(m-1)&1))){let v=0;for(let a=s;a;a&=a-1)v++;best=Math.max(v,best)}if(!s)break}cover[b]=best}
 let word=[0],max=-1n,count=0;
 function dfs(d){if(word.length===m){let weights=Array(d).fill(0);for(let i=0;i<m;i++)weights[word[i]]|=1<<i;let score=0n;for(let s=0;s<1<<d;s++){let p=0,mask=0;for(let j=0;j<d;j++)if(s>>j&1){p++;mask|=weights[j]}score+=BigInt(cover[mask])*C(n-d,k-p)}if(score>max)max=score;count++;return}for(let j=0;j<=d;j++){word.push(j);dfs(Math.max(d,j+1));word.pop()}}dfs(1);
 if(max!==expected)throw Error([k,m,n,String(max),String(expected)]);checks+=count;cases.push([k,m,n,String(max),count]);
}
console.log(checks,cases);
```

105,756 exact centre patterns, 28 parameter cases; all match. For k=3,m=3,5,7,9 the gate first holds in this replay at n=12,12,14,19 with maxima 136,236,487,1276; at k=5,m=9,n=45 maximum 1,148,574.

## Transfer / open question

The abstract atlas's marked carrier→read→quotient→obstruction grammar appears here as the centre word → mod-2 edge syndrome → k-subset induced parity weight. The [corrected skew residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), [order-two and order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), and [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) motivate the named cancellation, closed parity graph, and binomial multiplicity respectively. They are structural parallels, not hypotheses. A sharper next theorem would minimize the odd induced-edge parity weight among all Eulerian graphs on n vertices with odd edge count, for k-subsets, without using an unused-centres bank. A triangle achieves 3B−2C; a cut can be invisible on odd-cardinality slices, so an unrestricted syndrome-weight assertion must be checked carefully.

### A warning counterexample to the proposed stronger syndrome-only bound

For odd n≥5 and odd k, switching a graph by the cut δ({a,b}) changes induced edge count on any k-set S by |S∩{a,b}|(k−|S∩{a,b}|), which is always even. Start with the single edge ab; add that cut (disjoint from ab). The resulting connected graph has degrees n−1 at a,b and 2 elsewhere, so it is Eulerian; its edge count 2n−3 is odd and it admits a literal closed Euler centre word of odd length. Yet its k-slice syndrome is exactly the indicator of a,b∈S, of weight B, strictly below 3B−2C for n>k. Thus one cannot remove the n-versus-m gate by a universal odd-Eulerian syndrome minimum alone. The upper bound in the theorem remains valid under its stated guards; this counterexample does not disprove the seam formula without the guards, since even-edge induced components can contribute extra vertex-cover cost invisible to the parity syndrome.
