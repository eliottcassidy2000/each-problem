# Pfaffian–path duality, actual identity (rotation 243)
[S25f source](https://github.com/eliottcassidy2000/math/blob/745d2f9883cfe5fe780a1d374e670b98d86d2dd7/04-computation/pfaffian_path_duality.py) asks for a quantitative relationship. Let S=A−Aᵀ be raw skew adjacency; P_U is the sum of products of consecutive entries over all permutations of nonempty U (set P_empty=1). Even nonempty P_U=0 by reversal.

Work in the squarefree ring z_i²=0, Z=diag(z_i). Then
`sum_U P_U z_U = det(I+(11ᵀ−S)Z)/det(I−SZ)`.
The determinant lemma gives 1+1ᵀ Z (I−SZ)^(-1)1; walks with repetitions vanish, leaving precisely signed Hamilton paths on each named support. For even V, the minor of 11ᵀ−S is det S_V: the adjugate contribution vanishes by skew symmetry (polynomial identity, so singular matrices also allowed). For odd V, it is 1ᵀ adj(S_V)1, the determinant of the bordered skew matrix [S_V,1;−1ᵀ,0]. Write D_V=Pf(S_V)^2 for even V (D_empty=1), and B_V=Pf(border S_V)^2 for odd V. Consequently
`P_U = B_U − sum_{nonempty even V⊂U} D_V P_{U\V}`
for every odd U. This formula is valid integrally for any skew matrix; P_U/2^(|U|−1) gives the archive's centered W(0). The true receiver is the named aperture (bordered minors), not just even Pfaffian squares.

## Switching refinement
For a sign vector d, replace S by diag(d)Sdiag(d). The even minors D_V are unchanged. Border squares become (sum_i d_i (-1)^i Pf(S_{V\i}))² with i zero-based in the increasing local order (global sign immaterial). Thus P_U(d) is a quadratic form in d, also immediate because internal signs cancel along each path. Its diagonal vanishes as a polynomial for |U|>1 (every path has two distinct endpoints), so the uniform switch mean is zero. If c_ij is the total weighted path count with endpoint set {i,j}, then P_U(d)=sum_{i<j}c_ij d_i d_j, switch variance=sum c_ij². Every c_ij is individually recovered by a Walsh projection. This is exact on an arbitrary weighted skew matrix. All even principal Pfaffian squares agree across the switches, but the transitive 3-board and its middle-vertex switch (cycle) have P=-2 and +6. Hence even the complete even principal-minor bank alone fails.

## Finite replay
48,057 nonempty-support comparisons, all labeled n=1,3,5 and 128 deterministic n=7 boards, against signed subset path DP. Both odd and even subsets checked.
```js
function pf(S,U){if(!U.length)return 1;let s=0;for(let j=1;j<U.length;j++)s+=(j%2?1:-1)*S[U[0]][U[j]]*pf(S,U.slice(1).filter((_,i)=>i!=j-1));return s}
function replay(S){let n=S.length,L=1<<n;let V=Array.from({length:L},(_,m)=>Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1));let P=Array(L).fill(0),D=Array(L).fill(0),B=Array(L).fill(0);let R=S.map(x=>[...x,1]);R.push([...Array(n).fill(-1),0]);for(let m=0;m<L;m++){let U=V[m];if(U.length%2==0)D[m]=pf(S,U)**2;else B[m]=pf(R,[...U,n])**2;P[m]=B[m];if(m==0)P[m]=1;else if(U.length%2)for(let t=m;t;t=(t-1)&m)if(D[t])P[m]-=D[t]*P[m^t];}
let A=Array.from({length:L},()=>Array(n).fill(0));for(let m=1;m<L;m++)for(let j of V[m]){if(m==(1<<j))A[m][j]=1;else for(let i of V[m^(1<<j)])A[m][j]+=A[m^(1<<j)][i]*S[i][j];}
for(let m=1;m<L;m++)if(P[m]!=A[m].reduce((a,b)=>a+b,0))throw Error(m);return P[L-1]}

```

Archive perspectives: [grand synthesis](https://github.com/eliottcassidy2000/math/blob/745d2f9883cfe5fe780a1d374e670b98d86d2dd7/03-artifacts/drafts/grand-synthesis-S25f.md), [mixed-bank source](https://github.com/eliottcassidy2000/math/commit/783a0ba537512155ed4c416cd47ac645edf7f68e), [gluing and CRT pair-of-pants](https://github.com/eliottcassidy2000/math/commit/15b5f16216c4bddb104b80ee92c3ef455274d638). Gauss's [Rule90 deck horizon](https://github.com/eliottcassidy2000/each-problem/commit/ade333513b4dfcd7a3bddb2849a8cf6ea69a4d9c) similarly distinguishes a contact register from an equal scalar count. Here unequal switch values despite identical even minors are the exact loss. This does not imply a Hamilton extremal result.
