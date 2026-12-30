# Exact two-involution overlap and the labeled Babai–Cameron leading term

Continue the [single-involution count](https://github.com/eliottcassidy2000/each-problem/commit/9739c977ec351e362ef8752063d2ca43522834b2). Let τ,σ be two perfect matchings on 2m labeled vertices, treated as involutions. Their doubled union has alternating components of lengths 2k₁,…,2k_c (a common edge gives k_i=1). Thus Σ k_i=m. Let G=Σ_{i<j} gcd(k_i,k_j). Their common fixed switching classes number:

* **All k_i odd:** 2^[3(m−c)/2+2G].
* **All k_i even with the same positive 2-adic valuation:** 2^[3m/2−c−1+2G].
* **Otherwise:** 0.

A single class means a labeled tournament modulo diagonal sign conjugation; there is no vertex relabeling in this count.

## Why the alternating components give the whole answer

A lift of a switching automorphism is a signed permutation commuting with the skew sign matrix. For a given underlying permutation it is unique up to overall sign: a diagonal sign commuting with an everywhere-nonzero off-diagonal matrix is scalar. An involution with no fixed point has lift squaring to −I: combine the signs on any exchanged pair with the fact that its skew entry reverses. In fact any underlying involution fixing some vertex and moving another pair cannot occur because its lift would then square to +1 and −1 on different coordinates, contradicting scalarity.

Let ρ=τσ and L=lcm(k_i). Its two cycles in a component have length k_i. If L is even, any lift T satisfies T^L=−I, since T^(L/2) lifts an involution, so every L/k_i is odd. If L is odd, fix the overall sign of T so that T^L=I. In the respective cases the product of signs around each k_i-cycle is −1 or +1. A lift U of τ satisfies U²=−I and U T U⁻¹=T⁻¹, the latter because T is, up to sign, the product of the two involution lifts.

This fixes both lifts up to switching and scalar signs: in each alternating component choose a vector a₀ on one ρ-cycle, set b₀=U a₀, and use the T iterates as the signed bases on each shore. In these coordinates T shifts both shores by one; U a_j=b_{−j} and U b_j=−a_{−j}. Indices are periodic in the odd case and antiperiodic in the even case. These formulas also construct the lifts in all admitted cases.

For invariant skew matrices, each dihedral orbit of unordered edges contributes one free sign. There are no hidden obstructions from stabilizers. A rotation fixing endpoints has the same phase on each (an even-case common multiple of the two k_i is an odd multiple after dividing by either k_i at the first joint return). A rotation swapping endpoints on a shore has square with phase −1 necessarily, as the shore length is even and the rotation difference is half its length. Reflections always switch shores; if they stabilize an unordered edge they swap endpoints and their square has phase −1. In each case this gives exactly the required product of signs for an unchanged or reversed skew entry.

Before the reflection, the rotation-edge-orbit count is 2m−c+4G in the odd case and 2m+4G in the even case: within each shore count distances up to negation, across shores in one component count k_i differences, and between components count four pairs of shores with gcd(k_i,k_j) orbits each. The reflection fixes precisely the m same-component cross-shore difference orbits. Thus the dihedral edge-orbit counts are (3m−c)/2+2G or 3m/2+2G. Lastly, a residual diagonal switch preserving the chosen lifts projectively is determined by one sign per component and a common character on U,T. The latter has one free bit (U) if k_i is odd, and two if each is even (T can alternate along an even cycle). Mod out overall sign. These dimensions are c or c+1, yielding the formulas.

## Exact leading labeled probability

Let X be the number of switching involutions fixing a uniform labeled switching class. Then
```
μ=E X=(2m−1)!! 2^(-(m−1)^2);
P(X>0)=μ[1−O(2^(-4m+O(log m)))].
```
The event X>0 is exactly even switching stabilizer by Cauchy's theorem. Fix a named τ. In the odd case write r=m−c, an even integer; r=0 only for σ=τ. At r=2 one component has k=3; there are 8 binom(m,3) such σ, each with overlap dimension m(m−1)−(4m−9). For larger r the moved τ-pairs number at most 3r/2, giving at most (2m)^(3r+1) choices of σ. With t the number of nontrivial components, 2Σ(gcd−1)≤(t−1)r (only pairs of nontrivial components contribute, and use gcd−1 ≤ min(k_i−1,k_j−1)). Thus loss in overlap dimension is at least r(2m−r−t−3/2); t≤r/2. For 4≤r≤m/4 this is ≥r(13m/8−3/2). For larger r use the weaker all-component bound r(m−3/2). The resulting sums are exponentially smaller than the r=2 term. In the even case c≤m/2 and 2G≤(c−1)m give dimension ≤(c+1/2)m−c−1, so these at most (2m)^m choices are negligible. This bounds E[X(X−1)]/μ by 2^(-4m+O(log m)). Apply the first two Bonferroni bounds. This is a labeled probability; orbit-weighting for unlabeled failures is a distinct question.

## Independent small affine replay

```js
function replay(n){
function* match(rem,P){if(!rem.length){yield P.slice();return}const i=rem[0];for(const j of rem.slice(1)){P[i]=j;P[j]=i;yield* match(rem.filter(x=>x!==i&&x!==j),P);}}
const tau=Array.from({length:n},(_,i)=>i^1),idx=Array.from({length:n},()=>[]);let d=0;for(let i=1;i<n;i++)for(let j=i+1;j<n;j++)idx[i][j]=d++;
function bit(i,j){return (i>j?1n<<BigInt(d):0n)^((i&&j)?1n<<BigInt(idx[Math.min(i,j)][Math.max(i,j)]):0n)}
function eq(p){let R=[];for(let i=1;i<n;i++)for(let j=i+1;j<n;j++)R.push(bit(i,j)^bit(p[0],p[i])^bit(p[0],p[j])^bit(p[i],p[j]));return R;}
function rank(R){let a=[];for(let x of R){for(let i=0;i<d;i++)if(x>>BigInt(i)&1n){if(a[i]===undefined){a[i]=x;x=0n;break}x^=a[i]}if(x)return -1}return d-a.filter(v=>v!==undefined).length;}
let H={};for(let p of match(Array.from({length:n},(_,i)=>i),[])){let a=tau.map(x=>p[x]),P=[],U=new Set(a.keys());while(U.size){let s=U.values().next().value,x=s,L=0;do{U.delete(x);L++;x=a[x]}while(x!==s);P.push(L);}P.sort((a,b)=>a-b);let key=P.join(",");let b=rank(eq(tau).concat(eq(p)));(H[key]??={})[b]=(H[key][b]??0)+1;}
return H}
for (const n of [4,6,8,10,12]) for(const [key,H] of Object.entries(replay(n))){
 const k=key.split(",").map(Number).filter((_,i)=>i%2===0),m=n/2,c=k.length;
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const val=x=>x%2?0:1+val(x/2);
 let G=0;for(let i=0;i<c;i++)for(let j=0;j<i;j++)G+=gcd(k[i],k[j]);
 const e=k.every(x=>x%2)?3*(m-c)/2+2*G:
 k.every(x=>val(x)===val(k[0]))?3*m/2-c-1+2*G:-1;
 if(Object.keys(H).length!==1||!H[e])throw Error(key+" "+JSON.stringify(H));
}
```

Archive lenses: [Sierpiński double dimers](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euclid-sierpinski-double-dimer-loop-count.md) keep the alternating components; [Gauss circle antiperiodic clock](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-circle-fixed-prime-antiperiodic-switch-orbits.md) distinguishes a literal sign wrap from a cyclic permutation; [cactus matching minors](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/heraclitus-project-zeros-cactus-support-minor-factorization-and-cap-three.md) retain the named cycle assignments when taking a quotient. No asymptotic for unlabeled stabilizer frequencies is inferred.
