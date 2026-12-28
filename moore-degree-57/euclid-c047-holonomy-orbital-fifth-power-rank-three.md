# C047 — Moore holonomy orbital fifth powers and the rank-three restriction

Source: conversation chunk 47 (16335–16720), the 12/15/60 and Petersen/Ogg flags, local transport versus synchronized global symmetry. This strengthens the archived invariant-subspace obstruction; it does not prove existence or nonexistence of a degree-57 Moore graph.

## 1. Inherited spectral setup

At a chosen root of a diameter-two Moore graph of degree d>2, there are d branches of d−1 leaf slots. Gauge the direct matches from a base branch to identity. The remaining labelled transports generate a permutation group H on the m=d−1 slots (closed-walk holonomy). Direct and two-match routes between two distinct branches form a sharply transitive bank, so H is transitive. The actual symmetric leaf matrix Y satisfies
```
Y²+Y=(d−1)I+(J_d−I_d)⊗J_m.
```
On a direct sum of d copies of any H-invariant complex zero-sum subspace E, Y restricts to the two eigenvalues r and −r−1, where r(r+1)=d−1; its trace is zero, as every diagonal branch block is zero. Hence 2r+1 divides d dim(E). For d=7,57 this forces dim(E) a multiple of 5. This part is already in the [pinned archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/paley_doubling_moore_primitive_20261204/README.md), and [Fermat's all-degree transfer](https://github.com/eliottcassidy2000/each-problem/commit/6ac3fc193bba9c2c946442132b0dce2719460216) proves primitivity. We take those calculations as the starting point, not a new discovery.

## 2. New integral consequence: every orbital valency is a multiple of five

Let B be ANY integral matrix on the m slots commuting with H. Transitivity gives constant row sum and column sum, equal to an integer s. The constant line is an eigenspace and its zero-sum complement is B-invariant. Each complex generalized eigenspace of B on that complement is H-invariant, so its dimension is a multiple of 5. Thus there is a monic polynomial f∈Z[t] with
```
det(tI−B) = (t−s) f(t)^5,
rank_Q B ≡ 1[s≠0] (mod 5).
```
Proof of integrality: divide the root multiplicities of the complement characteristic polynomial by 5; the resulting monic polynomial has algebraic-integer coefficients and is Galois invariant, hence integral. The rank statement follows by applying the inherited divisibility directly to its H-invariant zero-sum image. In particular tr(B)−s is divisible by 5 (coefficient of t^(m−1)).

Take B to be the 0/1 adjacency matrix of a non-diagonal orbital (orbit of ordered pairs under H). It commutes with H and has zero diagonal. Its valency s, a nontrivial subdegree of the point stabilizer, must be divisible by 5, even when the orbital is not symmetric. Thus all such subdegrees partition 55 into positive multiples of five if d=57. Rank of the action (number of point stabilizer orbits) is at most 12. Point stabilizer order is divisible by 5, so H has order divisible by 56·5=280. These conclusions constrain the transport group, not necessarily the graph automorphism group.

At d=7, the zero-sum dimension is exactly 5, so the representation is irreducible; equivalently H is 2-transitive. Thus the same mechanism distinguishes degree 7 from the unresolved degree 57 holonomy, where the complement permits 11 units of five-dimensional invariant structure.

## 3. If hypothetical degree-57 holonomy has rank three

A transitive primitive rank-three group of even degree 56 has two nontrivial *symmetric* orbitals: otherwise they are exchanged by transposition, have equal valency and sum to 55, impossible. Either orbital graph is connected along with its complement (components would form blocks). It is strongly regular: common-neighbor numbers are constant on each of the two ordered-pair orbits. Let parameters be (56,k,λ,μ). By the preceding theorem k∈{5,10,...,50}. The edge count gives
```
k(k−λ−1)=(55−k)μ
0≤λ<k, 1≤μ<k.
```
The strict μ<k follows from primitivity: μ=k means each nonadjacent pair has identical neighbor sets, yielding a complete multipartite graph. The two nontrivial eigenvalues solve t²−(λ−μ)t−(k−μ)=0. If irrational, they are conjugate with equal multiplicities, impossible because total multiplicity 55 is odd. Therefore they are integers, and their positive multiplicities f,g are both multiples of five by the inherited invariant-subspace result. Enumerating the finite arithmetic system yields EXACTLY
```
(56,10,0,2) with eigenvalues 2,−4 and multiplicities 35,20
(56,45,36,36) with eigenvalues 3,−3 and multiplicities 20,35.
```
These are complementary parameter sets (the former conventionally called the Gewirtz graph parameters). In particular, every rank-three matching group must preserve a triangle-free 10-regular graph on the same 56 slots with exactly two common neighbors per nonadjacent pair. This does not assert uniqueness of the graph or that any such group admits the required sharply transitive banks. This is a **rank-three conditional structural classification**, not a proof that the actual holonomy has rank three.

Exact arithmetic replay:
```js
let out=[];
for(let k=5;k<55;k+=5)for(let l=0;l<k;l++)for(let mu=1;mu<k;mu++){
 if(k*(k-l-1)!==(55-k)*mu)continue;
 let D=(l-mu)**2+4*(k-mu),s=Math.sqrt(D);
 if(!Number.isInteger(s))continue;
 let r=(l-mu+s)/2,t=(l-mu-s)/2;
 if(!Number.isInteger(r)||!Number.isInteger(t))continue;
 let f=(-k-55*t)/(r-t),g=55-f;
 if(f<=0||g<=0||f%5||g%5)continue;
 out.push({k,l,mu,r,t,f,g});
}
console.log(out);
```

## 4. Exact controls for Petersen and Hoffman–Singleton

Independently construct Petersen as disjoint pairs of five labels (Kneser), and order 50 Moore graph on A_i(x), B_j(y), i,j,x,y∈F₅: each A_i runs a step-one 5-cycle, each B_j a step-two 5-cycle, and cross adjacencies satisfy y=x+ij. Verify all pair codegrees (0 when adjacent, 1 otherwise), then gauge over every root and generate the permutation group by closure. At all 10 Petersen roots the generated group is S₂ (subdegree 1); at all 50 order-50 roots it is S₆ (subdegree 5), independently confirming the above two-transitivity.

Replay:
```js
function holonomy(adj,root){
 const nbr=adj[root],k=nbr.length,m=k-1;
 let B=nbr.map(i=>adj[i].filter(x=>x!==root));
 for(let i=1;i<k;i++)B[i]=B[0].map(x=>{
  let a=B[i].filter(y=>adj[x].includes(y));
  if(a.length!==1)throw Error("bad match");return a[0];
 });
 let gen=[];
 for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){
  let p=B[i].map(x=>B[j].findIndex(y=>adj[x].includes(y)));
  if(new Set(p).size!==m||p.includes(-1))throw Error("permutation");
  gen.push(p);
 }
 let id=Array.from({length:m},(_,i)=>i),group=[id],seen=new Set([id.join(",")]);
 for(let idx=0;idx<group.length;idx++)for(let g of gen){
  let x=group[idx].map(i=>g[i]),s=x.join(",");
  if(!seen.has(s)){seen.add(s);group.push(x);}
 }
 return group.length;
}
function assertMoore(adj){
 let n=adj.length,k=adj[0].length;if(n!==k*k+1)throw Error("size");
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
  let c=adj[a].filter(x=>adj[b].includes(x)).length;
  if(c!==(adj[a].includes(b)?0:1))throw Error("codegree");
 }
}
let K=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)K.push([i,j]);
let P=K.map(x=>K.flatMap((y,j)=>x.some(t=>y.includes(t))?[]:[j]));
assertMoore(P);
let H=Array.from({length:50},()=>[]);
function edge(x,y){if(!H[x].includes(y)){H[x].push(y);H[y].push(x);}}
for(let i=0;i<5;i++)for(let x=0;x<5;x++){
 edge(5*i+x,5*i+(x+1)%5);
 edge(25+5*i+x,25+5*i+(x+2)%5);
 for(let j=0;j<5;j++)edge(5*i+x,25+5*j+(x+i*j)%5);
}
assertMoore(H);
for(let i=0;i<10;i++)if(holonomy(P,i)!==2)throw Error("P");
for(let i=0;i<50;i++)if(holonomy(H,i)!==720)throw Error("HS");
console.log("60 root checks passed");
```

## 5. Archive connections and next obstruction

- [Paley doubling and primitive Moore matching group](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/paley_doubling_moore_primitive_20261204/README.md) supplies the exact invariant dimension multiple. The new trace on a commuting observer yields integral fifth powers and subdegree divisibility.
- [Petersen fifteen cards and Ogg torsion roles](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/petersen_torsion_ogg_prime_roles_20261208/README.md) explains why equal-size geometric and group carriers need not have compatible actions. Here the rank-three 56-slot geometry is forced by arithmetic; the 10,35,20 parameters are literal, not evidence of a Monster connection.
- [One binary plaquette anchor for Moore edge grids](https://github.com/eliottcassidy2000/math/commit/991f5b82b6275197c70ddb1bfaa3c6be1ae57a03) keeps named transports; any equivariant 0/1 observer on these slots now has an exact multiplicity restriction.
- [Peer's four-port affine query tariff](https://github.com/eliottcassidy2000/each-problem/commit/ea358d769abfa5330a4ef7eeb0b46087b705274a) illustrates why a coordinate system and its physical symmetry group must be distinguished.

Next test: for the 56-slot rank-three case, can the group preserving a (56,10,0,2) graph contain the literal 56 direct/two-step sharply transitive matching family? One can try the contradicting-subsets method: if |B||C| is not divisible by k but |B∩g C| is divisible by k for every actual group element g, no such bank exists (summing intersections over a sharply transitive set gives |B||C|). This leaves rank two and rank ≥4 independently unresolved. No involution of the full graph is manufactured by the local holonomy.
