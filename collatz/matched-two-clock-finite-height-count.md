# Actual finite-height count for matched tight-coast labels

Use the [tight-coast CRT splice](https://github.com/eliottcassidy2000/each-problem/commit/d524c684dcbbf197719287ee8d7747a375e68907), with seam coordinate y=Z/8=(x+28)/144, y≡2 mod3. Require r funded labels in each direction, indexed outward from the seam; the future endpoint reserves its next-head marker Z∈8ℤ₂, and the far past starts in Z≡1 mod3. These are named finite, local tight step words, with no assumption on later global Collatz behavior. At each paired position require j_past−j_future∈D for some fixed nonempty finite set D of integer offsets, and both labels at least 9. Write
```
B_i=3i+3, A_j=2j+1, m(i,j)=2^B_i 3^A_j,
μ_D=Σ_(i,j≥9, j−i∈D) m(i,j)^(-1),
Σ_(i,j≥9, j−i∈D) m(i,j)^(-η_D)=1.
```
Then the actual number of y∈[1,N] satisfying the r paired constraints is
```
A_(r,D)(N) = (N/3) μ_D^r + O_D(N^η_D),   uniformly in r,N.
```
In particular for exact match D={0} (a palindromic label list in chronological order),
```
μ={2^(-30)3^(-19)}/{(1−1/72)},  η=0.04287588265… .
```
This differs from the independent, unnamed two-sided integer count in the [forward counting argument](https://github.com/eliottcassidy2000/each-problem/commit/033ea0838516efd343658fb86c02a95489893270): the coupled precision budget is charged to one paired word, not to two independent words.

## Cylinder and overshoot argument

A pair of prescribed left and right prefixes at the seam gives one CRT class in y modulo 3m, where m is the product of the paired moduli. Within this class the pending forward coordinate y_F varies with odd unit coefficient over the dyadic progression parameter, and the pending backward coordinate Z_P varies with a 3-unit coefficient over the ternary progression parameter. This follows by composing the affine forward maps in y=Z/8, and backward inverses in Z; denominators are powers of 2 and 3 respectively. A prescribed next pair extends the modulus by m(i,j). Distinct label words give disjoint cylinders because the forward label is read by exact dyadic valuation and the backward label by exact 3-adic valuation of Z_P−1. The residue conditions suffice for actual positive integer segments: y≥1 gives Z≥8; all backward steps are integral with even positive predecessor (its dyadic valuation is at least 30), and the funded forward steps grow. This uses only the local next-head marker, not an eventual cap.

Stop at the first precision overshoot m≥N (for counting use N≥2; bounded N is harmless). A completed short word has one class of period 3m and rounding error ≤1. For each short parent and each offset d∈D, all overshooting extensions have i≥i₀, j=i+d≥j₀=i₀+d, with m(parent)m(i₀,j₀)≥N. They fit in one *common* larger class: the pending forward coordinate satisfies y_F≡0 mod 2^(B_i₀−3) and the pending backward coordinate satisfies Z_P≡1 mod 3^A_j₀. Those constraints give period at least N/8 by the unit-coefficient observation. Therefore all long completions through one short parent and one offset cost O(1) actual points and O(1) of predicted mass over N. This includes the unbounded-label overshoots; it is not a count of individual long words.

For clarity, the number of short parents is O_D(N^η_D) without any lattice assumption on log m. Give an independent letter (i,j) probability m(i,j)^(-η_D), which sums to 1. In any cost interval for log m of width less than the least letter cost, a path has at most one prefix. Thus the sum of probabilities of prefixes in the interval is at most 1; the count is at most the exponential of η_D times its upper end. Summing backwards over equal-width bins gives O_D(N^η_D). Finally the total prescribed mass for all depth-r paired words is μ_D^r/3 by multiplicativity and the initial ternary class. Summing the rounding and overshoot errors proves the assertion.

## Smallest exact one-pair seam

For D={0}, r=1 the smallest positive seam is at label 9:
```
y=3,355,419,758,739,587,072,
x=483,180,445,258,500,538,340.
```
The exact CRT scan tests j=9,…,20 and stops as soon as 2^(3j)>y_best: the forward condition has v₂(y)=3j. The number is for the normalized interior convention above and does not impose a future cap after the reserved endpoint marker.

## Archive lenses
- [Palindrome phase of the old tournament polynomial](https://github.com/eliottcassidy2000/math/commit/4a28038232e413e0e93d7152e9583f7d27b8e9c5) motivates keeping matched labels rather than two independent histograms.
- [Online Gilbreath prefix renewal](https://github.com/eliottcassidy2000/math/commit/7cd3bc2b2aa02c4111814ce6bc3f96da7d5808a7) keeps the common prefix before unfolding all possible descendants; the proof here charges each overshoot to one parent and one offset.
- [Darby's synchronized exterior lengths and interior labels](https://github.com/eliottcassidy2000/math/commit/603f6123eacdbadcb27b01c80d95347dba678d24) separates simultaneous labels from separately realized extrema.
- [Prefix conflict atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/9230e99531bebd9aa7d6ba67f9a40e43addf6708) gives another model in which longest named prefixes organize pairwise costs.

No exclusion of an infinite ordinary Collatz tail follows.

```js
const mod=(a,m)=>(a%m+m)%m;
function inv(a,m){let b=m,s=1n,t=0n;while(b){let q=a/b;[a,b]=[b,a-q*b];[s,t]=[t,s-q*t]}if(a!==1n)throw Error("nonunit");return mod(s,m);}
let best=null,label=null,checked=0;
for(let j=9;best===null||(1n<<BigInt(3*j))<=best;j++){
 const a=3n**BigInt(2*j+1),b=1n<<BigInt(3*j+3),m=3n*a;
 const yr=mod((1n+a*inv(b,m))*inv(8n,m),m);
 const yd=mod(-inv(a,8n*b),8n*b)*b%(8n*b)/8n;
 const y=yd+b*mod((yr-yd)*inv(b,m),m);
 if(y<=0n)throw Error("zero");
 const Z=8n*y,prev=b*(Z-1n)/a,next=a*Z/b+1n;
 if(a*prev!==b*(Z-1n)||b*(next-1n)!==a*Z||prev%3n!==1n||next%8n!==0n||Z%b!==0n||Z/b%2n!==1n)throw Error("branch");
 if(best===null||y<best){best=y;label=j;}checked++;
}
console.log({y:best.toString(),x:(144n*best-28n).toString(),label,checked});
```
