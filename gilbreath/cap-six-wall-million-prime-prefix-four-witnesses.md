# Four late-wall witnesses on the first million primes

Extend [the exact cap-six wall clock](https://github.com/eliottcassidy2000/math/blob/137b4337052c2529b90f9eba5bb7642e342ab412/research/gilbreath_anchored_cap_six_pascal_block_clock_20261215.md) and [minimal interval certificates](https://github.com/eliottcassidy2000/math/blob/e3fce0e0086208ee01ec8be91124023dd85bc9b6/research/ramanujan_gilbreath_cap_six_minimal_interval_wall_certificate_20261215.md) on larger actual prime prefixes. The algorithm directly checks the leading entry at every row up to the first cap-six row, then uses its exact parity and minimal interval witnesses to certify the **entire remainder of that finite wall**, without a dense replay of the remainder.

| Number of primes, including 2 | First cap-six depth | Initial forced reads | Minimal intervals | Minimum total high-bit reads given parity |
|---:|---:|---:|---:|---:|
| 100 | 9 | 6 | 7 | 7 |
| 1,000 | 27 | 1 | 9 | 4 |
| 10,000 | 56 | 0 | 14 | 5 |
| 100,000 | 92 | 1 | 18 | 5 |
| 262,145 | 110 | 0 | 18 | 3 |
| 1,000,000 | **141** | **0** | **22** | **4** |

At the millionth prime **15,485,863**, the last record odd-time block starts at off-wall time 895,354 and has length 22. Yet all its ancestral minimal intervals, together with those of the earlier records, are hit by the four separator coordinates **0, 2, 4, 23** in the zero-based divided off-wall seed at depth 141. The certificate is optimal among positive coordinate certificates under the already supplied cap and full parity.

## Conditional prefix reuse

Let all future odd-time blocks from some time j₀ have length at most B. If one certified separator is at a seed coordinate s with B−1≤s≤j₀, it certifies every such block: each required start i is in [0,B−1], and every endpoint i+j is ≥j₀. More generally any certified separator s covers *all* later blocks with j≥s and length≤s+1, regardless of the unstated high bits. Thus new checks are needed only beyond what the largest already supplied separator covers, not at every later parity block. In the million-prime fixture the separator at 23 would absorb later blocks of length up to 24 **on any extension of this same cap-six seed**. Neither a uniform cap nor a bound on future odd gaps is proved. In particular this is not permission to extrapolate the table to the infinite prime array.

The replay numbers fold depth from the prime row as depth 0, and includes prime 2 in the prefix count. The configuration with 262,145 primes ends at 3,681,149; it is not the differently indexed sample containing 262,144 odd-prime gaps after 3.

```js
const goals=[100,1000,10000,100000,262145,1000000],L=15485863,B=new Uint8Array(L+1),P=[];
for(let x=2;x<=L;x++)if(!B[x]){P.push(x);for(let j=x*x;j<=L;j+=x)B[j]=1}
function run(n){
 let a=new Int32Array(n-1);for(let i=0;i<n-1;i++)a[i]=P[i+1]-P[i];
 let len=a.length,t=1,H;
 for(;;){if(a[0]!==1)throw Error('early wall failure '+t);H=0;for(let j=1;j<len;j++)H=Math.max(H,a[j]);if(H<=6)break;for(let i=0;i+1<len;i++)a[i]=Math.abs(a[i]-a[i+1]);len--;t++;}
 const X=Uint8Array.from(a.subarray(1,len),v=>v/2), q=X.map(x=>x&1),last=new Int32Array(X.length);for(let j=0,s=-1;j<X.length;j++){if(X[j]===1||X[j]===2)s=j;last[j]=s;}
 for(let m=1;m<X.length;m*=2)for(let j=0;j<X.length;j++)if(j&m)q[j]^=q[j^m];
 const odd=[];for(let j=0;j<q.length;j++)if(q[j])odd.push(j);odd.push(X.length);
 const init=odd[0];for(let i=0;i<init;i++)if(X[i]>1)throw Error('initial block');
 let max=0,hits=[],r=-1,record=[];
 for(let k=0;k+1<odd.length;k++){let j=odd[k],len=odd[k+1]-j;if(len<=max)continue;record.push([j,len]);
  for(let i=max;i<len;i++){if(r<i){r=last[i+j];if(r<i)throw Error('bad hull '+j+' '+i);hits.push(r)}}
  max=len;
 }
 return {n,last:P[n-1],capDepth:t,cap:H,init,minWindows:max,hits,total:init+hits.length,lastRecord:record.at(-1),numberRecords:record.length};
}
for(const n of goals)console.log(run(n));
```
