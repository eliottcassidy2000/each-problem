# Exact all-order cover law for the three-site stencil {0,1,6}

2027-01-01. Extends the p43 three-multiplier grid (dfc9b04b3e7b4be7a8d889a0de4df58a8d8349d9) and Hadamard/Hardy's cyclotomic tiling obstruction. Here N is arbitrary cyclic order, independent of whether it arises from a prime.

Define C(N)=min{|S|: S+{0,1,6}=Z/N}. Then for N>=22,
 C(N)=ceil(4N/11)+1_{N mod 11 in {1,2,5,8,10}}.
In particular asymptotic density is 4/11 (strictly above the counting lower bound 1/3), and C(21)=9. The required extra cardinality above ceil(N/3) grows linearly, not merely as one extra site from the cyclotomic obstruction. The following exact initial table for N=1..21 gives all remaining orders:
1,1,2,2,3,3,3,4,4,5,4,6,6,6,6,7,7,7,8,8,9.

## Proof by a finite min-plus identity

Write b_j for the binary membership of S. The constraints are b_j OR b_(j-1) OR b_(j-6)=1 at each j modulo N. Keep the previous six bits as a state s (latest bit least significant). A transition s -> ((s<<1)|b)&63, b=0,1, is permitted exactly when b|(s&1)|(s>>5&1) is nonzero. Give it cost b. Let M be the 64 by 64 matrix of costs (infinity for absent edges), with min-plus multiplication. Every cyclic membership word corresponds to one closed walk with a specified initial index, and closed walks correspond to such words, even N<6 (the shift consistency forces the wrap). Thus C(N)=min diagonal(M^N).

The EXACT finite matrix identity is
 M^33 = 4 + M^22
where adding 4 leaves infinity unchanged. Its verification requires only repeated sparse transitions with integer weights and comparison of all 64^2 entries. Multiplying by any later power proves M^(N+11)=4+M^N for all N>=22. The following diagonal table at N=22..32 is 8,10,10,10,10,11,11,11,12,12,13. Combined with periodicity it gives the stated formula. The initial table and full-matrix identity are replayed by the following standalone certificate; there is no extrapolation from diagonal observations.

```js
const S=64,INF=1000000;
const adj=Array.from({length:S},(_,s)=>[0,1]
 .filter(b=>b|(s&1)|((s>>5)&1))
 .map(b=>[((s<<1)|b)&63,b]));
let P=Array.from({length:S},(_,i)=>Array.from({length:S},(_,j)=>i===j?0:INF));
const diag=[];let old;
for(let n=1;n<=33;n++){
 let Q=Array.from({length:S},()=>Array(S).fill(INF));
 for(let i=0;i<S;i++)for(let j=0;j<S;j++)if(P[i][j]<INF)
   for(const [k,c] of adj[j])Q[i][k]=Math.min(Q[i][k],P[i][j]+c);
 P=Q;diag.push(Math.min(...P.map((row,i)=>row[i])));
 if(n===22)old=P;
}
if(!P.every((row,i)=>row.every((x,j)=>x===(old[i][j]===INF?INF:old[i][j]+4))))
 throw Error("period identity fails");
console.log(diag.slice(0,21),diag.slice(21,32));
```

This is a computationally finite proof of an all-order exact formula. It is not a general covering formula for every three-point stencil, not a prime occurrence statement, nor an unrestricted lonely-runner conclusion. The prime43 model uses exactly this literal stencil, so its surplus 2 over N/3 is one specialization. For other modulus/multiplier charts the same method can seek (and certify, if found) a different min-plus period and density.
