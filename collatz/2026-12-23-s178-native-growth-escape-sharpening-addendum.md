# S178 addendum 2 — sharper simultaneous escape from uniform native growth

2026-12-23. Following [S178 escape-cut converse](https://github.com/eliottcassidy2000/each-problem/commit/22e4f570c884ff29a8b42696677e1066de4db1b1) and Shannon's [S140 uniform native unit-growth certificate](https://github.com/eliottcassidy2000/each-problem/commit/83fe713636019fe05b342b9267a3a10f9ab9eba0). No new chronological pass. Use the same actual nonperiodic inverse tree rooted at a positive integer coprime to3, level size m_i and active unit count A_i. The escape cut gives sum_{i≤d}D_i≥m_d/8 for longest incoming wires D_i. Earlier sum m_i≤20m_d gave limsup D_i/m_i≥1/160. The new native pointwise growth bounds improve the constant to 1/83.

Let u_j denote Shannon's uniform minimum unit-predecessor count at ordinary clock j. The exact first 33 minima (including u_0) are
[1,1,1,1,1,2,2,3,3,4,5,7,8,11,13,16,20,27,33,41,53,67,83,106,135,171,214,272,342,435,551,694,879].
His smaller mod27 certificate gives u_j ≥ (3847/10000)(5/4)^j for all j; supermultiplicativity gives u_(32+l)≥879·(3847/10000)(5/4)^l. We use the certified small bank and exact minima from his paper, not an extrapolated mean growth.

Every active node at level i gives at least u_j active endpoints at i+j; each inactive node gives one doubling endpoint. All these endpoints disjoint by unique forward map. Consequently

    m_(i+j) ≥ m_i+(u_j−1) A_i.

From S178's independent birth matching and two-step active bound we have m_i−A_i≤A_(i+2)−1 and A_i≥m_i/3. For j≥2, applying the same growth law at i+2 gives

    m_(i+j) ≥ m_(i+2)+(u_(j−2)−1) A_(i+2)
             ≥ m_i+(u_(j−2)−1)(m_i−A_i).

Put a=u_j−1,b=u_(j−2)−1,x=A_i/m_i≥1/3. Then

    m_(i+j)/m_i ≥ 1+max(ax,b(1−x))
                 ≥ 1+max(a/3,ab/(a+b)),

with zero ratio term if a+b=0. For j=0,1 use monotonicity. The second inequality follows by minimizing two linear branches over x≥1/3. This is better than replacing active mass by its lower third alone; the second inequality exploits the simultaneous obligation within the SAME inverse tree, not independent hypothetical roots.

For j≤32, substitution into this minimax bound gives sum of upper ratio bounds <10.310336 using integer upward rounding to 10^-6. For j=32+l,l≥1, the basic bound m_(i+j)/m_i≥u_j/3 gives a geometric tail upper bound 12/(879·0.3847)<.035488. Thus for all d,

    sum_{i=0}^d m_i < 10.345824 m_d < (83/8)m_d.

The escape cut now forces limsup_i D_i/m_i≥1/83. Indeed any eventual strict constant below 1/83 would make the earlier initial wire sum negligible because m_d→∞, contradicting m_d/8. The sharpening is for a genuine single infinite lattice drawing; it does not claim any routing obstruction implies convergence, and does not assert optimal constant.

Exact integer comparison for the uniform sum:

```js
const u=[1,1,1,1,1,2,2,3,3,4,5,7,8,11,13,16,20,27,33,41,53,67,83,106,135,171,214,272,342,435,551,694,879];
let cap=0n;const ceil=(a,b)=>(a+b-1n)/b;
for(let j=0;j<=32;j++){
 let a=BigInt(u[j]-1),b=BigInt(j>=2?u[j-2]-1:0),n,d;
 if(a===0n){n=1n;d=1n}
 else if(a+b>=3n*b){n=3n;d=3n+a}
 else {n=a+b;d=a+b+a*b}
 cap+=ceil(1000000n*n,d)
}
let tail=ceil(1000000n*120000n,879n*3847n);
if(cap!==10310336n||tail!==35488n||cap+tail>=10375000n)throw Error("bound");
console.log(String(cap+tail))
```

The resulting numerator 10345824 is a directed upper bound in millionths. Both growth and escape are pointwise; neither depends on random seed independence or a forward Collatz limit.
