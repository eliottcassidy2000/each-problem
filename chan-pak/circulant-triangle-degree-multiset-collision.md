# A fixed full triangle-overlap degree multiset still misses the cubic term

In cyclic order 15 consider the two connection sets `{2,3,4,8,9,10,14}` and `{2,3,4,5,8,9,14}`. They differ only in whether the steps 5 or −5 are permitted. Each has 140 directed triangles; the unordered distinct triangle-pair counts for intersections of size 0,1,2 are (4750,4290,690). Each overlap matrix B including self loops has exactly the following row sums with multiplicities: 70:15, 71:60, 73:30, 74:30, 76:5. Thus the entire row multiset, not only the moment W, agrees.

The common W is 728990. The distinct values of K=tr(B³) are 441920 and 442100, respectively. This is exactly 30 extra triangles in the loopless overlap graph, since the diagonal and 2-equal terms are fixed by the pair census. Hence the triple correction changes from 2617575 to 2617305, a difference of **270**. The wedge contribution is now fixed by the degree multiset; only the triangles among overlap vertices differ. The earlier [order-thirteen examples](https://github.com/eliottcassidy2000/each-problem/commit/697ee36421bf067133dc89a9dc56b1c99a3207e0) had both channels moving. This is a statement about the three-triangle part, not equality of the other length-nine trace terms.

Every odd cyclic order through fifteen was exhausted, using all 2^((n−1)/2) connection sets. The numbers of distinct joint profiles (pair bins plus sorted row sums) at n=1,3,5,7,9,11,13,15 are 1,1,1,2,3,4,6,15. Only order 15 has a profile splitting by cubic correction, and it has just one such profile. Hence this is the first cyclic order separating the stronger register. The pair differs only on directed arcs within the five cosets of the order-three subgroup, where the local directed triangle reverses, so it is a compact candidate for a structural derivation of the equality.

## Replay

```javascript
function read(n,S){const f=new Set(S),T=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(f.has(j-i)===f.has(k-j)&&f.has(k-i)!==f.has(j-i))T.push((1<<i)|(1<<j)|(1<<k));const p=[0,0,0],d=Array(T.length).fill(1),L=T.map(()=>[]);let b=0;for(let i=0;i<T.length;i++){for(let j=0;j<i;j++){let x=T[i]&T[j];if(x){p[x&(x-1)?2:1]++;d[i]++;d[j]++;L[i].push(j);}else p[0]++;}for(let j of L[i])for(let k of L[j])if(T[i]&T[k])b++;}const W=d.reduce((a,x)=>a+x*x,0),K=6*(b+p[1]+p[2])+T.length;return {t:T.length,p,rows:d.sort((a,b)=>a-b),W,K,term:3*(3*W-K)/2};}

for(let n=1;n<=15;n+=2){
 let R=new Map();
 for(let m=0;m<1<<((n-1)/2);m++){
  let x=read(n,Array.from({length:(n-1)/2},(_,i)=>m>>i&1?i+1:n-i-1));
  let key=[x.p,x.rows].join("|");
  if(!R.has(key))R.set(key,new Set);
  R.get(key).add(x.term);
 }
 console.log(n,R.size,[...R.values()].filter(a=>a.size>1).length);
}
console.log(read(15,[2,3,4,8,9,10,14]),read(15,[2,3,4,5,8,9,14]));
```
