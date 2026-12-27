# Paley11's actual flag torsion dies in path homology; Cayley torsion orders have a dyadic Smith ladder

Archive pass 920/index656/raw657: [Opus S92m](https://github.com/eliottcassidy2000/math/commit/198c46274a5e29c487ed14f95ea9618e5fea6798). The three meanings of torsion in the archive are not equivalent. This note gives two exact integral computations and a short chain-level bridge, not a new forbidden-H theorem.

## 1. What the archived boundary actually reads

S92m's d2 includes only transitive ordered triangles, so it is the degree-two **directed flag complex** boundary rather than the full path complex boundary Ω2. Testing rank at finitely many primes cannot attest integral saturation in higher degrees. For tournaments the flag fundamental group is free, by [Govc, Computing Homotopy Types of Directed Flag Complexes, Theorem 3.2](https://arxiv.org/pdf/2006.05333#page=12). The same paper explicitly finds 2-torsion in H2 of the Paley11 flag complex, so the archived blanket torsion-free claim is not valid for that convention.

Here are precise low-degree distinctions. Choose a root r, its outgoing shore A and incoming shore B. Contract the root star and the transitive triangles incident to it. The leftover edges are precisely the a→b contacts completing the directed triangle r→a→b→r. Every remaining transitive triangle either identifies two such contacts sharing a vertex, kills one, or imposes no relation. In particular a direct integral generator bank consists of connected components of the bipartite contact graph after discarding every component with a killed contact (the component relation follows from a transitive triple on either shared shore). At most one component survives: if I⊂A and I'⊂A are vertex shores of two putatively surviving components, any a∈I, a'∈I' and a contact a→b in the first component force b→a'. Preservation of its generator requires a'→a, since a→a' would give a transitive triangle killing it. The second component symmetrically requires a→a', a contradiction. Thus H1 is either 0 or Z, and the fundamental group either trivial or Z, in this convention. This refines the rooted relator mechanism, not a higher-dimensional statement.

Moreover the full regular-path Ω2 has the exact same image in C1 as the flag boundary for tournaments. For a forbidden shortcut a→b (so b→a is present), the extra Ω2 generators are differences of two allowed paths a,u,b and a,v,b having the same missing face. If u→v, the difference of transitive triangle boundaries ∂(a,u,v)-∂(u,v,b) equals that extra path boundary. For v→u interchange u,v. There are no directed two-cycles, so no repeated endpoints in allowed 2-paths. All additional boundaries are therefore already flag boundaries over Z, and the maps on H1 are identical. (This is a low-degree comparison; no converse identification in H2 or above.)

## 2. An explicit Paley11 flag 2-torsion generator

Use residues 1,3,4,5,9 modulo 11 as directed differences. The 110 transitive triples and 55 transitive quadruples form the flag chains C2,C3. Let N(.) denote the sum of all eleven translations. The five transitive quadruple orbit representatives are

    (0,1,4,5), (0,3,1,4), (0,4,5,9), (0,5,9,3), (0,9,3,1).

Let Z be the sum of their five norms. It is the integral sum of all 55 flag tetrahedra with their ordered path orientation. Exact boundary computation gives ∂Z=2T with the following ten norm representatives of T, coefficients shown:

    -(0,1,4) +(0,1,5) -(0,3,1) +(0,3,4)
    -(0,4,5) +(0,4,9) +(0,5,3) -(0,5,9)
    +(0,9,1) -(0,9,3).

Thus T is an integral flag 2-cycle. The flag d3 has 54 unit Smith pivots and final solitary column with entries 0,±2 (32 nonzero entries in the indicated elimination). Therefore its nonzero Smith factors are 54 ones and one two; rank 55 gives injectivity on C3. If T=∂W for an integral flag 3-chain, injectivity would force Z=2W, impossible since each coefficient in Z is one. Appending T as a 56th column gives all 55 unit pivots, which is another integral check of saturation. The flag d2 rank is 45, hence H2(flag)=Z^10⊕Z/2. This agrees with [Govc Proposition 3.4](https://arxiv.org/pdf/2006.05333#page=15), and the chain T explicitly displays the torsion.

## 3. New integral filling in the actual path complex

The same T is a *boundary* in standard regular GLMY path homology, with an explicit, translation-invariant 3-chain. Write the following 12 allowed path orbit representatives with coefficients ±1, and take the sum of their translation norms:

    +(0,1,4,7)  -(0,1,4,9)
    -(0,1,5,6)  +(0,1,5,9)
    -(0,1,6,7)  +(0,1,6,4)
    -(0,3,4,7)  +(0,3,4,8)
    +(0,3,6,7)  -(0,3,6,4)
    +(0,3,1,4)  -(0,3,1,6).

Call this W. Each path uses allowed arcs; direct integer evaluation of its alternating boundary cancels every forbidden 2-face and leaves exactly T. Thus W∈Ω3 and ∂W=T, with 132 terms before taking the boundary. It is not a flag chain: nontransitive allowed paths are precisely the additional resource. The certificate was found by unit-pivot elimination on the translation-compressed 75×125 raw constraint-plus-boundary matrix (64 pivots); expansion onto named vertices was independently checked coefficient by coefficient. Hence the explicit flag torsion class dies integrally, not merely in a field or after a scalar rescaling.

The independent stacked rank check with ordinary regular (nonconsecutive repeats allowed) paths gives:

| p | flag rank d2 | flag rank d3 | flag H2 dim | path dim Ω2 | forbidden rank Ω3 | stacked rank | path H2 dim |
|---:|---:|---:|---:|---:|---:|---:|---:|
|2|45|54|11|220|539|714|0|
|3|45|55|10|220|539|714|0|
|5|45|55|10|220|539|714|0|
|7|45|55|10|220|539|714|0|

There are 275 allowed 2-paths and 1375 allowed 3-paths. The forbidden constraint matrix on 3-paths has at most two nonzero entries per column, with opposite signs, because only deletions of interior positions can be forbidden and regular consecutive repeats are discarded. It is an incidence matrix with possibly one row removed, so integral kernels commute with field reduction. Thus the ranks correctly compute Ω3 and its boundary image by rank(stack)-rank(forbidden). In particular no 2-torsion remains in degree two of the path complex and its rational beta2 is zero. We have not tested all possible odd torsion or higher dimensions here.

Exact reproduction of the named chain identities and Smith calculation:
```javascript
let n=11,S=[1,3,4,5,9],arc=(i,j)=>S.includes((j-i+n)%n),C=[],D=[],I=new Map;
for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(arc(a,b))
 for(let c=0;c<n;c++)if(arc(a,c)&&arc(b,c)){I.set([a,b,c].join(),C.length);C.push([a,b,c])}
for(let t of C)for(let d=0;d<n;d++)if(t.every(i=>arc(i,d)))D.push([...t,d]);
let M=Array.from({length:C.length},()=>Array(D.length).fill(0n));
for(let j=0;j<D.length;j++)for(let i=0;i<4;i++)M[I.get(D[j].filter((_,x)=>x!==i).join())][j]+=i%2?-1n:1n;
let T=M.map(row=>row.reduce((a,b)=>a+b,0n)/2n);
if(T.some((t,i)=>2n*t!==M[i].reduce((a,b)=>a+b,0n)))throw Error("not even");
const W=[[[0,1,4,7],"1"],[[0,1,4,9],"-1"],[[0,1,5,6],"-1"],[[0,1,5,9],"1"],[[0,1,6,7],"-1"],[[0,1,6,4],"1"],[[0,3,4,7],"-1"],[[0,3,4,8],"1"],[[0,3,6,7],"1"],[[0,3,6,4],"-1"],[[0,3,1,4],"1"],[[0,3,1,6],"-1"]];
let bd=new Map;
for(let[q,c]of W)for(let s=0;s<n;s++){
 let w=q.map(x=>(x+s)%n);
 if(w.some((x,i)=>i&&!arc(w[i-1],x)))throw Error("path");
 for(let j=0;j<4;j++){
   let p=w.filter((_,i)=>i!==j);if(p[0]===p[1]||p[1]===p[2])continue;
   let k=p.join();bd.set(k,(bd.get(k)||0n)+BigInt(c)*(j%2?-1n:1n));
 }
}
for(let k of new Set([...I.keys(),...bd.keys()]))if((bd.get(k)||0n)!==(T[I.get(k)]||0n))throw Error("filling");
function units(A){
 let M=A.map(x=>x.slice()),r=0;
 for(;r<Math.min(M.length,M[0].length);r++){
  let hit=null;for(let i=r;i<M.length&&!hit;i++)for(let j=r;j<M[0].length;j++)if(M[i][j]===1n||M[i][j]===-1n){hit=[i,j];break}
  if(!hit)break;let[i,j]=hit;[M[i],M[r]]=[M[r],M[i]];for(let row of M)[row[j],row[r]]=[row[r],row[j]];
  if(M[r][r]===-1n)M[r]=M[r].map(x=>-x);
  for(let i=r+1;i<M.length;i++)if(M[i][r]){let a=M[i][r];for(let j=r;j<M[0].length;j++)M[i][j]-=a*M[r][j]}
  for(let j=r+1;j<M[0].length;j++)if(M[r][j]){let a=M[r][j];for(let i=r;i<M.length;i++)M[i][j]-=a*M[i][r]}
 }
 return {r,rem:M.slice(r).map(row=>row.slice(r).map(String)).filter(row=>row.some(x=>x!=="0"))}
}
let a=units(M),b=units(M.map((row,i)=>[...row,T[i]]));
if(a.r!==54||a.rem.length!==32||a.rem.some(x=>Math.abs(+x[0])!==2)||b.r!==55||b.rem.length)throw Error("Smith");
```

## 4. Exact arithmetic torsion unrelated to the H2 class: the Cayley lattice

For odd prime p and m=(p-1)/2, the formal law F(x,y)=(x+y)/(1+xy) indeed has the odd multiplication formula

    [p](x)=x T_p(x²)/sum_{k=0}^m binom(p,2k)x^(2k),
    T_p(u)=sum_{k=0}^m binom(p,2k+1) u^k.

T_p is monic and Eisenstein at p, hence irreducible over the rationals. At odd primes the formal law is changed to the multiplicative group by (1+x)/(1-x); modulo p the multiplication series begins x^p. In characteristic 2 the coordinate x/(1+x) makes the law additive, so [2]=0; the parity of H does not follow from this arithmetic change of variable.

For primitive pth root ζ let X=ζ+ζ^(-1). The roots u of T_p are the m distinct conjugates of U=(X-2)/(X+2), i.e. ((ζ-1)/(ζ+1))². Write V=1/(X+2), so U=1-4V. The product over the m conjugates of (X+2) equals Φ_p(-1)=1. Hence X+2 is a unit in Z[X], its inverse V is in Z[X], and likewise X=V^(-1)-2 belongs to Z[V] since V is a unit with monic minimal polynomial and constant ±1. Thus Z[V]=Z[X]. The integral basis 1,V,...,V^(m-1) spans this order. By binomial change of basis the additive subgroup Z[U]=Z[4V] is exactly spanned by 1,4V,...,4^(m-1)V^(m-1), as U=1-4V and 4V=1-U. Therefore the inclusion has the exact Smith staircase

    Z[X]/Z[U] ≅ direct_sum_(j=1..m-1) Z/(4^j),
    index = 4^(m(m-1)/2).

The lattice quotient is entirely dyadic, not p-torsion! The discriminant is

    disc(T_p)=2^[2m(m-1)] p^(m-1).

For completeness the full cyclotomic root discriminant has magnitude p^(p-2), from evaluating Φ'_p at its roots. Group conjugate pairs: its magnitude equals disc(minpoly X)^2 times Π(4-X_i²). The latter equals Φ_p(1)Φ_p(-1)=p; hence disc X=p^(m-1). The Cayley difference U_i-U_j=4(X_i-X_j)/[(X_i+2)(X_j+2)] has denominator product 1, so the stated discriminant also follows directly by Vandermonde. At p=7 the arithmetic quotient is Z/4 ⊕ Z/16 and discriminant=200704. Neither the p-adic Eisenstein polynomial nor this dyadic lattice proves the impossibility of H=7 or H=21; their equality to binomial coefficients is a separate numerical observation. In particular it cannot establish the archive's proposed equivalence with homological torsion.

## 5. Bridges

The [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872) now has an integral basis change with a real index. The [May Lean axiom audit](https://github.com/eliottcassidy2000/math/blob/fba5cf2ee62d43d7e851127ce334785508826df9/04-computation/lean/TournamentH7/KNOWN_ISSUES.md) distinguishes the actual chain convention and proof assumptions. The [affine diagonal quotient](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9) and [relative inclusion rank warning](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece) motivate checking the actual chain map: a nonzero homology class in one model need not survive in another. The next target is an exact criterion for when higher-dimensional flag torsion survives full path homology, starting with the remaining higher torsion examples in Govc's catalogue. The equality of formal group coefficients and forbidden Hamilton values remains unexplained, not established by this work.
