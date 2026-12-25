# S123 transfer 323/5415: Boolean capacity Gram missing ports and weighted Smith law

Source: [S123 all-budget kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session123_realizers_and_binary_capacity_20261031/monoidal_ramsey/ALL_BUDGET_KERNEL.md) and [binary tensor and generators](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session123_realizers_and_binary_capacity_20261031/tensor/TENSOR_AND_GENERATORS.md). The archived all-budget identity already implies the numerical rows 9–12 in the previous transfer; that was an independent finite-root certificate, not the first proof of those values. The new result concerns arbitrary marked Boolean supports and weighted generalizations; only the binary case is identified with the archived actual graph capacity.

## 1. Exact Smith law on any finite downset

For a finite downset S in the subsets of [d], put K_{ij}=product_{b in i intersection j} q_b, with integer q_b, empty product 1. Let Z_{is}=1[s subset i] on S and D_{ss}=product_{b in s}(q_b-1). Expanding each product as product(1+(q_b-1)) gives K=ZDZ^t. Since S is a downset, all terms occur; in an inclusion-compatible order Z is unit triangular. Thus K is integrally equivalent to D (indeed integrally congruent). In particular:
* rank over any field is the number of s in S with no bit b for which q_b=1 in that field;
* determinant is product_s D_ss;
* nonzero Smith factors are obtained by sorting the valuations of the nonzero D_ss separately at each prime and multiplying the sorted prime powers coordinatewise; zero D entries give zero factors. This follows from the gcds of the diagonal minors, not from sorting diagonal sizes.
* When q_b=q for all b, q !=1, Smith factors are precisely |q-1|^{|s|}, sorted by |s|. For the complete d-cube multiplicity at |q-1|^k is binomial(d,k), and determinant is (q-1)^{d 2^{d-1}}.
* The same statements apply after integral prefix summation by any unit lower triangular matrix T, since multiplying by T on the left and its transpose on the right preserves integral congruence. Thus partial prefix capacities retain the Smith law at every integer weight q, without any assertion that q!=2 is a graph capacity.

## 2. Exactly when arbitrary marked supports remain unimodular (binary q=2)

Take any nonempty finite family S, not necessarily a downset, and U=down(S), M=U minus S. The binary density matrix K_S=(2^{|i intersection j|}) has determinant one **iff S is a downset**. More precisely let A=Z_{S,S}, B=Z_{S,M}, C=A^{-1}B in inclusion-compatible row order. Then
 K_S=A(I+CC^t)A^t,
 det K_S=det(I+C^t C)>=1+|M|.
Every missing subset has a nonzero column in B (it is contained in at least one retained i), hence C has a nonzero integral column. Cauchy--Binet, or the identity det(I+C^t C)=sum of all principal Gram minors, gives the lower bound from the order-zero and order-one terms. If M=empty, K is congruent to identity. If M is nonempty the determinant exceeds one. The lower bound is sharp for every singleton support and may be strict: S={1,2} in binary masks has one missing subset and determinant 3, while S={1,...,7} has just one missing subset and determinant 8. The latter has C=(1,1,-1,1,-1,-1,1)^t. Thus even one omitted Boolean address can give a large cokernel.

There is also a full **integral** compression: I_m+CC^t and I_k+C^t C have the same nonunit Smith factors (m=|S|, k=|M|). The block matrix [[I_m,C],[-C^t,I_k]] reduces by integral unit block row/column operations to either diag(I_m,I_k+C^t C) or diag(I_m+CC^t,I_k). This proves stable Smith equivalence without diagonalizing the real spectrum. Consequently if k<=m the whole Smith matrix of K_S is obtained from the k-by-k missing-port matrix by prepending m-k unit factors. In the one-missing-subset case the only possible nonunit factor is 1+||C||^2; for the nonempty subsets of a complete d-cube, the column entries are (-1)^{|i|+1} by inclusion-exclusion, and that factor is exactly 2^d. This explains how a single absent address can produce arbitrarily deep 2-primary aliasing despite the unmarked full capacity matrix being unimodular.

## Exact controls
For d=1..4, q_b alternating between q0 in {0,1,2,3,5,7} and q1 in {1,2,4,6}, every integer prefix 1<=N<=2^d was tested against the literal product kernel: 41,640 entries. For all N<=8, modular Gaussian rank in characteristics 2,3,5 agreed with the predicted nonzero D entries (1,584 rank controls). For arbitrary marked S all 255 nonempty subfamilies of a 3-cube were checked with exact Bareiss determinants: det K=det(I+C^t C)>=1+|M|, determinant one iff downset; 67 equality cases in the lower bound.

Minimal executable replay of arbitrary-support controls (JavaScript):
```js
function det(A){A=A.map(x=>x.map(BigInt));let n=A.length,d=1n;for(let k=0;k<n-1;k++){if(A[k][k]===0n)throw Error('expected positive definite');for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)A[i][j]=(A[i][j]*A[k][k]-A[i][k]*A[k][j])/d;for(let i=k+1;i<n;i++)A[i][k]=0n;d=A[k][k]}return n?A[n-1][n-1]:1n}
let eq=0;
for(let mask=1;mask<256;mask++){let S=Array.from({length:8},(_,i)=>i).filter(i=>mask>>i&1),M=Array.from({length:8},(_,i)=>i).filter(i=>!S.includes(i)&&S.some(j=>(i&j)===i)),C=S.map(i=>M.map(t=>(i&t)===t?1:0));for(let i=0;i<S.length;i++)for(let j=0;j<i;j++)if((S[i]&S[j])===S[j])for(let k=0;k<M.length;k++)C[i][k]-=C[j][k];let K=S.map(i=>S.map(j=>2**((i&j).toString(2).split('1').length-1))),R=M.map((_,i)=>M.map((_,j)=>(i===j?1:0)+C.reduce((a,row)=>a+row[i]*row[j],0)));let a=det(K),b=det(R);if(a!==b||a<BigInt(1+M.length)||(a===1n)!==(!M.length))throw Error('det');if(a===BigInt(1+M.length))eq++;}
if(eq!==67)throw Error('count');
```
The density kernel is a Boolean incidence Gram, not the tournament adjacency or path boundary. No unrestricted Ramsey, Collatz, or homology claim.
