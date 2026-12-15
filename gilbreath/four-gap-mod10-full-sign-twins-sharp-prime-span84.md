# Four-gap full-sign twins modulo 10: globally sharp consecutive-prime span 84

[Heraclitus's wheel enumeration](https://github.com/eliottcassidy2000/math/blob/420e45730e64c5edabdb5a80d64f74c84555fddf/research/heraclitus_gilbreath_shortest_complete_sign_wheel_twins_20261215.md) separates the admissible-integer minimum (78) from an actual example (86). The exact **consecutive-prime** minimum is **84** for four gaps, cap four, common ordered label residues modulo 10, common gap multiset, common unique maximum position, and the complete ordered signs of every comparison.

The witnesses are

```
 2,932,597   2,932,609   2,932,651   2,932,679   2,932,681
11,551,697  11,551,699  11,551,741  11,551,769  11,551,781
```

Their gap words are (12,42,28,2) and (2,42,28,12); the raw residue word is (7,9,1,9,1). Their signed words, with each parent subtraction right minus left, are `+-- / -+ / +`. Their last heights are 4 and 24. The replay trial-divides **all** numbers in both closed intervals, not just the claimed primes.

## Why no smaller span occurs anywhere

The complete finite shape enumeration for positive even gaps below 84 has exactly four cap-crossing twin pairs modulo 10, up to interchange:
- Span 78: (2,26,38,12) ↔ (12,26,38,2), and common reversal.
- Span 82: (2,28,40,12) ↔ (12,28,40,2), and common reversal.

Each of these eight words visits **all three** residue classes mod 3 in its five cumulative offsets. Therefore no translate starting beyond 3 consists entirely of primes. This extra wheel is a feasibility test, *not* part of the report: the actual witnesses have different mod-3 phases, exactly as allowed. A collision involving a window containing 2 or 5 would pin the same small prime in the other window at the same position (a shared zero divisor mod 10), making the consecutive windows identical. The only remaining exceptional start, 3, has first two gaps both 2, not a word in the list. These arguments reduce the infinite search to the finite shape enumeration. There is no claim about five or more gaps, or about Gilbreath's leading wall.

The key step is an unreported wheel that rules out a whole proposed shape. Compare [twin-wheel critical deletion](https://github.com/eliottcassidy2000/abstract-structures/commit/862bd39ff4ff68eba8e895d8437cbd18dbd0b98e), the [unread-prime collar](https://github.com/eliottcassidy2000/math/commit/80bec0030b95685f47a0d12b38f33237b3c6558a), and [Galois-orbit probe compression](https://github.com/eliottcassidy2000/math/commit/779b8b8d18716a6fde033789616d0ad6bd2ea075): deleting an entire class is different from distinguishing members inside it.

## Standalone Node.js replay

```js
const folds = v => {
 let u=v, word=[];
 while(u.length>1) { 
  const row=u.slice(1).map((x,i)=>x-u[i]);
  word.push(row.map(x=>Math.sign(x)).join(","));
  u=row.map(Math.abs);
 }
 return [u[0],word.join("/")];
};
const offsets=v=>v.reduce((s,d)=>(s.push(s.at(-1)+d),s),[0]);
const groups=new Map(), blocked=[];
for(let S=8;S<84;S+=2)for(let a=2;a<S-4;a+=2)
 for(let b=2;b<S-a-2;b+=2)for(let c=2;c<S-a-b;c+=2) {
 const d=S-a-b-c,v=[a,b,c,d],sorted=v.slice().sort((a,b)=>a-b);
 if (sorted[2]===sorted[3])continue;
 const off=offsets(v);
 if(![1,3,7,9].some(r=>off.every(z=>(z+r)%5)))continue;
 const [h,signs]=folds(v);
 const key=[...off.map(x=>x%10),...sorted,v.indexOf(sorted[3]),signs].join(":");
 const group=groups.get(key)||[];
 for(const [w,k] of group) if((k<=4)!==(h<=4)) {
  if([v,w].some(u=>new Set(offsets(u).map(x=>x%3)).size!==3))throw Error("unblocked small pair");
  blocked.push([S,w,v]);
 }
 group.push([v,h]);groups.set(key,group);
}
const prime=x=>{if(x<2)return false;for(let d=2;d*d<=x;d++)if(x%d===0)return false;return true;};
const actual=[2932597,11551697].map(n=>Array.from({length:85},(_,j)=>j+n).filter(prime));
const gaps=W=>W.slice(1).map((x,i)=>x-W[i]);
console.log(blocked,actual,actual.map(W=>folds(gaps(W))));
```
