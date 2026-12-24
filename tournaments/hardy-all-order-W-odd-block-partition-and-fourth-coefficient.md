# All-order W hierarchy as an odd-block partition (rotation 244)
[S25g source](https://github.com/eliottcassidy2000/math/commit/d8f3d98a2b1440b68565bbca07f06cdfa0918ecc) leaves the general w_(n−5) and algebraic meaning of sigma gaps unresolved.

Set s=(A−Aᵀ)/2, W(r)=sum over permutations ∏(r+s_ij). Let p(B) be the signed product path sum using s on the named set B, including p(singleton)=1. Then for every 0≤d≤n−1,
`[r^d] W(r) = (d+1)! sum_{π partition of V into d+1 odd-sized blocks} ∏_{B∈π} p(B)`.
Proof: pick the r factors in the expanded product. Cutting the permutation there produces d+1 nonempty internally ordered blocks. Every even-sized block cancels under internal reversal, regardless of its position or the other blocks. Every odd block is independent, and the distinct named blocks can be ordered in (d+1)! ways. Conversely each partition, ordering and internal ordering reconstructs one selected monomial. Thus gap independence is literal, not statistical. For even n only odd r degrees survive, and vice versa. The [bordered Pfaffian recurrence](https://github.com/eliottcassidy2000/each-problem/commit/e3d2b56ed87d667c54afa74f9ef3f065505256ec) supplies every p(B) from named minors.

## General fourth grade
Write t3,t5 for total directed cycles of lengths 3,5 (not support counts) and alpha2 for unordered disjoint directed triangle pairs. For n≥5 the exact coefficient is
`w_(n−5)=(n−4)![binom(n,5)+binom(n,3)binom(n−3,3)/8−binom(n−2,3)t3+2t5+4alpha2]`.
Only one 5-block or two 3-blocks occur. For a triple p(B)=2c3(B)−1/2 (direct six-order calculation); for a five-set p(B)=1−c3(B)+2c5(B), since expanding W(1/2)=H gives H=p(B)+3c3(B), and odd-cycle packing formula H=1+2(c3+c5) on five vertices, as recorded in [S25f](https://github.com/eliottcassidy2000/math/commit/745d2f9883cfe5fe780a1d374e670b98d86d2dd7). Sum the one-block value over five-sets. For two 3-blocks unordered disjoint, expand (2c−1/2)(2d−1/2)=4cd−c−d+1/4; total is 4alpha2−binom(n−3,3)t3+binom(n,3)binom(n−3,3)/8. Add the five-set contribution and use Pascal. At n7 this gives 231−60t3+12t5+24alpha2; at n5 it gives the constant term exactly. No fit or regression required. The proof does not claim low moments determine all length types.

## Replay
7,040 coefficient comparisons against ordinary weighted subset path DP for all labeled n3..5, 100 deterministic n6 and n7, 20 n8 and n9. Code uses raw S, so each coefficient is multiplied by 2^(n−1−d).
```js
function check(S){let n=S.length,L=1<<n,V=Array.from({length:L},(_,m)=>Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1)),fac=x=>x<2?1:x*fac(x-1);
let dp=Array.from({length:L},()=>Array.from({length:n},()=>Array(n).fill(0)));for(let m=1;m<L;m++)for(let j of V[m]){let u=m^(1<<j);if(!u)dp[m][j][0]=1;else for(let i of V[u])for(let d=0;d<V[u].length;d++){dp[m][j][d]+=S[i][j]*dp[u][i][d];dp[m][j][d+1]+=dp[u][i][d]}}
let p=dp.map(a=>a.reduce((s,row)=>s+row[0],0));let w=Array.from({length:n},(_,d)=>dp[L-1].reduce((a,row)=>a+row[d],0));
let f=Array.from({length:L},()=>Array(n+1).fill(0));f[0][0]=1;for(let m=1;m<L;m++){let low=m&-m;for(let u=m;u;u=(u-1)&m)if((u&low)&&V[u].length%2)for(let k=1;k<=n;k++)f[m][k]+=p[u]*f[m^u][k-1]}
for(let d=0;d<n;d++)if(w[d]!==f[L-1][d+1]*fac(d+1))throw Error("partition");
let tri=[],t5=0;for(let m=1;m<L;m++){if(V[m].length===3&&p[m]===6)tri.push(m);if(V[m].length===5){let a=Array.from({length:n},()=>Array(L).fill(0)),root=V[m][0];a[root][1<<root]=1;for(let u=1;u<L;u++)if((u&m)===u&&(u>>root&1))for(let j of V[u])if(j!==root)for(let i of V[u^(1<<j)])if(S[i][j]===1)a[j][u]+=a[i][u^(1<<j)];for(let j of V[m])if(S[j][root]===1)t5+=a[j][m]}}
let alpha=0;for(let i=0;i<tri.length;i++)for(let j=i+1;j<tri.length;j++)if(!(tri[i]&tri[j]))alpha++;
let C=(a,b)=>a<b||b<0?0:fac(a)/fac(b)/fac(a-b);
if(n>=5){let expected=16*fac(n-4)*(C(n,5)-C(n-3,2)*tri.length+2*t5)+(n>=6?16*fac(n-6)*C(n-4,2)*(8*alpha-2*C(n-3,3)*tri.length+C(n,3)*C(n-3,3)/4):0);if(w[n-5]!==expected)throw Error("grade4 "+n+" "+w[n-5]+" "+expected)}
return n}

```

Cross-lenses: [coefficient hierarchy source](https://github.com/eliottcassidy2000/math/commit/d8f3d98a2b1440b68565bbca07f06cdfa0918ecc), [Glaisher/Witt even graph bridge](https://github.com/eliottcassidy2000/math/blob/27582261bddbee11837cb1cb0249f67ad8a4a9cc/07-reflections/lrc14-glaisher-witt-even-graph-bridge-codex-s37.md), [MRB graded transform](https://github.com/eliottcassidy2000/math/blob/1bec6f090e15097b60c2942356993dec97dee420/05-knowledge/results/session162_mrb_square_20261103/cycle_transform/NOTE.md). Littlewood's [typed physical lattice](https://github.com/eliottcassidy2000/each-problem/commit/faaf7a23580eaa655ad0f762b7505107c52a1293) studies odd cycle types; here the exact grouped signed paths preserve marked odd support blocks. The remaining problem is finding actual strong pairs with same bivariate report and different length types, not merely signed combinations.
