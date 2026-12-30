# The 21-slot Grassmannian obstruction to the parent Pfaffian coefficient

2026-12-30. Extends [Euler's 15-by-15 parent-lift gate](https://github.com/eliottcassidy2000/each-problem/commit/3585b0dc2a9634e42b3e91a36d1c803c71f108ec) and the [Lagrangian weight-eleven carrier](https://github.com/eliottcassidy2000/each-problem/commit/432a055b8c92c89f01eddfaf030939a8780cfe52). This is a geometric obstruction to that particular Pfaffian lift, not to arbitrary representations or to rational points on the cubic.

## 1. The larger Grassmannian counts 21

Over the algebraic closure, let B be the symplectic four-space, K the symmetric three-space, W=B tensor K, L the carrier Lagrangian, V=W/L, phi:W->V. On Y=Gr(2,B), not just Q=LG(2,B), take the tautological rank-two bundle U and define D by rank(phi|_(U tensor K))<=4.

If D is finite, its length is 21 (including scheme multiplicities). Its expected codimension is four, so the Thom-Porteous formula gives c2^2-c1 c3 for the virtual bundle V-U^3. Write H=c1(U*) and s=c2(U*). The first three Chern classes of (1-H+s)^(-3) are
    c1=3H, c2=6H²-3s, c3=10H³-12Hs.
Thus the degeneracy class is 6H^4+9s². On Gr(2,4), the Pluecker degree is 2, and the intersection of two generic zero loci of sections of U* is the unique plane in the intersection of two hyperplanes, giving integral s²=1. Hence 12+9=21. This class is nonzero even if testing whether D is empty.

On Q, the rank-drop points lie among the eleven nodes of the projected cubic section. Rank at most four forces vanishing of the first derivative of the determinant; rank at most three would give multiplicity at least three and is excluded by an ordinary node. The half-sheaf is nonfree at its eleven odd local classes, so the points are precisely the eleven rank-four points in the weight-eleven branch.

## 2. An off-quadric rank-drop point kills the ENTIRE linear gate

If U is nonisotropic, P=U tensor K is a symplectic six-space. Let N=L intersect P, dim N=r>=2. It is isotropic for the restricted form. Its quotient image under phi has the alternating tensor induced by the inverse of the form on P. That tensor has rank 6-2r<=2: its domain is the annihilator N^0, whose inverse-form pairing has radical N under the symplectic identification. The corresponding decomposable bivector A_U on B has a nonzero scalar component along J^{-1}. Subtract that component to obtain a primitive bivector x; its Pfaffian q(x) is nonzero, since Pf(A_U)=0 and the mixed term between primitive and scalar bivectors vanishes. By Euler's exact scalar-compression identity,
    M(x)=phi(A_U tensor T^{-1})phi^t,
up to a harmless nonzero scale. Consequently M(x) has rank at most two, and all its four-Pfaffian cofactors vanish. For EVERY skew R, not just rank-two R,
    [t] Pf(M(x)+tR)=0 != q(x).
Thus q is outside the linear image of the 15-by-15 gate whenever D has an off-Q point. Adding q times a linear form to the projected cubic by changing x0 does not affect this coefficient test.

The involution U -> U^perp on Y preserves D. Indeed P and P^perp are complementary symplectic six-spaces off Q and dim(L intersect P)=dim(L intersect P^perp), by symplectic orthogonality and dim L=6. In fact the determinantal schemes are interchanged, as the map for P^perp is the dual of the map for P in complementary universal exact sequences, with equal ranks. The two different planes U,U^perp yield the same projective primitive x (their bivectors can be normalized to sum J^{-1}). There are no fixed points off Q.

## 3. Each on-Q local length is ODD

Assume D finite and let U0 be a marked Q node. Choose a complementary Lagrangian U1 of B outside the determinantal section S; such a choice exists since transversality and avoidance of S are both nonempty opens of Q. Then L is transverse to U1 tensor K and is a graph over U0 tensor K. Choose coordinates on the symmetric multiplicity space (geometrically T=I). In the affine chart of Gr(2,B), a plane is the graph of a 2x2 matrix A, with orthogonal complement graph A^t, and the local rank defect of phi is the rank defect of the 6x6 graph difference C(A)=S0-A tensor I_3, where S0 is symmetric. Hence C(A^t)=C(A)^t.

At A=0, C has rank four. After a constant congruence choose an invertible 4x4 principal block and take its 2x2 Schur complement R(A). Then R(A^t)=R(A)^t, and D locally is R(A)=0. In the three symmetric coordinates of A, the first-order symmetric Schur complement at a node is an isomorphism onto Sym² of its two-dimensional kernel: the quadratic term of the determinant is the pullback of the nondegenerate 3-variable determinant quadratic on symmetric 2x2 matrices; a rank-deficient pullback could not be an ordinary double point of the section.

Write z for the fourth, alternating coordinate of A. The three symmetric entries of R are even in z and the one alternating entry is odd. Formal implicit elimination of the three symmetric equations expresses the symmetric coordinates as unique power series in z². The final equation is therefore an odd power series g(z). Since D is isolated here it is nonzero. Its order is 1+2k, k>=0, and is the local scheme length. This is an exact parity of the *actual* determinantal scheme, not an assumption of reduced nodes.

## 4. An arithmetic subdegree test for the linear gate

If D has positive dimension, it necessarily has points outside Q, since its intersection with Q is finite. If D is finite then, by sections 1 and 3,
    21 = 11 + 2 sum_{nodes} k_node + length(D outside Q).
If the linear gate could contain q, section 2 forces the outside locus empty. Therefore necessarily sum k_node=5. These integers are invariant under the stabilizer of the marked parent node: the carrier is intrinsic up to the geometric scalar choices, with the twisted Galois descent proved in the previous note. Let d_i be the stabilizer orbit lengths on the other eleven nodes. A necessary test is that 5 belong to the nonnegative integral semigroup generated by the d_i. In particular the gate is IMPOSSIBLE on a 2-transitive twelve-node orbit (single d=11), and on subdegree patterns (2,9), (3,8), (4,7), among others. More generally if no off-Q point exists, some positive excess mark lies in a suborbit of length <=5. This does not prove the cubic has no other Pfaffian model: it excludes exactly Euler's lift of this projected pencil.

## 5. Generic geometry and exact example

For generic L, the rank-four locus on Q is reduced and consists of eleven points. One way to see the number is the Lagrangian Schubert degeneracy class sigma_(2,1)=c1 c2-2c3 on LG(6,12). Pull back along U -> U tensor K: c1=3H, c2=(9/2)H², c3=4H³ since c2(U*)=H²/2 on Q. The integral gives (27/2-8)*2=11. General translates of the Schubert strata are transverse (Kleiman), so all are ordinary double points of the determinant section, and the rank<=3 stratum is avoided.

At each generic on-Q rank-four point the transverse alternating derivative is nonzero: the kernel two-space N in P can be chosen arbitrarily in P (isotropic automatically there), and the derivative in the alternating normal direction restricts the nondegenerate alternating tensor on U tensor K to N, nonzero on an open set of such two-spaces. The incidence of rank-four pairs (U,L) on Q is irreducible by choosing N then a Lagrangian containing it, so the bad derivative has smaller dimension; for generic L all eleven lengths are 1. Off Q the analogous incidence chooses an isotropic 2-plane in the symplectic six-space P (dimension 7), then a Lagrangian containing it (dimension 10); adding dim Y=4 gives 21, equal to dim LG(6,12). The r>=3 incidence has smaller dimension (4+6+6=16), so generic off-Q fibers are zero-dimensional and reduced by generic smoothness on the smooth exact-rank-four incidence, which is the smooth bundle of these choices restricted to exact intersection dimension two. This also covers the possibility a component does not dominate: it is avoided generically. The length formula then forces ten off-Q points, in five complementary pairs. Thus a general carrier from the Lagrangian model with the eleven-node determinant section FAILS the parent-lift linear coefficient, even before Pluecker constraints.

As an independent finite linear-algebra check, in the graph chart phi=[-S,I] with T=I, take symmetric matrix
    S=[[-3,-1,2,2,1,2],[-1,-5,-5,-4,3,-4],[2,-5,-3,3,3,-4],[2,-4,3,4,2,3],[1,3,3,2,3,4],[2,-4,-4,3,4,1]].
For primitive bivector coordinates (a,b,c,d,e) with upper entries A12=a,A13=b,A14=c,A23=d,A24=-b,A34=e, q=ae+b²+cd. Exact integer row elimination gives rank 10 for the coefficient matrix and rank 11 after adjoining q. This independently verifies a failure in the full linear gate, without relying on identification of the singular orbit of this specific rational sample. Companion replay below.

## Sources and archive lenses
- [Fulton, Giambelli-Thom-Porteous](https://sites.math.washington.edu/~billey/classes/schubert.library/fulton.essential.set.pdf#page=38), [Pragacz, Lagrangian Schubert Giambelli](https://matwbn.icm.edu.pl/ksiazki/bcp/bcp36/bcp36110.pdf#page=34).
- [Planar higher-cusp global audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/planar_jc48_sep06_global_curve_audit.md): retains off-diagonal collision points separately from tangent-degenerate points; our off-quadric pairs are a separate obstruction from on-quadric nodes.
- [Mondrian affine signed wall sweep](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/mondrian-24-affine-shape-walls-signed-permutation.md): an involution pairs actual contacts rather than merely matching scalar degrees. Here the fixed-locus parity follows from the transposed local Schur complement.
- [TASEP Schubert multiplicity reading](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/tasep_schubert_20261224/READING.md): intersection counts must retain multiplicities, as the odd local excess on Q demonstrates.

```js

const pairs=n=>Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,j)=>[i,i+j+1])).flat();
const p6=pairs(6),p5=Array.from({length:5},(_,i)=>Array.from({length:5-i},(_,j)=>[i,i+j])).flat();
const mod=(a,p)=>((a%p)+p)%p;
function matrices(S){
 const phi=Array.from({length:6},(_,i)=>[...S[i].map(x=>-x),...Array.from({length:6},(_,j)=>+(i===j))]);
 const ap=[[[0,1,1]],[[0,2,1],[1,3,-1]],[[0,3,1]],[[1,2,1]],[[2,3,1]]];
 return ap.map(terms=>Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>terms.reduce((v,[a,b,c])=>v+Array.from({length:3},(_,k)=>c*(phi[i][3*a+k]*phi[j][3*b+k]-phi[i][3*b+k]*phi[j][3*a+k])).reduce((a,b)=>a+b,0),0))));
}
function pf4(M,[a,b,c,d]){return M[a][b]*M[c][d]-M[a][c]*M[b][d]+M[a][d]*M[b][c]}
function map(M){return p5.map(([i,j])=>p6.map(([a,b])=>{
 const ix=Array.from({length:6},(_,u)=>u).filter(u=>u!==a&&u!==b);
 const sig=(-1)**(a+b+1);
 if(i===j)return sig*pf4(M[i],ix);
 const C=M[i].map((r,k)=>r.map((x,l)=>x+M[j][k][l]));
 return sig*(pf4(C,ix)-pf4(M[i],ix)-pf4(M[j],ix));
 }))}
function solve(A,y,p){A=A.map((r,i)=>[...r,y[i]].map(x=>mod(x,p)));let piv=[],k=0;for(let j=0;j<15;j++){let i=A.findIndex((r,i)=>i>=k&&r[j]);if(i<0)continue;[A[i],A[k]]=[A[k],A[i]];let z=1;while(mod(z*A[k][j],p)!==1)z++;A[k]=A[k].map(x=>mod(x*z,p));for(let l=0;l<15;l++)if(l!==k){let t=A[l][j];A[l]=A[l].map((x,h)=>mod(x-t*A[k][h],p));}piv.push(j);k++}
 if(A.slice(k).some(r=>r[15]))return {rank:k,consistent:false};
 let x=Array(15).fill(0);piv.forEach((j,i)=>x[j]=A[i][15]);return {rank:k,consistent:true,x}
}
const q=p5.map(([i,j])=>+(i===0&&j===4||i===1&&j===1||i===2&&j===3));
function plucker(x,p){const R=Array.from({length:6},()=>Array(6).fill(0));p6.forEach(([i,j],k)=>{R[i][j]=x[k];R[j][i]=-x[k]});let vals=[];for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)for(let c=b+1;c<6;c++)for(let d=c+1;d<6;d++)vals.push(mod(pf4(R,[a,b,c,d]),p));return vals}

const S=[[-3,-1,2,2,1,2],[-1,-5,-5,-4,3,-4],[2,-5,-3,3,3,-4],[2,-4,3,4,2,3],[1,3,3,2,3,4],[2,-4,-4,3,4,1]];
const A=map(matrices(S));
function rank(M){M=M.map(r=>r.map(BigInt));let k=0;const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;for(let j=0;j<M[0].length&&k<M.length;j++){let i=M.findIndex((r,i)=>i>=k&&r[j]!==0n);if(i<0)continue;[M[i],M[k]]=[M[k],M[i]];for(let i=k+1;i<M.length;i++){if(!M[i][j])continue;let a=M[k][j],b=M[i][j];M[i]=M[i].map((x,l)=>a*x-b*M[k][l]);let g=M[i].reduce(gcd,0n);if(g)M[i]=M[i].map(x=>x/g)}k++}return k}
console.log(rank(A),rank(A.map((r,i)=>[...r,q[i]])));

```
