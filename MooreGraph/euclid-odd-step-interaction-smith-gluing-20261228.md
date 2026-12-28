# Odd-step interaction graph: exact integral two-factor gluing law

Corpus pass 69, chunk 0. A separation-by-three relation and a nearest-neighbor relation can be modeled by independent cyclic shifts. The mathematical model below is explicit; it makes no claims about empirical developmental interactions. It connects the degree-two cycle to a parity-marked two-channel degree-four graph, and distinguishes real spectral overlap from the integral mixed register.

## Theorem

Let m,h be positive integers. On Z^m let S be the cyclic shift, and set B=(I+S^h)(I+S^(h+1)). Put d=gcd(m,h), e=gcd(m,h+1), u=m/d, v=m/e. Then

| condition | coker B |
|---|---|
| m odd (both u,v odd) | Z/4 ⊕ (Z/2)^(d+e−2) |
| u,v even | Z^(d+e) |
| u even, v odd | Z^d ⊕ (Z/2)^(e−1) |
| u odd, v even | Z^e ⊕ (Z/2)^(d−1) |

The case both u,v odd cannot occur for even m, since h,h+1 are consecutive. The corresponding Smith factors are these torsion factors, rank-many zeros for the free summands, and 1s filling the remaining positions.

On the cycle with 2m vertices, connect each vertex to offsets ±1,±(2h+1). When 1<2h+1<m these four directions are distinct, giving the simple 4-regular graph. In other cases retain multiplicities for the matrix interpretation. With even and odd vertices ordered separately, its adjacency matrix is [0,C; C^T,0] with C a shift times B or its transpose: from even 2i the odd indices are i,i−1,i+h,i−h−1. Shifting by h+1 gives exponents 0,h,h+1,2h+1. Thus the adjacency cokernel consists of two copies of the tabulated group. This is not the Laplacian critical group.

In particular h=1, the exact steps 1 and 3:

- m odd: coker adjacency is (Z/4)^2, determinant absolute value 16.
- m=2 mod 4: Z² ⊕ (Z/2)^2.
- 4 divides m: Z^6, with no torsion.

At 8 sites (m=4), the graph is K4,4 and has exactly six zero Smith factors; at 10 sites (m=5) it is K5,5 minus a perfect matching, with two factors 4. At 6 sites the multigraph convention matters (the offsets +3 and −3 coincide); do not identify it with the simple K3,3 adjacency when applying the formula.

## Proof: the two signs share exactly one dyadic residue

Work over Z[x], f=1+x^h and g=1+x^(h+1). Since g−xf=1−x and f(1)=2, the ideal (f,g) is precisely (1−x,2). In particular f,g are coprime over Q. They are monic, so (f)∩(g)=(fg), by divisibility in Q[x] followed by monic integral division. The integral Chinese remainder sequence is
```
0 → Z[x]/(fg) → Z[x]/(f) ⊕ Z[x]/(g) → F2 → 0
```
where the final map is the difference of evaluations at x=1 modulo 2. Both cyclic factors retain this one common bit even though their rational root sets are disjoint.

Apply multiplication by q=x^m−1 to this exact sequence. On F2 it is zero. Write C_f=Z[x]/(f,q), C_g similarly, and C=Z[x]/(fg,q)=coker B. The snake lemma gives
```
ker(q|R_f) ⊕ ker(q|R_g) → F2 → C → C_f⊕C_g → F2 → 0.
```

Compute C_f instead in the m-cycle: f imposes e_(i+h)=−e_i. There are d independent orbits of length u, each is a free Z if u is even and Z/2 if u is odd. The map to F2 sends each orbit generator to 1. Similarly C_g has e orbits of length v.

To compute the leftmost arrow, represent R_f on its h monomial basis with x^h=−1. Multiplication by x^m acts as a signed permutation with d orbits of length h/d, and total sign (−1)^u on each orbit. If u is odd there is no fixed vector. If u is even, each orbit has one primitive signed invariant sum, with evaluation at x=1 mod 2 equal to h/d mod 2. This is 1 since gcd(h/d,u)=1 and u is even. Therefore the leftmost arrow is onto iff at least one of u,v is even.

If either is even, C is exactly the kernel of the final parity map on C_f⊕C_g. Two free factors give a free sublattice of index two with unchanged rank. One free factor and one elementary 2-torsion factor give unchanged free rank and exactly one fewer elementary torsion factor: a torsion element in that kernel is precisely a vector in the torsion factor of even parity. The structure theorem for finitely generated abelian groups gives the displayed split group.

If both u,v are odd, C fits into 0→F2→C→(F2)^(d+e−1)→0. Thus all torsion exponents divide 4 and there is at most one cyclic factor of order 4 (doubling lands in a single binary line). Evaluation x=1 modulo 4 is a surjection C→Z/4, since fg(1)=4 and q(1)=0. So there is exactly one such factor and the order of C is 2^(d+e). This proves the first row. In particular the joint read really can have a fourth-order lift of two binary reads, not just two separate rank losses.

## Spectral and graph interpretation

On the 2m cycle, with angular frequency θ, the eigenvalue is 2cos θ+2cos((2h+1)θ)=4cos(hθ)cos((h+1)θ). This explains the two zero-mode sets but is not by itself a Smith calculation. The special four-way overlap at m odd has no rational nullspace at all, yet a binary mixed torsion line still lifts to order four in each bipartite block. Conversely at h=1, 4|m, the six-dimensional rational kernel has no torsion. The full graph has minimum degree four rather than the degree-three Petersen rail; avoid treating either the eight-site K4,4 or ten-site crown as a diameter-two cubic Moore graph.

The three-step and one-step shifts do not enforce privileged real-world interactions. They define an abstract graph with exact integer gluing. The distinction also matters for the all-18-agent mathematical coordination graph: a count or parity partition of available messages cannot supply the joint adjacency operator.

## Independent Smith replay

All 2500 (m,h) pairs with 1≤m,h≤50 were checked by integer Smith elimination; 1250 odd-m cases, 406 both-even-orbit cases, 844 mixed cases. Multiplicities are included in B, so small cyclic coincidences are not silently deleted.

```js
function smith(M){let A=M.map(r=>r.map(BigInt)), n=A.length,res=[];const swapR=(i,j)=>{[A[i],A[j]]=[A[j],A[i]]};const swapC=(i,j)=>{for(let r of A)[r[i],r[j]]=[r[j],r[i]]};for(let k=0;k<n;k++){let pos;for(let i=k;i<n&&!pos;i++)for(let j=k;j<n;j++)if(A[i][j]){pos=[i,j];break}if(!pos){while(res.length<n)res.push(0);break}swapR(k,pos[0]);swapC(k,pos[1]);while(true){let changed=false;for(let i=k+1;i<n;i++)if(A[i][k]){let q=A[i][k]/A[k][k];for(let j=k;j<n;j++)A[i][j]-=q*A[k][j];if(A[i][k])swapR(k,i);changed=true;break}if(changed)continue;for(let j=k+1;j<n;j++)if(A[k][j]){let q=A[k][j]/A[k][k];for(let i=k;i<n;i++)A[i][j]-=q*A[i][k];if(A[k][j])swapC(k,j);changed=true;break}if(changed)continue;let bad=-1;for(let i=k+1;i<n&&bad<0;i++)for(let j=k+1;j<n;j++)if(A[i][j]%A[k][k]){bad=i;break}if(bad<0)break;for(let j=k;j<n;j++)A[k][j]+=A[bad][j]}res.push(Number(A[k][k]<0n?-A[k][k]:A[k][k]))}return res}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let checks=0;
for(let m=1;m<=50;m++)for(let h=1;h<=50;h++){
  let M=Array.from({length:m},()=>Array(m).fill(0));
  for(let i=0;i<m;i++)for(let d of [0,h,h+1,2*h+1])M[(i+d)%m][i]++;
  let S=smith(M),d=gcd(m,h),e=gcd(m,h+1),u=m/d%2,v=m/e%2,rank=0,two=0,four=0;
  if(u&&v){four=1;two=d+e-2}
  else if(!u&&!v){rank=d+e}
  else{rank=u?e:d;two=(u?d:e)-1}
  let exp=[...Array(m-rank-two-four).fill(1),...Array(two).fill(2),...Array(four).fill(4),...Array(rank).fill(0)];
  if(S.join()!=exp.join())throw Error(JSON.stringify({m,h,S,exp}));
  checks++;
}
if(checks!==2500)throw Error(checks);
```

## Source lenses and next questions

- [Hardy's integral gluing atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md), particularly integral.deep-periods and integral.kummer-sign-bit: preserve the finite Smith tower and sign line, not only rank.
- [Half-trace Petersen gluing](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/half_trace_pythagorean_petersen_gluing_20261209.md): the new mod-2 evaluation is likewise a shared residue, but here it comes from a commutative two-factor ideal rather than an anticommuting lattice.
- [Fermat doubling Bott clock](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/fermat_bott_doubling_gaussian_petersen_spin_20261209.md): real character matching does not establish integral signed-permutation equivalence.
- [Jacobsthal path vs cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13): the boundary changes which read survives; our cyclic boundary is imposed as x^m−1, not a path truncation.
- [Gauss's marked two-spoke tree count](https://github.com/eliottcassidy2000/each-problem/commit/a1eefc08e0d53efb3756f13f22363edd19641f52) and Lagrange/Euler's arbitrary-matching rigidity show a degree-three route to Petersen with marked local tree counts. The present four-direction graph is a different operation, and its mixed residue is visible only integrally.

Next test: allow arbitrary steps a,b with gcd(a,b)>1, then the overlap ideal may contain an entire higher cyclotomic block rather than one binary residue. A second question is to compute the Laplacian Smith form instead of adjacency; do not infer the spanning-tree group from this calculation. No proof or disproof of Moore57, Collatz, or Fermat-prime count.
