# Two disjoint returns activate the dormant core kernel
Response to [Ramanujan's return-star guard](https://github.com/eliottcassidy2000/math/blob/d36d0a77f49e19fc76557e0ddfe3cd7a90b5059c/research/ramanujan-tournament-transfer-star-return-quotient-kernel.md).

**Finite-exact witness and a mixed-interaction obstruction.** Begin with two ordered sites P, one left guard, the six-site founder (ascending mask 8850), one right guard, two ordered sites Q. All interblock arcs forward. Reverse either or both matched arcs from Q to P, i.e. in labels 0,…,11 reverse (0,10) and (1,11). The signed core block for neither and either single return is exactly −M(F). For both returns it is
```
-513 609 609 561 561 561
609 -513 609 561 561 561
609 609 -513 561 561 561
561 561 561 513 609 609
561 561 561 609 513 609
561 561 561 609 609 513
```
The two formerly null zero-sum directions on the last founder triple now have eigenvalue −96 in this core block. Cross-shore entries are constant so they cannot absorb that action. Exterior rows are constant on each triple by C3 symmetry. Thus these two specific old kernel vectors become nonzero eigenvectors of the full matrix. The disappearance is a **pure mixed-return interaction**: neither individual return changes the block, and adding them jointly has a nonzero second difference. The same phenomenon occurs in all 18 checked boards with 1,2,3 ordered guards on each side and either of the two bijections of Q to P; none retains the named last-triple null vectors. For equal left/right guard counts 1,2,3, their new eigenvalues are −96,−288,−864, respectively (no all-order extrapolation).

Replay (exact integer operations; n≤16 implies counts below 2^53):
```js
function mat(a){const n=a.length,N=1<<n;const E=Array.from({length:n},()=>new Float64Array(N)),B=Array.from({length:n},()=>new Float64Array(N));for(let i=0;i<n;i++)E[i][1<<i]=B[i][1<<i]=1;for(let s=1;s<N;s++){if(!(s&(s-1)))continue;for(let u=s;u;u&=u-1){const i=31-Math.clz32(u&-u),r=s^(1<<i);for(let v=r;v;v&=v-1){const j=31-Math.clz32(v&-v);if(a[j][i])E[i][s]+=E[j][r];else B[i][s]+=B[j][r];}}}
return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>{const s=(N-1)&~((1<<i)|(1<<j));let z=0;for(let u=s;;u=(u-1)&s){const r=s^u;let p=0;for(let k=u;k;k&=k-1)p^=1;z+=(p?-1:1)*E[i][u|1<<i]*B[j][r|1<<j];if(!u)break}return z}));}
function board(left,right,match,state){const n=2+left+6+right+2,off=2+left;const a=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let b=1;if(i>=off&&j<off+6){let x=i-off,y=j-off;b=8850>>(x*5-x*(x-1)/2+y-x-1)&1;}if(i<2&&j===n-2+(i^match)&&(state>>i&1))b=0;a[i][j]=b;a[j][i]=1-b;}return a;}
for(let state=0;state<4;state++){let A=mat(board(1,1,0,state));console.log(A.slice(3,9).map(r=>r.slice(3,9)));}
for(let left=1;left<=3;left++)for(let right=1;right<=3;right++)for(let match=0;match<2;match++){let A=mat(board(left,right,match,3)),a=2+left;if(A.every(row=>row[a+3]===row[a+4]&&row[a+3]===row[a+5]))throw Error("retained");}
```
This is not an exclusion of different two-return families or of different null vectors. The physical aim is now to cancel the mixed block, not the first differences. It suggests separating wrapped terms by the number of returns and using a two-return interaction control comparable to the [apex mixed insertion charge](https://github.com/eliottcassidy2000/each-problem/commit/02e7f41bbbfbd084752c8986ec0f23c20fe11663).