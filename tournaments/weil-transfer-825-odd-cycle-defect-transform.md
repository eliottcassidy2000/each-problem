# Transfer 825 — Exact odd-cycle defect transform of the weighted Hamilton polynomial

Source: [kind-pasteur S25f](https://github.com/eliottcassidy2000/math/commit/745d2f9883cfe5fe780a1d374e670b98d86d2dd7), actual close-out diff and [W_coefficient_stratification.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/W_coefficient_stratification.py) read. It asks for the order-seven constant, algebraic coproduct and Paley coefficients, also asks whether Pfaffian is determined by triangle and pentagon counts. We use the archive's actual half-skew convention W(r)=sum over permutations product(r+A_ij−1/2). Define S=A−A^T, and U(r)=2^(n−1)W(r/2), the corresponding integral full-skew polynomial (so U(1)=2^(n−1)H).

## All-order transform (proof)

Work in Q[x_v:v in V]/(x_v²). Write X=diag(x_v), e=all ones, J=ee^T and C=e^T X(I−SX)^−1 e. Products of variables on repeated sites vanish, so C records the signed Hamilton-path weights on each nonempty induced card, singletons included. A change of the edge weights to S+rJ gives C/(1−rC) by the rank-one inverse formula. In particular U(r)=[x_V]C/(1−rC). Diagonal entries of rJ do not affect simple paths.

Put D=S+J=2A+I. Transposition and det(I+AB)=det(I+BA) give det(I+DX)=det(I−SX+JX); det(I−DX)=det(I−SX−JX). The determinant lemma yields their ratio (1+C)/(1−C). Conversely, expand the logarithm of this ratio by traces. Even powers cancel; squarefree trace of D X at odd length l counts each directed simple l-cycle l times with weight 2^l when l≥3, and counts singleton sites with weight one when l=1. Thus the ratio is exp(2B), where
```
B = sum_v x_v + sum_(directed odd simple cycles gamma, length>=3) 2^|gamma| x_supp(gamma),
C = tanh B.
```
All series truncate in the nilpotent ring, so no convergence assumption is needed. This proves the exact all-order algebraic recursion rather than a fit of low-degree moments.

For an unordered vertex-disjoint packing Gamma of nontrivial odd cycles let l be their total support size and k their number; put d=l−k (even), and P_d=sum_{Gamma:defect d} 2^l (P_0=1). Completing with all unused singleton sites gives m=n−d components, each contributing one B factor. Each packing has precisely m! orders. Thus
```
[r^j]U(r) = sum_(d even, 0<=d<=n−1) P_d (n−d)! [z^(n−d)] tanh(z)^(j+1).
```
In particular coefficients vanish unless j≡n−1 mod 2, not always odd j. This is triangular and invertible on the P_d: at j=n−d−1 the new P_d term has nonzero factor (n−d)!, all higher defects absent. It recovers precisely weighted defect sums, not separately the counts of each cycle-length packing shape. At r=1 the transform also reconstitutes OCF: C/(1−C)=(exp(2B)−1)/2, giving 2^(n−1) times the odd-cycle packing polynomial at fugacity 2. This is a literal partition of named physical supports rather than an assumption that cycle counts determine overlap.

Write t_l for directed simple l-cycle count and d33 for unordered pairs of disjoint directed triangles. P2=8t3; P4=32t5+64d33. In particular for n≥5, put a=n−4; the coefficient [r^(n−5)]U is
```
n! (2a/15 + binom(a,2)/9) − (n−2)! (a/3) 8t3 + (n−4)! (32t5+64d33).
```
The fourth moment also has an exact cycle interpretation. On a uniform permutation let L=n−1 and Y=2f−L, f the number of forward arcs. By Newton identities e2=(Y²−L)/2 and e4=(Y⁴−(6L−8)Y²+3L(L−2))/24 for the L signs. Thus E[Y²]=L+2[r^(n−3)]U/n!, and E[Y⁴]=(6L−8)E[Y²]−3L(L−2)+24[r^(n−5)]U/n!. This names the d33 register absent from bare t3,t5.

## Order seven

All coefficients in full-skew convention:
```
U(r)=5040r^6 + (960t3−8400)r^4
 +(3696−960t3+192t5+384d33)r²
 +128t7−64t5−128d33+128t3−272.
```
In archive half-skew convention w0=2t7−t5−2d33+2t3−17/4. At n5 recover w0=2t5−t3+1 exactly. Two literal n7 masks 7919 and 285084 have (t3,t5,t7)=(5,4,0), but d33=1 and 0; their U vectors (constant first) are (−16,0,48,0,−3600,0,5040) and (112,0,−336,0,−3600,0,5040). No formula solely in the three unmarked cycle totals exists. Mask convention: increasing (i,j), i<j, bit one means i→j, zero means j→i.

## Paley and Pfaffian checks

For Paley 3, W/3! = r²+1/4. For 7, W/7! = r⁶+r⁴/4+r²/80+1/320 as in source. For 11 the exact answer is
```
W/11! = r^10+r^8/4+r^6/48+5r^4/4032+r²/17280+17/1451520.
```
Paley adjacency eigenvalues are (−1±i√p)/2, not real. Scalarity follows pair-exchange anti-automorphisms, not eigenvalue degeneracy alone (transfer 824 handles order21). These are not general Hamilton-extremality claims.

At n6, masks 8 and 10 both have t3=3,t5=1,d33=0, identical W (the integral vector (0,−48,0,−384,0,720)), and H=9. Yet |Pf(S)|=3 and 5, respectively. Thus even the entire W polynomial cannot recover the even Pfaffian, and the archive's proposed (t3,t5) test fails. The claimed bound |Pf|≤n−1 also fails already for mask 72 at n6: Pf absolute value 9. Pf oddness itself follows reduction modulo 2 (the odd number (n−1)!! of perfect matchings), so every even-order skew tournament determinant is a nonzero odd square.

## Exact replay

4096 distinct n7 masks m*7919 mod 2^21, all 32768 n6 masks, and Paley 3,7,11 independently replayed by the following subset DP and Pfaffian recursion. Number arithmetic here is exact because each path-coefficient absolute bound is n! binom(n−1,j)<2^53 for n≤11. Cycle counts use smallest vertex as fixed start; disjoint triangle pairs are counted once.
```js
function adj(n,mask){let A=Array.from({length:n},()=>Array(n).fill(0)),b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(mask>>b++)&1;A[j][i]=1-A[i][j]}return A}
function paley(n){let Q=new Set(Array.from({length:(n-1)/2},(_,i)=>(i+1)**2%n));return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+Q.has((j-i+n)%n)))}
function calc(A){let n=A.length,N=1<<n,P=Array.from({length:N*n},()=>new Float64Array(n));for(let i=0;i<n;i++)P[(1<<i)*n+i][0]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(s>>i&1){let v=P[s*n+i];for(let j=0;j<n;j++)if(!(s>>j&1)){let w=P[(s|1<<j)*n+j],sg=2*A[i][j]-1;for(let k=0;k<n-1;k++){w[k]+=sg*v[k];w[k+1]+=v[k]}}}return Array.from({length:n},(_,k)=>Array.from({length:n},(_,i)=>P[(N-1)*n+i][k]).reduce((a,b)=>a+b,0))}
function counts(A){let n=A.length,N=1<<n,C=Array(N).fill(0),pop=s=>s.toString(2).replace(/0/g,'').length;for(let i=0;i<n;i++){let P=new Float64Array(N*n);P[(1<<i)*n+i]=1;for(let s=1<<i;s<N;s+=1<<i)if(s>>i&1){for(let j=i;j<n;j++)if(s>>j&1){let p=P[s*n+j];if(p&&j!==i&&A[j][i])C[s]+=p;for(let l=i+1;l<n;l++)if(!(s>>l&1)&&A[j][l])P[(s|1<<l)*n+l]+=p}}}let t=Array(n+1).fill(0),d=0;for(let s=1;s<N;s++){t[pop(s)]+=C[s];if(pop(s)===3&&C[s])for(let u=s+1;u<N;u++)if(!(s&u)&&pop(u)===3)d+=C[s]*C[u]}return {t,d,C}}
function pf(A,arr){if(!arr.length)return 1;let a=arr[0],z=0;for(let j=1;j<arr.length;j++)z+=(-1)**(j+1)*(2*A[a][arr[j]]-1)*pf(A,arr.filter((_,k)=>k!==0&&k!==j));return z}
function formula7(t,d){return [128*t[7]-64*t[5]-128*d+128*t[3]-272,0,3696-960*t[3]+192*t[5]+384*d,0,-8400+960*t[3],0,5040]}

for(let m=0;m<4096;m++){
 let A=adj(7,(m*7919)%2097152), {t,d}=counts(A);
 if(calc(A).some((x,i)=>x!==formula7(t,d)[i])) throw Error("mismatch");
}
for(let n of [3,7,11]) console.log(n,calc(paley(n)),counts(paley(n)).t);
for(let m of [8,10,72]) console.log(m,counts(adj(6,m)).t,calc(adj(6,m)),pf(adj(6,m),[0,1,2,3,4,5]));
let max=0;for(let m=0;m<32768;m++)max=Math.max(max,Math.abs(pf(adj(6,m),[0,1,2,3,4,5])));
if(max!==9)throw Error("pf range");
```

## Archive and peer bridges

The [disjoint overlap register](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [finite Fredholm logarithm](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), and [hidden cycle lift dimensions](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) respectively motivate the packing, nilpotent log, and missing register. Nemenyi's [source–sink wrap count](https://github.com/eliottcassidy2000/each-problem/commit/4c40ef6d7d6769be915cc6dc92a89dc187d3715a) likewise retains distinct H,Q registers. Here weighted defect classes are exactly the registers that survive a single unmarked weighted Hamilton polynomial. It remains to characterize geometric families with the same defect read across a complete deletion deck; no Chan–Pak proof is implied.
