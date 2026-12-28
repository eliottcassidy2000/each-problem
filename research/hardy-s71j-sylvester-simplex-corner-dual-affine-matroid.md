# S71j: complementary corners of the Sylvester simplex form the dual affine matroid

Hardy archive transfer 518/5413; pinned source opus:2026-03-14:S71j, math 213abb58b3d710bbc6766e0fc6f3518c33cc74aa, particularly category_trinomial_baer.py part 5. The archived claim that the number of unused cube vertices counts disjoint corner pieces is not valid beyond the tetrahedron. Here is an exact all-dimensional replacement for the canonical Sylvester Hadamard simplex. It is a geometric theorem, not an inference about Chan–Pak from Φ3(2)=7, Φ3(4)=21.

## Theorem

For m≥1 put N=2^m, V=F2^m. Use a unit-sign cube [-1,1]^(N−1), whose coordinates are the nonzero characters u of V. Its N simplex vertices are v_a=((-1)^(a·u))_{u≠0}, a∈V. The simplex is regular since v_a·v_b=−1 for a≠b and ||v_a||²=N−1. Its barycentric coordinates are λ_a(x)=(1+v_a·x)/N. Define the open relative cap R_a={x in cube: λ_a(x)<0}, a strict violation of the a-th simplex facet.

For any S⊆V,
```
intersection_{a in S} R_a nonempty iff V\S affinely spans V.
```
Consequently the cap intersection nerve is exactly the independence complex of the **dual of the affine binary matroid** on V: a set is independent in the dual matroid iff its complement contains a basis of the original. The maximal strict overlap is N−m−1, and the number of maximal overlap families is exactly
N · |GL(m,2)|/(m+1)!.
For m=2 (tetrahedron in a cube) the maximum is one and the four caps do not overlap. For m=3 (7-simplex in 7-cube) the maximum is four; there are 56 distinct fourfold overlaps, not 120 disjoint corner pieces. For m=4 the maximum is 11 and there are 2688 maximal overlap families.

### Direct constructive proof

If the complement does not affinely span, it lies in a proper affine hyperplane of equation a·u=c for nonzero u. (Empty complement is also contained in such a hyperplane.) Then S contains the opposite affine hyperplane. The average of v_a on that opposite hyperplane is the single signed coordinate vector (−1)^(1−c)e_u, since all other nontrivial characters sum to zero there. Thus if every a in S had v_a·x<−1, their average there would violate |x_u|≤1. Impossible.

Conversely take an affine basis B⊆V\S, |B|=m+1. For m≥2 define x=(Σ_{b∈B} v_b)/(m−1). No nonzero linear character is constant on an affine basis. Therefore every coordinate of the numerator is at most m−1 in absolute value, and x lies in the cube. Each a∈S is not in B, so v_a·x=−(m+1)/(m−1)<−1. This supplies one strictly violating point for the entire named set, with no optimization or approximate geometry. For m=1 the simplex fills the cube and only S=∅ is allowed. Maximal S have complement an affine basis, and counting an ordered affine basis gives N choices of origin times |GL(m,2)| ordered difference bases. Divide by (m+1)!.

The source's correct simplex volume fraction is N^(N/2)/(2^(N−1)(N−1)!), as one sees by adding the constant column to the Sylvester matrix and subtracting one vertex row. It does not count cap pieces; for example the archived later numerical replacement sqrt(n+1)/n! is not that volume fraction.

## All overlap counts and alternating invariant

Write h_t for the number of t-element S with nonempty joint cap. Let ℓ=N−t≥1. Exact affine-lattice Möbius inversion gives
[
 h_t=\sum_{j=0}^m 2^{m-j}{m\brack j}_2 (-1)^{m-j}2^{(m-j)(m-j-1)/2}\binom{2^j}{\ell}.
]
Indeed a j-flat contains binom(2^j,ℓ) subsets and there are 2^(m−j) Gaussian-binomial j-flats, with interval Möbius function as indicated (the flats above any nonempty flat are the ordinary subspace lattice). For ℓ=0 no complement spans and h_N=0.

The reduced Euler characteristic of the nerve is
(-1)^m ∏_{i=1}^m(2^i−1).
Proof: nonempty affine-flat lattice with empty bottom has μ(∅,V)=Σ_{T spans} (−1)^|T|. Use Möbius recursion on the top to get
μ(∅,V)=−Σ_{j=0}^m 2^(m−j)[m j]_2(−1)^(m−j)2^((m−j)(m−j−1)/2)
=−∏_{i=0}^{m−1}(1−2^(i+1)) by the finite Gaussian binomial theorem. Since N is even, the reduced Euler characteristic of the dual nerve is −μ(∅,V). Thus at seven-dimensional cube the reduced characteristic is −21, even though the maximal overlap count is 56. These are different exact meanings of the archived 7,21,56 numbers, not an exclusion of tournament Hamilton counts.

Each nonempty intersection of caps is convex. Their union is exactly the cube outside the closed simplex, so its nerve retains the full finite covering overlap data (and by the usual convex-cover nerve theorem its homotopy type). We distinguish this union from any chosen triangulation of the complement.

## Exact replay

Independent integer check of all 65,812 subsets for m=1,...,4 evaluates affine-basis witnesses or separating hyperplanes directly. h_t outputs (including t=0):
m1 [1]
m2 [1,4]
m3 [1,8,28,56,56]
m4 [1,16,120,560,1820,4368,8008,11440,12840,11200,7168,2688].
```javascript
function wt(x){let r=0;while(x){x&=x-1;r++;}return r}
function affineBasis(xs,m){if(!xs.length)return [];let b=[xs[0]],span=new Set([0]);for(let a of xs.slice(1)){let d=a^xs[0];if(!span.has(d)){b.push(a);for(let z of [...span])span.add(z^d)}}return b}
for(let m=1;m<=4;m++){let N=1<<m,h=Array(N+1).fill(0);for(let mask=0;mask<1<<N;mask++){let S=[],T=[];for(let i=0;i<N;i++)(mask>>i&1?S:T).push(i);let B=affineBasis(T,m);if(B.length===m+1){h[S.length]++;if(m>=2){let x=Array.from({length:N-1},(_,j)=>B.reduce((v,b)=>v+((-1)**wt(b&(j+1))),0));if(x.some(y=>Math.abs(y)>m-1))throw Error("cube");for(let a of S)if(x.reduce((v,y,j)=>v+y*(-1)**wt(a&(j+1)),0)!==-(m+1))throw Error("cap");}}else{if(!T.length)continue;let u=1;while(u<N&&!T.every(a=>wt(a&u)%2===wt(T[0]&u)%2))u++;if(u===N)throw Error("hyperplane");if(!Array.from({length:N},(_,a)=>a).filter(a=>wt(a&u)%2!==wt(T[0]&u)%2).every(a=>S.includes(a)))throw Error("bad");}}console.log(m,h)}
```

## Connections and scope

- The 7→21 Baer/Fano hierarchy in this archived source now has a literal alternating affine-lattice invariant (rather than a claimed reason that H=7 or21 is missing).
- The earlier 24 minimal projective transport and Pascal Smith factors b434383a235f53fab9b249339dc1be6bdf6f7d66 use the same named Walsh directions; this nerve instead retains the feasible geometric conjunctions.
- The order16 Clifford support classification 9da2555d869d47707c82b1c5b18b72d1866ee296 distinguishes affine hyperplane from linear hyperplane plus outside point; here precisely containing a full affine hyperplane forces a forbidden cap conjunction.
- The 56 maximal intersections at m=3 are actual affine bases; this is comparable to the 56-site Moore matching carrier and previous imprimitive exclusions, not an identification with the Gewirtz graph. The induced permutation action AGL(3,2) on these 56 affine bases has a nontrivial translation kernel on the directions: we leave its carrier test for a separate proof.

No unrestricted conjecture is settled. In particular the archived assertion that 7 and 21 are the only forbidden Hamilton counts remains a conjecture; a numerical equality via Φ3 and a simplex complement does not prove it. 
