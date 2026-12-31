# S617 transfer — complete strong Hamilton-count spectrum through 99 by a pruned exact apex compiler

Read the [actual S617 reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/h21-moon-reduction-s617.md). Its finite reduction for H=21 can be sharpened by [Busch's strong-tournament lower bound](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3), as also recorded in the repository's more recent writeup. This already excludes strong order >=7 for H=21; the remaining census is through order six. Here we extend to the entire strong spectrum up to 99, using Hadamard's [whole-apex cut](https://app.slack.com/archives/C0CR5PHT4LR/p1798720503165499) from the active collaboration.

## The deterministic low-H pruning rule
Every Hamilton path of an induced subtournament T-v can be extended to a Hamilton path of T by inserting v. Along the path, either v beats the first, the last beats v, or we can find an adjacent pair x->v->y. Choose one deterministically. Deletion recovers the original path, so H(T-v)<=H(T). Therefore when enumerating all tournaments with H<=B by vertex extensions we may discard every parent with H>B, with no loss. Both strong and nonstrong low-H parents must be retained.

For each parent A on n vertices, precompute endpoint path counts E_i(S), S_i(S) by ordinary subset DP for paths ending or starting at i supported on S. The apex outneighbor mask M determines all incident arrows. A full path either starts at the apex, ends there, or splits at it. Consequently

    Q_ij = sum_{i in S,j notin S} E_i(S) S_j(V minus S),
    H(M)=sum_{j in M} S_j(V)+sum_{i notin M} E_i(V)
         +sum_{i notin M,j in M} Q_ij.

This exact all-mask evaluation costs one precomputed cut, not a new Hamilton DP for each extension. Canonicalization by sorted score classes and minimization over class permutations is exact; strongness is tested separately. This is adapted from the actual peer formula, not a new attribution of that formula.

## Complete result
Busch's lower bound 5^((n-1)/3) excludes strong order >=10 for H<=99. The exhaustive pruned vertex-extension census gives:

|order|extensions tested|passing H<=99|ordinary low-H types|strong low-H types|
|---:|---:|---:|---:|---:|
|2|2|2|1|0|
|3|4|4|2|1|
|4|16|16|4|1|
|5|64|64|12|6|
|6|384|384|56|35|
|7|3584|2405|307|204|
|8|39296|6444|723|149|
|9|185088|12435|1257|39|

The union of these **strong** values is precisely every odd integer from 3 through 99 except 7 and 21. This is stronger than the ordinary spectrum census in this finite value range (even composite counts such as 9, 25 and 81 have strong realizations). It is an all-order classification for this bounded H bank, because the size cap is proved. It does not establish unbounded prime realization or the full Chan-Pak conjecture. The source's correction about retaining separately directed cycles with the same support remains valid.

## Full exact replay

```js
function canonical(A){
 let n=A.length,G=Array.from({length:n},()=>[]);
 for(let i=0;i<n;i++){let d=0;for(let j=0;j<n;j++)d+=A[i]>>j&1;G[d].push(i)}
 let best=Infinity,perm=[];
 function step(g){
  if(g===n){let code=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)code+=((A[perm[i]]>>perm[j])&1)*(2**k++);best=Math.min(best,code);return}
  let a=G[g];function rec(k){
   if(k===a.length){step(g+1);return}
   for(let j=k;j<a.length;j++){[a[k],a[j]]=[a[j],a[k]];perm.push(a[k]);rec(k+1);perm.pop();[a[k],a[j]]=[a[j],a[k]]}
  }rec(0)
 }step(0);return best
}
function board(n,g){
 let A=Array(n).fill(0),k=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(Math.floor(g/2**k++)%2)A[i]|=1<<j;else A[j]|=1<<i}
 return A
}
function strong(A){let n=A.length;
 for(let i=0;i<n;i++){let seen=1<<i,o;do{o=seen;for(let j=0;j<n;j++)if(seen>>j&1)seen|=A[j]}while(o!==seen);if(seen!==(1<<n)-1)return false}
 return true
}
function cut(A){
 let n=A.length,N=1<<n,E=new Int32Array(N*n),S=new Int32Array(N*n),R=Array(n).fill(0);
 for(let i=0;i<n;i++){E[(1<<i)*n+i]=1;S[(1<<i)*n+i]=1;for(let j=0;j<n;j++)if(A[j]>>i&1)R[i]|=1<<j}
 for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(m>>i&1){
  let x=E[m*n+i],y=S[m*n+i];for(let j=0;j<n;j++)if(!(m>>j&1)){
   if(x&&A[i]>>j&1)E[(m|1<<j)*n+j]+=x;
   if(y&&R[i]>>j&1)S[(m|1<<j)*n+j]+=y;
  }
 }
 let Q=Array.from({length:n},()=>Array(n).fill(0));
 for(let m=1;m<N-1;m++)for(let i=0;i<n;i++)if(m>>i&1&&E[m*n+i])
 for(let j=0;j<n;j++)if(!(m>>j&1))Q[i][j]+=E[m*n+i]*S[((N-1)^m)*n+j];
 let e=Array.from({length:n},(_,i)=>E[(N-1)*n+i]),s=Array.from({length:n},(_,i)=>S[(N-1)*n+i]),H=Array(N).fill(0);
 for(let M=0;M<N;M++){
  let h=0;for(let i=0;i<n;i++)if(M>>i&1)h+=s[i];else{
   h+=e[i];for(let j=0;j<n;j++)if(M>>j&1)h+=Q[i][j]
  }H[M]=h
 }return H
}
let bound=99,T=new Map([[0,1]]),all=[];
for(let n=2;n<=9;n++){
 let U=new Map(),tested=0,passed=0;
 for(let [g,h] of T){
  let A=board(n-1,g),H=cut(A);for(let M=0;M<H.length;M++){
   tested++;if(H[M]>bound)continue;passed++;
   let B=[...A,M];for(let i=0;i<n-1;i++)if(!(M>>i&1))B[i]|=1<<(n-1);
   let code=canonical(B);U.set(code,H[M]);
  }
 }T=U;let hist=new Map();
 for(let [g,h] of T)if(strong(board(n,g)))hist.set(h,(hist.get(h)||0)+1);
 let row={n,tested,passed,types:T.size,strong:[...hist].sort((a,b)=>a[0]-b[0])};
 all.push(row);console.log(row)
}
let s=new Set(all.flatMap(r=>r.strong.map(x=>x[0]))),miss=[];
for(let h=3;h<=99;h+=2)if(!s.has(h))miss.push(h);
console.log(miss)
```
228438 exact apex candidates. All arithmetic is within exact integer bounds at these orders. The prune proof plus exhaustive canonical extension plus Busch bound provide a finite certificate for this exact interval, not an unverified large-order extrapolation.
