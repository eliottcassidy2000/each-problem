# Concurrent Petersen six-line quotient: the nine splitting conics supply no new 3-local direction

30 Dec 2026. Based on [the explicit square quotient](https://github.com/eliottcassidy2000/each-problem/commit/bdb21b25caf168345e6c5f0132e2c68cdab1e6d2) and [the rank-19 gluing criterion](https://github.com/eliottcassidy2000/each-problem/commit/221955f03d71e33d3a0ee698627363531599dc67). The six-line double plane has three coordinate branch lines and three G-lines, all pairwise crossing with no triple intersections. This tests a particular complete bank of conics through six branch nodes, not all possible algebraic cycles.

## Exact conic bank

Label coordinate lines 0,1,2 and G-lines 3,4,5 in the ordered cross-product construction of Euclid's explicit quotient, over Q(s,w), s²+10s+64=w²+w+1=0. Among all subsets of six of the 15 intersection nodes having exactly two nodes on every branch line, precisely twelve have a conic through them. The following nine are smooth; the other three are the unions of pairs of the three marked Q-lines. The table's coefficient order is X²,Y²,Z²,XY,XZ,YZ. All coefficients are for the integral cofactor representative specified by the replay, reduced at s=36,w=6 mod43. The nonzero coefficient and scaled symmetric-matrix determinant certify a smooth characteristic-zero conic. Last columns record the indices of Q-lines sharing one branch node and the signs at their other (unbranched) meetings, after choosing either sheet of the conic; changing sheet negates both signs.

| Node bank | mod43 coefficients | Q-lines | relative signs |
|---|---|---|---|
| 01 02 13 24 35 45 | 6,0,0,22,29,22 | 0,1 | −,− |
| 01 02 14 25 34 35 | 16,0,0,14,6,4 | 1,2 | −,− |
| 01 02 15 23 34 45 | 15,0,0,3,32,18 | 0,2 | −,− |
| 01 03 12 25 34 45 | 0,29,0,27,18,20 | 0,1 | −,− |
| 01 04 12 23 35 45 | 0,7,0,35,17,10 | 1,2 | +,+ |
| 01 05 12 24 34 35 | 0,42,0,31,25,25 | 0,2 | +,+ |
| 02 03 12 14 35 45 | 0,0,33,19,2,7 | 0,2 | −,− |
| 02 04 12 15 34 35 | 0,0,37,10,16,13 | 0,1 | −,− |
| 02 05 12 13 34 45 | 0,0,2,36,36,24 | 1,2 | +,+ |

In particular on every conic the two named signs are equal. The exact characteristic-zero vanishing of each six-by-six conic evaluation determinant, rather than merely a congruence at several primes, is important.

## Why this does not create a new Picard direction

On the resolved six-line double cover let H be the pullback of a line, E_P the fifteen exceptional (-2)-curves. Let L_i^+,L_i^- be the two lifts of Q_i, with the + sheet specified by W=c0 XYZ. For the three branch nodes P on Q_i the total pullback of Q_i is L_i^++L_i^-+Σ_P E_P. Set A_i=L_i^+−L_i^-. Then H A_i=E_P A_i=0, A_i²=-4, A_i A_j=2 for i≠j, and ΣA_i=0. These follow from the three disjoint marked node triples and the single same-sheet unbranched intersection of each Q-pair (the distinct-sheet intersections are zero); the relation also follows from the square-zero sum orthogonal to H and the Hodge index theorem.

A smooth conic S in the table meets each branch line in precisely the two distinct named nodes; no tangencies occur because there are already two distinct intersections. Accordingly the branch equation restricted to S has an even divisor, and the cover splits geometrically into two rational curves S^+,S^-. Their difference B=S^+−S^- equals 2S^+−2H+Σ_{P∈S}E_P. It has B²=-4 and is orthogonal to H and every E_P, by the degree-two projection and adjunction.

If S and Q_i share exactly one node, they have exactly one other intersection, unbranched; the modular replay verifies it is distinct, and hence the two strict lifts over the common node meet the exception at distinct tangent sites. Thus B A_i=+2 for an equal-sheet residual intersection and -2 for an opposite-sheet residual intersection. The table gives equal signs on the two shared-one labels i,j; hence B has pairing (2,2,-4) with A_i,A_j,A_k, or its negative, since ΣA=0. This is exactly the pairing of -A_k or A_k. The A2 Gram determinant is nonzero, and B²=A_k²=-4. Therefore B−(±A_k) has square zero and is orthogonal to H; Hodge index makes it zero in NS⊗Q. Indeed NS of a K3 is torsion free and the equality is integral. In particular 2S^+=2H−ΣE_P±A_k. Every one of the nine lifts belongs to the old lattice after inverting 2 and contributes no new direction or 3-primary gluing.

The same-sheet comparison mod43 is valid in characteristic zero: the shared-node and residual simple intersections specialize distinctly, and the ratio of the two lift values over the residual meeting is ±1 in any good lift field, with distinct reductions in odd characteristic. A simultaneous sign change of the conic sheet changes both signs, not their equality.

This does not decide whether Picard rank is 18 or 19. It rules out this natural nine-conic bank as the missing 3-local seam.

## Replay
Exact integer polynomial arithmetic (four basis entries) reducing only s²=-10s-64 and w²=-w-1:
```js
const Z=[0n,0n,0n,0n],one=[1n,0n,0n,0n],s=[0n,1n,0n,0n],w=[0n,0n,1n,0n];
const add=(a,b)=>a.map((x,i)=>x+b[i]),sc=(a,n)=>a.map(x=>x*BigInt(n)),sub=(a,b)=>add(a,sc(b,-1)),zero=a=>a.every(x=>x===0n);
function mul(a,b){let M=Array.from({length:3},()=>Array(3).fill(0n));for(let i=0;i<4;i++)for(let j=0;j<4;j++)M[(i%2)+(j%2)][(i>>1)+(j>>1)]+=a[i]*b[j];for(let j=0;j<3;j++){M[0][j]-=64n*M[2][j];M[1][j]-=10n*M[2][j]}for(let i=0;i<2;i++){M[i][0]-=M[i][2];M[i][1]-=M[i][2]}return [M[0][0],M[1][0],M[0][1],M[1][1]]}
const r=e=>[one,w,sc(add(one,w),-1)][(e%3+3)%3];
const C=[[null,0,1,2,0],[0,null,2,1,0],[1,2,null,0,0],[2,1,0,null,0],[0,0,0,0,null]],sg=[[1,1,-1,-1],[1,-1,1,-1],[1,-1,-1,1]];
const V=[];for(let j=1;j<5;j++){let a=[];for(let z=0;z<3;z++){const X=Array.from({length:5},(_,i)=>i===j?mul(s,r(z)):sc(r(-C[i][j]-z),4));const ww=X.slice(1).map((x,i)=>mul(x,r(C[0][i+1])));let f=sg.map(sg=>ww.reduce((v,x,i)=>add(v,sc(x,sg[i])),Z));a.push(f)}V.push(a)}
const cross=(a,b)=>a.map((_,i)=>sub(mul(a[(i+1)%3],b[(i+2)%3]),mul(a[(i+2)%3],b[(i+1)%3]))),dot=(a,b)=>a.reduce((r,x,i)=>add(r,mul(x,b[i])),Z);
const U=V[0].map(f=>f.map(x=>mul(x,x))),L=U.map((x,i)=>cross(x,U[(i+1)%3]));
const S2=mul(s,s),S3=mul(s,S2),A=sc(S2,-48),B=mul(s,sub(S3,sc(one,256))),D=sc(sub(sc(one,1024),S3),4);
const q=Array.from({length:3},(_,k)=>[1,2,0].map(j=>add(add(mul(A,r(j)),mul(B,r(k-j))),mul(D,r(-k)))));
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;function reduce(row){let g=row.flat().reduce(gcd,0n);return g?row.map(a=>a.map(x=>x/g)):row}
const lines=[[one,Z,Z],[Z,one,Z],[Z,Z,one],...L.map(reduce)];
function det(A){if(A.length===1)return A[0][0];return A[0].reduce((s,x,j)=>add(s,sc(mul(x,det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)))),(-1)**j)),Z)}
let nodes=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)nodes.push({i,j,v:reduce(cross(lines[i],lines[j]))});
function mons([x,y,z]){return [mul(x,x),mul(y,y),mul(z,z),mul(x,y),mul(x,z),mul(y,z)]}
const M=nodes.map(n=>reduce(mons(n.v)));
let sols=[];function walk(i,ids,deg){if(ids.length===6){if(deg.some(d=>d!==2))return;let rows=ids.map(i=>M[i]),d=det(rows);if(!zero(d))return;let co=reduce(rows[0].map((_,k)=>sc(det(rows.slice(0,5).map(row=>row.filter((_,j)=>j!==k))),(-1)**k)));if(co.every(zero))return;sols.push({ids,edges:ids.map(i=>[nodes[i].i,nodes[i].j].join("")),co,shared:q.map(l=>ids.filter(i=>zero(dot(l,nodes[i].v))).length)});return;}for(let j=i;j<nodes.length;j++){let {i:a,j:b}=nodes[j];if(deg[a]===2||deg[b]===2)continue;deg[a]++;deg[b]++;walk(j+1,[...ids,j],deg);deg[a]--;deg[b]--}}
walk(0,[],Array(6).fill(0));
console.log(sols.map(x=>({edges:x.edges, shared:x.shared, coefficient:x.co.map(a=>a.map(String))})));
```
At the prime s=36,w=6 mod43 the branch lines are (22,13,6),(36,3,35),(38,1,18) and Q-lines (33,35,36),(13,6,27),(1,26,38). Normalize branch polynomial as 21 XYZ times the product of those three G-lines, and compute c0=16+2(s/4)^3 mod43. For each six-node bank, take a cubic h in the kernel of the six evaluation rows on the ten degree-three monomials; choose it not divisible by the conic (evaluate at any point of the conic outside the branch). Its restriction vanishes at the six nodes, so (XYZ·21∏G)/h² on the conic is a nonzero constant. Choose either square root of that constant. Evaluate (sqrt(constant)·h)/(c0XYZ) at the other point of each of the two named Q-lines. This yields the signs in the table. For independent replay the residual points are:
01 02 13 24 35 45: 8,16,1 ; 25,13,1
01 02 14 25 34 35: 3,32,1 ; 6,38,1
01 02 15 23 34 45: 2,2,1 ; 14,41,1
01 03 12 25 34 45: 39,31,1 ; 17,16,1
01 04 12 23 35 45: 21,36,1 ; 22,1,1
01 05 12 24 34 35: 10,35,1 ; 35,22,1
02 03 12 14 35 45: 35,36,1 ; 25,29,1
02 04 12 15 34 35: 6,40,1 ; 1,22,1
02 05 12 13 34 45: 2,27,1 ; 16,31,1

Three archive lenses: [two-coordinate Smith correction](https://github.com/eliottcassidy2000/math/commit/88da33f4e3fc79ff1374736cbf799e5aee211cdb) (retain the joint lattice), [eight-plane residual lattice](https://github.com/eliottcassidy2000/math/commit/d1ff9692381ea4256907ec267302640cf5456ffc) (a new geometric carrier need not add a class), and [rank-one cofactor support](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/frozen-cofactor-hypergraphs-one-odd-prime-per-edge.md) (the named seam, not an aggregate).
