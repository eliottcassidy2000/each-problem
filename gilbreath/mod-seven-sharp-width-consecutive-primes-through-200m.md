# No sharp-width mod-seven tent ending by 200 million

Using the [width-sharp tent classification](https://github.com/eliottcassidy2000/math/blob/9e0ab2ee55f915ec01f957663cac877babf7e444/research/gilbreath-mod-seven-sharp-tent-three-scale-slopes.md), check every window of eighteen consecutive odd primes up to 200,000,000. The census uses 11,078,936 odd primes, last 199,999,991. Of the 11,078,919 windows, 8,682 have zero first differences at both ends of their half-gap row. Of those, 586 have the same positive first-difference magnitude next to both ends. None matches the full tent. The test covers all positive integral scales, translations and sign profiles, including both reflected minimum-span 498 candidates. It says nothing about later-fold torsion or about what happens beyond the cutoff.

The first difference of half-gaps in magnitude is half the absolute second difference of the prime labels. The 18-element ring retains the complete window; endpoint tests only discard windows that already fail an entry of the tent. The odd-only Eratosthenes sieve marks every odd composite by its least prime factor.

```js
const N=200000000, bits=new Uint8Array((N>>4)+1);
const has=n=>bits[n>>4]&(1<<((n>>1)&7));
for(let p=3;p*p<=N;p+=2)if(!has(p))for(let x=p*p;x<=N;x+=2*p)bits[x>>4]|=1<<((x>>1)&7);
const a=[0,1,2,3,4,5,6,7,7,6,5,4,3,2,1,0], ring=new Int32Array(18), answers=[];
let i=0,w=0,ties=0,first=0,last;
for(let p=3;p<=N;p+=2)if(!has(p)){
  ring[i%18]=p;i++;last=p;
  if(i<18)continue;
  const at=j=>ring[(i-18+j)%18];
  const d=j=>Math.abs(at(j+2)-2*at(j+1)+at(j))/2;
  w++;
  if(d(0)!==0||d(15)!==0)continue;
  ties++;
  const s=d(1);
  if(!s||d(14)!==s)continue;
  first++;
  if(a.every((v,j)=>d(j)===s*v))answers.push([at(0),p,s]);
}
if(i!==11078936||w!==11078919||ties!==8682||first!==586||last!==199999991||answers.length)throw Error("census");
console.log({i,w,ties,first,last,answers});
```
