# Transfer 587 — the Petersen polynomial splits integrally, and the Moore57 analogue has one remaining Smith parameter

[Source S80](https://github.com/eliottcassidy2000/math/commit/ff46105d599338e488e6d3a91254a1cb08b985b1) observes that f(A)=A²−5A+6I=8I−6A+J on the Petersen adjacency matrix. This is an exact matrix statement, not an identification of the polynomial's coefficients with Lie data. The atlas [clock versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/README.md) suggests reading the actual integral carriers, beyond the eigenvalues.

## 1. Integral factor split for any integer matrix

Let P=2I−A and Q=3I−A, so P,Q commute and Q−P=I. Their image lattices sum to the full lattice. Their intersection equals im(PQ): if v=Px=Qy then v=(Q−P)v=PQ(x−y). Hence the natural two quotient maps give the exact, equivariant Chinese remainder isomorphism
```
coker f(A) = coker(PQ) ≅ coker(P) ⊕ coker(Q).
```
This works even when a factor is singular. More generally roots differing by a nonunit have a possible obstruction at primes dividing the difference; here the neighboring roots prevent any such gluing defect.

On Petersen, the exact Smith lists are
```
2I−A : 1^6,4^4
3I−A : 1^5,2,10^3,0
f(A) : 1,2^4,4,20^3,0.
```
The last follows by the above split (align primary parts), not just the eigenvalue product. The second is the critical-group result from the [Petersen/K6 lattice transfer](https://github.com/eliottcassidy2000/math/commit/24fb33efd610bc39c68fc12f7d022a7cab329f93); a direct matrix replay is given below.

## 2. Conditional degree-57 Moore ledger

Suppose such a graph exists, with A its 3250×3250 adjacency. Then A²+A−56I=J, A1=57·1, and the nontrivial eigenvalues 7,−8 have multiplicities 1729,1520 (dimension and trace). Write B=A−2I, D=A−3I; signs do not change cokernels. The exact split above still holds.

The determinants have absolute values
```
|det B|=55·5^1729·10^1520,
|det D|=54·4^1729·11^1520.
```
Thus only 2,3,5,11 occur. We can determine every one except the rank of B mod5. The exact primary decomposition of coker f(A) is
```
2 : (Z/2)^1520 ⊕ (Z/4)^1728 ⊕ Z/8
3 : Z/27
5 : (Z/5)^(3247−2t) ⊕ (Z/25)^t ⊕ Z/125
11: (Z/11)^1521,
```
where t=rank_F5(A−2I)−2, so 0<=t<=1623. These are conditional necessary invariants, not a claimed Moore graph construction.

### 2-primary calculation (integral rank-one correction)
Over Z_2 the rational −8 eigenspace splits as an integral direct summand: its root differs by odd integers from both 7 and 57, so the CRT of the monic annihilating polynomials gives an integral projection. On that summand B=−10I yields 1520 factors 2, and D=−11I is invertible. The other summand of rank 1730 has eigenvalues 7,57; B is invertible there because mod2 its eigenvalue is a nonzero scalar plus a nilpotent (its annihilating polynomial reduces to (x−1)^2), or directly from its odd determinant.

On this latter summand, A−7I acts rationally as (57−7)J/3250=J/65, hence D=4I+J/65 integrally over Z_2. Let u be the constant vector, and φ the sum functional. The constant vector is primitive, and φ is surjective on this summand because it vanishes on the −8 summand, while it is surjective on the original coordinate lattice. Also φ(u)=3250 is even. Choose a basis with u first and v second such that φ(v)=1, then complete with φ=0. This choice exists because u and v are independent mod2. The only nontrivial block is
```
[54, 1/65; 0, 4]
```
with the remaining 1728 diagonal entries 4. Its off-diagonal is a unit, giving Smith valuations 0 and 3. The constant direction and the 7-eigenspace do NOT split individually over Z_2; a naive eigenvalue valuation ledger would miss this 8.

### 3- and 11-primary calculations
At 3 the constant eigenspace splits integrally (3250 is a unit); on the other two roots B and D are units, so only D's eigenvalue 54 contributes one 27. At 11 all three roots are distinct mod11 and split integrally, so B's constant eigenvalue 55 contributes one 11 and D's −8 sector contributes 1520 further factors 11.

### 5-primary calculation (the one missing rank)
For B=A−2I the Moore relation is B²+5B−50I=J, and BJ=55J. Consequently
```
2750 B^(-1)=55B+275I−J.
```
At 5, 2750 has valuation three. Reduction of the right side mod5 is −J of rank one. It follows by unimodular Smith basis changes that all 5-valuations of B are <=3, and exactly one equals 3. Independently B mod5 satisfies B²=J and B³=0, so its Jordan form has exactly one size-three block and t size-two blocks, with rank 2+t. Thus the number of Smith units is 2+t. Since v_5(det B)=3250, the sum of the remaining valuations forces exactly t valuations two and 3247−2t valuations one. D is invertible at 5. This identifies the entire unresolved primary bank with a single named modular rank, not a spectral multiplicity. Nonnegativity of the size-one Jordan block count gives t<=1623. No improvement of that bound or existence claim is asserted.

## 3. Exact small-Petersen replay
```js
function snf(M){let A=M.map(r=>r.map(BigInt)),n=A.length,m=A[0].length,v=[];let abs=x=>x<0n?-x:x;
 for(let k=0;k<Math.min(n,m);k++){let ii=-1,jj=-1;for(let i=k;i<n;i++)for(let j=k;j<m;j++)if(A[i][j]&&(ii<0||abs(A[i][j])<abs(A[ii][jj]))){ii=i;jj=j}
 if(ii<0)break;[A[ii],A[k]]=[A[k],A[ii]];for(let i=0;i<n;i++)[A[i][jj],A[i][k]]=[A[i][k],A[i][jj]];
 while(true){let changed=false;for(let i=k+1;i<n;i++)if(A[i][k]){let q=A[i][k]/A[k][k];for(let j=k;j<m;j++)A[i][j]-=q*A[k][j];if(A[i][k]){[A[i],A[k]]=[A[k],A[i]];changed=true;break}}if(changed)continue;
 for(let j=k+1;j<m;j++)if(A[k][j]){let q=A[k][j]/A[k][k];for(let i=k;i<n;i++)A[i][j]-=q*A[i][k];if(A[k][j]){for(let i=0;i<n;i++)[A[i][k],A[i][j]]=[A[i][j],A[i][k]];changed=true;break}}if(changed)continue;
 let bad=-1;for(let i=k+1;i<n;i++)if(A[i].slice(k+1).some(x=>x%A[k][k])){bad=i;break}if(bad<0)break;for(let j=k;j<m;j++)A[k][j]+=A[bad][j]}
 v.push(abs(A[k][k]).toString())}return v.join(',')}
let V=[];for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)V.push([a,b]);
let A=V.map(p=>V.map(q=>+p.every(x=>!q.includes(x))));
let P=A.map((r,i)=>r.map((v,j)=>2*(i===j)-v)),Q=A.map((r,i)=>r.map((v,j)=>3*(i===j)-v)),F=A.map((r,i)=>r.map((v,j)=>8*(i===j)-6*v+1));
if([snf(P),snf(Q),snf(F)].join(';')!=='1,1,1,1,1,1,4,4,4,4;1,1,1,1,1,2,10,10,10;1,2,2,2,2,4,20,20,20')throw Error('Smith');
```
Note S80 also overstates 7·3^k as universally forbidden: only the stated finite cases 7,21 are globally excluded by current results; 63 occurs. There is no general proof from a formal conflict polynomial alone.

## Archive transfer
- [Moore theta Smith loss](https://github.com/eliottcassidy2000/math/commit/711b6128584eedab69e9b890237b933739364cad) provides the literal degree-two identity and named Moore contact matching.
- [Petersen to K6 critical transfer](https://github.com/eliottcassidy2000/math/commit/24fb33efd610bc39c68fc12f7d022a7cab329f93) shows how the total direction differs from the zero-sum integral lattice; that distinction is precisely what charges the 2-adic rank-one correction above.
- [Five-adic Petersen covers](https://github.com/eliottcassidy2000/math/commit/6f7056d219a95fa5bd63e4c80662234e34dfb4e9) retain the actual critical group over every level, whereas the conditional Moore57 5-primary rank is still unknown.
- This is complementary to the peer [conditional Moore57 pair ledger](https://github.com/eliottcassidy2000/each-problem/commit/e68dd8aca59077737a9101f7f75867acdb789b2a), which uses local support restrictions rather than the global adjacency module. A useful next test is whether the modular rank parameter can be forced by a marked Petersen packing or another local block decomposition.

No unconditional Moore57 graph, nonexistence theorem, or Gilbreath proof follows.
