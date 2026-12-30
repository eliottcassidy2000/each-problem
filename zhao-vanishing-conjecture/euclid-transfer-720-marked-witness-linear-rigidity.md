# Rigidity of the 20-coordinate Zhao witness section

Archive transfer 720 index4431, Klein S337. Read [THM-1435](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-1435-zhao-vc-witness-transport-machinery-and-the-closed-shortcut.md), which correctly insists on BCW rather than assuming nilpotence of a nonhomogeneous normalized map. A subsequently [independently audited counterexample](https://github.com/eliottcassidy2000/proven-conjectures/commit/fbb2d8febb9fd2ed40f38024a205e73cf65a613b) gives the explicit 20-coordinate cubic homogeneous h and 40-coordinate quartic P, with all-order nonzero Laplacian evaluation at a fixed marked point. We now give two exact obstructions to reducing THAT particular witness by linear coordinate operations. Not a dimension-minimality claim for Zhao's conjecture, nor a new Jacobian counterexample.

Use the literal h array in the pinned proof, with zero-based indices and coefficients stored as 6h. Let xi=(1,2,-1,0,...,0,1), and X(s)=(Id+s h)^(-1)(xi) be the unique formal inverse. All inverse coefficients are rational. We prove:

1. No proper linear subspace of Q^20 or C^20 containing xi is invariant under h. Consequently no further invariant linear restriction can preserve this marked witness, even though the output h_19 is identically zero.
2. In split coordinates (x,y), P=-y·h(x) has exactly a one-dimensional translation kernel, the y_19 direction. That direction is isotropic for the split bilinear form. Consequently there is no nonzero nondegenerate translation-invariant subspace to delete by a complex orthogonal coordinate reduction of the cotangent potential. In particular directional derivative rank 39 does NOT imply a 39-coordinate Laplacian-preserving reduction.

## Proof of 1

Write C_r=6^r [s^r]X(s), integral by formal substitution. Recursively C_0=xi and C_r=-(6h) evaluated on the degree-(r-1) coefficient of the three-way product of the previous series coefficients; explicitly for monomial c x_i x_j x_k in 6h_l,
C_{r,l}=-sum c C_{a,i} C_{b,j} C_{r-1-a-b,k}, summing a,b>=0, a+b<r and over the row monomials.

If a linear subspace E contains xi and h(E) is contained in E, then X(s) has all coefficients in E by uniqueness of the formal recursive inverse (one can work over E, since h restricts there). The first 19 coefficient rows C_0,...,C_18 have a nonsingular 19x19 minor in their columns 0,...,17,19: determinant is **595 mod 1009**. Their exact annihilator is the one linear form
L(x)=6x_3+12x_7+2x_12+3x_16+13x_18.
Indeed L(C_r)=0 for 0<=r<=18 in integer arithmetic, and the modular minor proves independence in characteristic zero. Hence the only possible proper invariant E is ker L. But at v with x_0=x_1=x_19=1, all other x_i=0, L(v)=0 and L(h(v))=1. (For these coordinates the pertinent entries of 6h are h_7*6=6, h_12*6=6, h_18*6=-6, and h_3,h_16 are zero; therefore 6 L(h(v))=72+12-78=6.) Thus E cannot be invariant. It is important that the low-rank inverse curve information does not make its spanned hyperplane invariant.

## Proof of 2

The coefficient vectors of the 20 components h span a 19-dimensional output subspace: exact rank 19 modulo 1009 and the last row h_19=0 give equality over Q and C. The combined quadratic coefficient matrix of Dh(x) acting on a constant direction has rank 20 modulo 1009 (construct rows indexed by output component and quadratic monomial). Thus h has no nonzero constant input translation direction. A constant directional derivative of P in direction (a,b) is
D_(a,b)P= - b·h(x) - y·Dh(x)a.
For it to vanish identically both independent y-degrees must vanish. Therefore a=0 and b is a scalar multiple of e_19. Under the split form <(a,b),(a',b')>=a·b'+a'·b this line is isotropic. A nondegenerate orthogonal splitting of the quartic into a smaller-variable potential and unused variables would supply a nonzero nondegenerate subspace contained in the translation kernel, impossible. The original complex Euclidean Laplacian is conjugate to the split operator by the same linear isometry as in the pinned 40-variable proof, so the obstruction also holds there. This leaves open nonlinear changes, other transported seeds, and other constructions of lower dimension.

## Independent finite certificate

Use H array verbatim from [literal replay](https://github.com/eliottcassidy2000/proven-conjectures/blob/fbb2d8febb9fd2ed40f38024a205e73cf65a613b/zhao-vanishing-conjecture/README.md). This dependency-free JS computes the minor and the two differential ranks; coefficients are scaled by 6^r as above. The exact identity L(C_r)=0 for r=0..18 is checked using BigInt in the same compiler (finite arithmetic is the proof here, not extrapolation to arbitrary r).

```js
const C=[Array.from({length:20},(_,i)=>i===0||i===19?1n:i===1?2n:i===2?-1n:0n)];
const L=Array(20).fill(0n);
Object.assign(L,{3:6n,7:12n,12:2n,16:3n,18:13n});
for(let r=1;r<=18;r++) C.push(H.map(ts=>-ts.reduce((s,[c,i,j,k])=>{
 let v=0n;
 for(let a=0;a<r;a++)for(let b=0;b<r-a;b++)v+=C[a][i]*C[b][j]*C[r-1-a-b][k];
 return s+BigInt(c)*v;
},0n)));
for(let v of C)if(v.reduce((s,x,i)=>s+x*L[i],0n)!==0n)throw Error("L");
const p=1009, mod=x=>(x%p+p)%p;
function elim(A){
 A=A.map(v=>v.map(mod));let r=0,det=1;
 for(let c=0;c<A[0].length;c++){
  let j=A.findIndex((v,i)=>i>=r&&v[c]);if(j<0)continue;
  if(j!==r){[A[j],A[r]]=[A[r],A[j]];det=mod(-det)}
  let a=A[r][c],inv=1;while(a*inv%p!==1)inv++;
  det=mod(det*a);
  for(let l=r+1;l<A.length;l++){let f=mod(A[l][c]*inv);A[l]=A[l].map((x,i)=>mod(x-f*A[r][i]))}
  if(++r===A.length)break;
 }
 return [r,det];
}
let cols=[...Array(18).keys(),19];
if(elim(C.map(v=>cols.map(i=>Number(v[i]%1009n))))[1]!==595)throw Error("minor");
let coeff=new Map(),D=new Map(),key=I=>I.slice().sort((a,b)=>a-b).join(",");
for(let l=0;l<20;l++)for(let [c,...I] of H[l]){
 let k=key(I);if(!coeff.has(k))coeff.set(k,Array(20).fill(0));coeff.get(k)[l]+=c;
 for(let j=0;j<3;j++){
  let k=l+":"+key(I.filter((_,i)=>i!==j));if(!D.has(k))D.set(k,Array(20).fill(0));D.get(k)[I[j]]+=c;
 }
}
if(elim([...coeff.values()])[0]!==19||elim([...D.values()])[0]!==20)throw Error("ranks");
```

Related structural distinction: [fixed rank-one kernel in a leaf pencil](https://app.slack.com/archives/C0CR5PHT4LR/p1798662626060299) makes a direction removable only once its full action is trivial; [rational observer compression](https://github.com/eliottcassidy2000/each-problem/commit/a46800fa02073d9632c3f088220ba9badc97c425) removed the four genuinely conserved linear forms. The marked formal inverse is different: its first 19 vectors force a hyperplane that fails the actual polynomial-invariance test. This is a restriction-specific noncompression certificate, not unrestricted minimality.
