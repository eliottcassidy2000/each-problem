# Five sharp-width tent profiles on actual consecutive primes

A simultaneous odd-prime sieve checks all sharp-width paused tents whose torsion prime is 3, 5, 7, 11, or 13. Among windows ending by 200,000,000, none matches the complete tent at any positive scale. This tests the exact [sharp-width third-fold shape family](https://github.com/eliottcassidy2000/math/blob/466ce6cce955bfe9b8adc23f3ed46ee48e240c69/research/gilbreath_tie_chamber_rank_sieve_and_sharp_tent_density.md), not later-fold torsion. Its mod-seven column independently recovers the [previous ring census](https://github.com/eliottcassidy2000/each-problem/blob/8c10738b9f40b4999ead149ecd2929305c0802f1/gilbreath/mod-seven-sharp-width-consecutive-primes-through-200m.md) using a larger shared ring and simultaneous filters.

| Torsion prime | Required odd-prime labels | Both endpoint ties | Equal positive flanking magnitudes | Complete tents |
|---|---:|---:|---:|---:|
| 3 | 10 | 8,722 | 607 | 0 |
| 5 | 14 | 8,763 | 570 | 0 |
| 7 | 18 | 8,682 | 586 | 0 |
| 11 | 26 | 8,758 | 597 | 0 |
| 13 | 30 | 8,651 | 594 | 0 |

The 11,078,936 odd primes end at 199,999,991. For label length L the number of windows is exactly 11,078,936−L+1. A ring of 32 entries retains all windows, of maximum length 30. The scan derives the first-difference magnitudes directly as absolute second differences of prime labels divided by 2. For each wheel the endpoints and flanks are actual prescribed entries of the tent, not additional restrictions.

```js
const N=200000000, bits=new Uint8Array((N>>4)+1);
const has=n=>bits[n>>4]&(1<<((n>>1)&7));
for(let p=3;p*p<=N;p+=2)if(!has(p))for(let x=p*p;x<=N;x+=2*p)bits[x>>4]|=1<<((x>>1)&7);
const K=[3,5,7,11,13], R=32, ring=new Int32Array(R), out=K.map(()=>({ties:0,flanks:0,count:0,first:[]}));
let n=0,last;
for(let p=3;p<=N;p+=2)if(!has(p)){
  ring[n++&(R-1)]=p;last=p;
  if(n<10)continue;
  const dd=i=>Math.abs(ring[(i+2)&(R-1)]-2*ring[(i+1)&(R-1)]+ring[i&(R-1)])/2;
  if(dd(n-3)!==0)continue;
  const s=dd(n-4);
  for(let j=0;j<K.length;j++){
    const k=K[j], L=2*k+4;if(n<L)break;
    const at=n-L;
    if(dd(at)!==0)continue;out[j].ties++;
    if(!s||dd(at+1)!==s)continue;out[j].flanks++;
    let ok=true;for(let i=2;i<2*k;i++)if(dd(at+i)!==s*Math.min(i,2*k+1-i)){ok=false;break;}
    if(ok){out[j].count++;if(out[j].first.length<6)out[j].first.push([ring[at&(R-1)],p,s]);}
  }
}
if(n!==11078936||last!==199999991||out.some(x=>x.count)||
   out.map(x=>[x.ties,x.flanks].join("/")).join()!=="8722/607,8763/570,8682/586,8758/597,8651/594")throw Error("census");
console.log({n,last,out});
```
