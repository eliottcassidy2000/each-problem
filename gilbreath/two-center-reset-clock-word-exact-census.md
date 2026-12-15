# Two allowed fold centers: shortest words follow a two-clock merge through cap 150

The [restricted reflection register](https://github.com/eliottcassidy2000/math/blob/75bfb36a16860bd5443a736f5d890d3e1138a3bf/research/weil-gilbreath-bounded-fold-address-gcd.md) shrinks a starting interval of addresses [0,b] to minimum width g=gcd(a,b) using centers a<b. Euclid gives a word but does not generally price the shortest word. There is a simple candidate, with a finite exact certificate.

Write a'=a/g, b'=b/g. Sort the interior ticks of the two clocks:
```
a',2a',…, (b'−1)a'        writes center a
b',2b',…, (a'−1)b'        writes center b
```
There are no ties before the suppressed joint endpoint a'b'. Read these letters in increasing tick order as **address-map application order**. Reverse them for chronological register updates, which compose on the other side. The conjecture is that this word is the unique shortest reset to width g and its length is a'+b'−2. It predicts b'−1 uses of a and a'−1 uses of b.

Exact BFS verifies the conjecture for all **6,857 primitive pairs with b'≤150** (3,885,320 interval states encountered). It also verifies that the clock word's literal image is [0,1] before scaling. Since reachable interval endpoints are multiples of g, these certificates immediately cover the scaled pairs. For (a,b)=(5,13), in map application order the shortest word is `aabaaabaabaaabaa` with 16 folds, where a means 5 and b means 13. For a'=1 the length b'−1 follows by lowering width at most one at each a'-fold and using only a'; the known consecutive-center case gives 2b'−3. A proof of the clock rule for arbitrary coprime a',b' remains open here.

**Exact test.** An address set that starts as an integer interval stays an integer interval under a fold. From [L,U], the new high endpoint is max(|L−c|,|U−c|), and the low endpoint is zero if c∈[L,U], otherwise the minimum of those two distances. Thus BFS over ordered endpoint pairs is exact. Accumulate the number of shortest paths up to two, even if different letters produce the same state, to test uniqueness rather than only optimal length. Check the clock word separately; because it hits the BFS minimum and the count is one, its order is certified. This is a controlled-driver benchmark, not a condition shown to occur in the genuine prime right edge.

```js

const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function test(a,b){
 const n=b+1,N=n*n,D=new Int16Array(N).fill(-1),C=new Uint8Array(N),Q=new Int32Array(N);
 let v=b;D[v]=0;C[v]=1;Q[0]=v;let size=1,target=-1,count=0,depth=-1;
 for(let j=0;j<size;j++){
  const id=Q[j],l=Math.floor(id/n),u=id%n,d=D[id];
  if(depth>=0&&d>depth)break;
  if(u-l===1){depth=d;target=id;count=Math.min(2,count+C[id]);continue;}
  for(const k of [a,b]){
    const x=Math.abs(l-k),y=Math.abs(u-k),L=l<=k&&k<=u?0:Math.min(x,y),U=Math.max(x,y),t=L*n+U;
    if(D[t]<0){D[t]=d+1;C[t]=C[id];Q[size++]=t;}
    else if(D[t]===d+1)C[t]=Math.min(2,C[t]+C[id]);
  }
 }
 let l=0,u=b,i=1,j=1;
 while(i<b||j<a){
  const c=(i*a<j*b)?(i++,a):(j++,b),x=Math.abs(l-c),y=Math.abs(u-c);
  [l,u]=[l<=c&&c<=u?0:Math.min(x,y),Math.max(x,y)];
 }
 return [depth,count,l,u,size];
}
let checks=0,states=0;
for(let b=2;b<=150;b++)for(let a=1;a<b;a++)if(gcd(a,b)===1){
 const z=test(a,b);if(z[0]!==a+b-2||z[1]!==1||z[2]!==0||z[3]!==1)throw Error(JSON.stringify({a,b,z}));checks++;states+=z.at(-1);
}

if(checks!==6857||states!==3885320)throw Error([checks,states].join(","));
```
