# Moore square-shift Smith group and its canonical isotropic half

Transfer 615/5413, index 351, [Opus March 14 S80](https://github.com/eliottcassidy2000/math/commit/ff46105d599338e488e6d3a91254a1cb08b985b1). The archived Petersen identity f(A)=8I−6A+J, f(z)=(z−2)(z−3), is exact. It extends to every diameter-two Moore graph in a stronger form, including a paired integral structure that is not determined just by the real spectrum.

## Integral decomposition

Let A be the adjacency of a degree-d diameter-two Moore graph, n=d²+1, Λ the sum-zero integer lattice, L=dI−A, B=L−I. The Moore equation gives
A²+A=(d−1)I+J,
B=A²−J,
M=L B=(d²−1)I−2dA+J=(A−dI)(A−(d−1)I).
For d=3, M is precisely the source polynomial. B is invertible over Q, since it is −1 on the constant vector and A² on Λ_Q (A is nonsingular there). Write K(L)=Λ/LZ^n, K(M)=Λ/MZ^n, G(B)=Z^n/BZ^n. As sum(Bz)=−sum(z), G(B)≅Λ/BΛ. Hence G(B)≅Λ/A²Λ.

**Canonical splitting** K(M)≅K(L)⊕G(B), realized by x↦Bx and y↦Ly on representatives in Λ.
For x∈Λ, if Bx=Mz then x=Lz, proving injectivity of the first map. If Ly=Mz, y−Bz is a constant integer vector, which is in BZ^n since B1=−1, proving injection of the second. More directly the natural map to the two quotient groups sends Bx to (−x,0) and Ly to (0,y), because B=L−I. Thus the sum is direct and surjective (x=Lx−Bx). There is also a free Z in the full cokernel of M.

## The square shift has a canonical metabolic pairing

The usual symmetric rational linking pairing on G(B) is x^T B^−1 y mod Z, perfect by invertibility on the full unimodular lattice. On Λ, B^−1=A^−2. The natural subgroup H=AΛ/A²Λ≅Λ/AΛ is isotropic: pair Au,Av to obtain u^T v, an integer. Its order is |det(A|Λ_Q)|, exactly the square root of |G(B)|. Hence it equals its own orthogonal complement. This is a canonical metabolizer (an isotropic subgroup of half order in the discriminant pairing), *not* a splitting into two copies of H. Indeed the actual extension is usually nonsplit, as the Smith calculation below shows.

There is a stronger orthogonal decomposition on K(M) using the linking forms defined by the inverse on the rational sum-zero space. For Bx,By the pairing is x^T L^−1 B y ≡ −x^T L^−1y. For Lu,Lv it is u^T B^−1L v ≡ u^T B^−1v. The cross term is x^T u ≡0. Thus the K(L) pairing appears with negative sign and the G(B) pairing with positive sign. The same Bezout decomposition works for any symmetric graph Laplacian with B=L−I invertible; the square and metabolizer here are Moore-specific.

## Exact factors

For d≥3 in the Moore list let s satisfying d=s²+s+1; the two adjacency eigenvalues on Λ are s,−(s+1), of multiplicities f,g. Hence B|Λ has eigenvalues s²,(s+1)². The primes dividing these two numbers are disjoint. At a prime dividing either one, the two eigenvalues are distinct modulo p, so the spectral idempotents split Λ⊗Z_p integrally. (Their scalar denominator s²−(s+1)²=−(2s+1) is a p-unit.) No other prime divides the determinant, so
G(B) ≅ (Z/s²)^f ⊕ (Z/(s+1)²)^g,
H ≅ (Z/s)^f ⊕ (Z/(s+1))^g.
For d=2 the restriction of A has polynomial x²+x−1, determinant a unit, so G(B)=0.

| degree | f,g | G(B) | H |
|---|---|---|---|
|2| irrational eigenpair, multiplicity2 each |0|0|
|3|5,4|(Z/4)^4|(Z/2)^4|
|7|28,21|(Z/4)^28 ⊕ (Z/9)^21|(Z/2)^28 ⊕ (Z/3)^21|
|57 conditional|1729,1520|(Z/49)^1729 ⊕ (Z/64)^1520|(Z/7)^1729 ⊕ (Z/8)^1520|

The degree57 result is conditional, and does not solve the unresolved 5-primary Laplacian ambiguity in [Ducey's critical-group theorem](https://arxiv.org/abs/1509.00327). In fact G(B) contributes no 5-primary group at degree57. It contributes a canonical square-shift discriminant factor at 2 and 7. The 7-sector is notably absent from the ordinary Moore57 critical group (L eigenvalues 50,65). At d=3, K(L)=(Z/2)^4⊕(Z/5)^3; hence M has Smith diagonal 1,2,2,2,2,4,20,20,20,0. At d=7, independent exact local elimination below gives K(L)=(Z/2)^20⊕(Z/5)^9⊕(Z/25)^19; adjoining the displayed B factors gives the full M group.

## Exact control on three existing graphs

Constructed C5, KG(5,2), and the Hoffman–Singleton graph using five pentagons and five pentagrams (cross-edges between (a,x) and (b,y) when y=x+ab mod5). Checked all matrix entries in the Moore identity and modular Smith forms of L,B,M over Z/p⁴ for p=2,3,5. Here v=4 means zero mod p⁴, and is the known single free direction for L/M. Listed only nonunit elementary factors:

- C5: L and M at5 have one factor5, B trivial.
- Petersen: L 2^1 four, 5^1 three; B 2^2 four; M the union.
- Hoffman–Singleton: L 2^1 twenty, 5^1 nine, 5^2 nineteen; B 2^2 twenty-eight, 3^2 twenty-one; M the union.

No prime factors omitted: determinant on the Moore nontrivial eigenvalues accounts for all prime divisors.

Replay (modular elimination avoids integer coefficient blowup):
```js
function vp(x,p,k){let v=0;while(v<k&&x%p===0){v++;x/=p}return v}
function smithLocal(M,p,K){
 let N=p**K,mod=x=>((x%N)+N)%N,a=M.map(r=>r.map(mod)),n=a.length,out=[];
 for(let k=0;k<n;k++){
  let v=K,ii=k,jj=k;
  for(let i=k;i<n;i++)for(let j=k;j<n;j++){let w=vp(a[i][j],p,K);if(w<v){v=w;ii=i;jj=j}}
  if(v===K){out.push(...Array(n-k).fill(K));break}
  [a[k],a[ii]]=[a[ii],a[k]];
  for(let r=0;r<n;r++)[a[r][k],a[r][jj]]=[a[r][jj],a[r][k]];
  let pv=p**v,base=a[k][k]/pv,Nv=N/pv,inv=1;
  while((base*inv)%Nv!==1)inv++;
  for(let i=k+1;i<n;i++){
   let q=mod((a[i][k]/pv)*inv)%Nv;
   for(let j=k;j<n;j++)a[i][j]=mod(a[i][j]-q*a[k][j]);
  }
  out.push(v);
 }
 let h={};for(let v of out)h[v]=(h[v]||0)+1;return h;
}
function matrix(n,adj){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i!==j&&adj(i,j))))}
let P=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)P.push([i,j]);
let graphs=[
 matrix(5,(i,j)=>[1,4].includes((i-j+5)%5)),
 matrix(10,(i,j)=>P[i].every(x=>!P[j].includes(x))),
 matrix(50,(i,j)=>{
  if(i>j)[i,j]=[j,i];let a=Math.floor(i/5),b=Math.floor(j/5),x=i%5,y=j%5;
  if(a===b)return a<5?[1,4].includes((x-y+5)%5):[2,3].includes((x-y+5)%5);
  if(a<5&&b>=5)return (x+a*(b-5))%5===y;return false
 })
];
for(let A of graphs){
 let n=A.length,d=A[0].reduce((s,x)=>s+x),L=A.map((r,i)=>r.map((x,j)=>d*(i===j)-x)),
 B=L.map((r,i)=>r.map((x,j)=>x-(i===j))),M=A.map((r,i)=>r.map((x,j)=>(d*d-1)*(i===j)-2*d*x+1));
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  let v=A[i].reduce((s,x,k)=>s+x*A[k][j],0);
  if(v!==(d-1)*(i===j)-A[i][j]+1)throw Error('Moore');
 }
 for(let p of [2,3,5])console.log(n,p,smithLocal(L,p,4),smithLocal(B,p,4),smithLocal(M,p,4));
}
```

## Crosswalk and audit

- [Binary edge-grid form controls two odd-prime ranks](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/research/weil-moore57-binary-form-odd-prime-rank-parity.md): conditional Moore57 marked edge lattices have different discriminant data. The square-shift theorem concerns the full vertex lattice; the isotropic subgroup is explicit without an edge-root choice.
- [Fermat 27/125 cyclic-affine integral channels](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/research/fermat-27-125-cyclic-affine-moore-integral-channels.md): coprime p-local eigenprojections differ from ramified cyclotomic joins. Here coprime squared eigenvalues isolate every prime.
- [Folded odd-cycle spectral lattice](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/research/hadamard-folded-odd-cycle-prime-divisibility-spectral-lattice.md): polynomial root and integral Smith data play distinct roles. Our lattice split lifts the exact scalar polynomial identity.
- Peer [conditional Moore change-cover 300](https://github.com/eliottcassidy2000/each-problem/commit/4d6c17a6be4f68cd582181e246e05b8ea6eca560) exploits the same Moore equation but not this discriminant pairing. A next test is how an edge-cover comparison acts on the canonical metabolizer.
- S80's algebraic norm f(ω)=5−6ω, |norm|91 is correct. The old forbidden ladder 7·3^k is not universal (63 already attained, per earlier archive); the independence-polynomial identity for an abstract conflict graph is not a Hamilton nonrealizability theorem. E8 theta coefficient is 240σ3, not σ3 alone. Other small coincidences do not imply a category equivalence.

No degree57 existence or nonexistence claim.
