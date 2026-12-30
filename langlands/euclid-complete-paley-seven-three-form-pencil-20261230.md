# The complete Paley-seven invariant three-form pencil

2026-12-30. This extends [Hadamard's two-Fano-form SU₃ calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798668235274969), not the analytic automorphy theorem. It gives a literal rational rank-three bridge: GL₇ contains SO₇ (type B₃), stabilizing a suitable alternating 3-form gives G₂, and the common stabilizer of the Paley forms inside SO₇ is a unitary form of type A₂ (over C, SL₃). There is no simple exceptional Dynkin type called G₃.

## Complete pencil

On Z/7, orient i→j when j−i∈{1,2,4}. The group of translations and multiplication by 1,2,4 has order 21. Its orbits on three-subsets are the two families of cyclically ordered triples (i,i+1,i+3), (i,i+1,i+5) of size seven each, and the 21 transitive triples. Define alternating forms F,G,T by assigning +1 to each respectively displayed cyclic order or the unique transitive (source,middle,sink) order. All other coefficients zero. These three forms are group invariant. The three orbits are exhaustive and all their stabilizers act by even permutations on their supports, so they are a basis of invariant alternating three-forms over any field of characteristic zero (or indeed over any field with the usual alternating convention, since an orbit-fixed coefficient is free).

For φ=aF+bG+cT let B_φ(i,j) be the coefficient of e⁰∧…∧e⁶ in (ι_iφ)∧(ι_jφ)∧φ. This uses the undivided wedge convention. Put L=a+b+c and Q=(7(a−b)²+(a+b−6c)²)/4 = 2a²+2b²+9c²−3ab−3ac−3bc. Then

* B_φ has constant diagonal and constant off-diagonal, as the group is transitive on points and unordered pairs.
* The eigenvalue on the all-ones line is −6L³.
* The eigenvalue on the six-dimensional perpendicular space is −3LQ.
* In particular det B_φ = (−6L³)(−3LQ)^6.

Exact computation: the diagonal is −6a³−6b³−24c³+18abc−18ac²−18bc²; the off-diagonal is −3a²b−3a²c−3ab²−9abc−3b²c+3c³. Adding six times the latter or subtracting it gives the eigenvalues. The unit checks below verify every coefficient at every matrix position. This also proves the determinant polynomial over Z, so the determinant formula can be reduced even when the all-ones line fails to split.

Over R, nondegeneracy is equivalent to L≠0 and (a,b,c) not proportional to (3,3,1). In that case Q>0 and both eigenvalues have the same sign. The stable form therefore has compact G₂ type (the sign here is the orientation choice). This covers the entire invariant pencil, not merely F and G. We use the standard real stable 3-form metric criterion, e.g. the SU₃ geometry in [Cleyton–Swann](https://arxiv.org/abs/math/0111056).

## The rational two-strand observer and type A₂

Let u=(1,…,1), S the Paley skew sign matrix with S_ij=1 for i→j. Direct contraction gives ι_u F=ι_u G=ι_u T=S as a two-form. And S²=J₇−7I, since the difference-set property gives SSᵀ=7I−J₇ (this can also be checked by multiplying 7×7 matrices).

On u⊥ the operator S satisfies S²=−7I, so defines a three-dimensional K=Q(√−7) vector space. The Euclidean rational bilinear form and S give a nondegenerate K-Hermitian form; the group commuting with S and preserving the Euclidean form is its unitary group. Over R this is U(3).

The particular combination (3F+3G+T)/7 is u*∧S/7, where u* is the coordinate sum; cyclic triples contribute 3/7 and transitive triples 1/7. It is pure line-plus-two-form, hence the special singular pencil point (3:3:1). Set w=u/√7, ω=S/√7. F−w*∧ω and G−w*∧ω are horizontal real 3-forms of norm squared 4 and mutual inner product −3, because the two 7-term forms are orthogonal and the shared vertical component has norm squared 3. They are two nonparallel real phases of the same complex volume: each F and G is a compact G₂ form giving the same metric and contraction, so the usual G₂ stabilizer-of-a-unit-vector construction installs the same complex structure ω on w⊥. The phases are distinct with cos(phase)=−3/4.

The kernel of contraction of F−G is the line Qu: for the pair (i,i+1), vanishing forces the coordinates at i+3 and i+5 equal; step two connects all seven positions. Thus a common stabilizer inside SO₇ preserves this line. It cannot send u to −u, because it would conjugate the complex structure (change sign of ω) and act anti-complex-linearly on the two-dimensional real plane of complex volume phases. An anti-complex-linear isomorphism of a one-dimensional complex space cannot fix two R-linearly independent vectors. Hence it fixes u and preserves ω and both phases. Conversely preserving u, ω and one complex volume fixes F,G, and then T by the vertical identity. The common stabilizer is exactly SU₃ over R, with rational form the special unitary group of this K-Hermitian space; over C the field algebra splits and the group is SL₃. This description concerns the common stabilizer *inside SO₇*, avoiding any extra scalar roots of unity of the unrestricted complex GL stabilizer. The finite order-21 tournament symmetry embeds in it.

## Split/inert/ramified pencil count

Over F_q of characteristic not 2 or 3, count projective parameters [a:b:c] with the undivided wedge metric B nondegenerate.

* If char≠7 and −7 is nonsquare, Q=0 is just the projective point (3:3:1), not on L=0. Delete q+1 points on the line and one point from P²: q²−1 survive.
* If char≠7 and −7 is square, Q=0 is two distinct lines meeting at that point, and L=0 meets them in distinct points. The three lines form a triangle. Delete 3q points: (q−1)² survive.
* If char=7, Q=L²/4, so only the line L=0 is forbidden and q² survive. We count using the determinant polynomial, not the invalid orthogonal line splitting in characteristic seven.

The characteristic 2 and 3 integral wedge metric has additional divisibility and is not a stable-form classifier there. No claim is made about the group types of general 3-forms in those characteristics. These counts are an explicit 7-conductor arithmetic seam in the tournament pencil, not a new arithmetic Langlands occurrence theorem.

## Exact coefficient and finite field replay

```js
const n=7,f=Array.from({length:3},()=>new Map());
function sign(v){let s=1;for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++)if(v[i]>v[j])s=-s;return s}
function mask(v){return v.reduce((s,i)=>s|1<<i,0)}
function edge(i,j){return [1,2,4].includes((j-i+7)%7)}
for(let j=0;j<7;j++)for(let z=0;z<2;z++){let v=[j,(j+1)%7,(j+(z===0?3:5))%7];f[z].set(mask(v),sign(v))}
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
 let v=[i,j,k],m=mask(v);if(f[0].has(m)||f[1].has(m))continue;
 v=v.sort((u,w)=>edge(u,w)?-1:1);if(!edge(v[0],v[2]))throw Error("nontransitive");f[2].set(m,sign(v))
}
function contract(x,i){let out=new Map();for(let [m,c] of x)if(m>>i&1){let d=0;for(let j=0;j<i;j++)if(m>>j&1)d++;out.set(m^(1<<i),(d%2?-1:1)*c)}return out}
function wedge(x,y){let o=new Map();for(let [m,a] of x)for(let [q,b] of y)if(!(m&q)){let d=0;for(let i=0;i<n;i++)if(m>>i&1)for(let j=0;j<i;j++)if(q>>j&1)d++;let u=m|q;o.set(u,(o.get(u)||0)+(d%2?-1:1)*a*b)}return o}
function B(i,j){let o={};for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++){let p=[0,0,0];p[a]++;p[b]++;p[c]++;let k=p.join(","),v=wedge(wedge(contract(f[a],i),contract(f[b],j)),f[c]).get(127)||0;o[k]=(o[k]||0)+v}return o}
let d={"3,0,0":-6,"0,3,0":-6,"0,0,3":-24,"1,1,1":18,"1,0,2":-18,"0,1,2":-18};
let o={"2,1,0":-3,"2,0,1":-3,"1,2,0":-3,"1,1,1":-9,"0,2,1":-3,"0,0,3":3};
for(let i=0;i<n;i++)for(let j=0;j<n;j++){let r=B(i,j),t=i===j?d:o;for(let k of new Set([...Object.keys(r),...Object.keys(t)]))if((r[k]||0)!==(t[k]||0))throw Error("metric")}
let tested=0;for(let p of [5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97]){let nonzero=0;for(let x=0;x<p;x++)for(let y=0;y<p;y++)for(let z=0;z<p;z++){if(!(x||y||z))continue;tested++;if((x+y+z)%p&&(7*(x-y)**2+(x+y-6*z)**2)%p)nonzero++};let split=false;for(let j=0;j<p;j++)if((j*j+7)%p===0)split=true;let pred=p===7?p*p:split?(p-1)**2:p*p-1;if(nonzero/(p-1)!==pred)throw Error("count")}
console.log(f.map(m=>m.size),tested); // [7,7,21], 4696392
```

## Archive lenses
- [Fano obstruction to three-band Pascal rank](https://github.com/eliottcassidy2000/math/commit/e2fb9fb3eb0810da715cd677c682559b5f413a70): the actual triple system matters, not just the seven vertices.
- [Order-seven Paley exception](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9): a separate topological observer distinguishes this same tournament.
- [Dual root-system bridge](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa): here the Lie type transition is literally a stabilizer restriction, not merely matching root counts.
- [Peer G₂ weak reciprocity shortcut](https://github.com/eliottcassidy2000/each-problem/commit/de50376da73cedf23ce84f3eb9ab0ceb90a5f99f): exterior cube pole given actual matching GL₇ cusp and genuine Satake membership. The pencil supplies finite group tensor examples but not the existence of that cusp.
