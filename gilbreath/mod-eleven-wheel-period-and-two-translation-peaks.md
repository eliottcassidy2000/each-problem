# Mod-eleven translation: exact wheel period and two peaks

Use the three slope winners from the [width-25 classification](https://github.com/eliottcassidy2000/math/blob/e5273508593739eebf93b11d9ff6cfb1f72694d3/research/gilbreath-mod-eleven-tent-exact-three-scale-slopes.md). Let M(s) be the minimum positive translation of the eventual winning word at scale s. The eventual correction to span is 50 M(s). The least period of M is **111,546,435**, the full squarefree wheel product P.

Its maximum is P, attained precisely at scales divisible by P/3. Its next distinct value is **108,359,394 = 34P/35**, attained precisely when s ≡ 27(P/105) mod P. These are properties of the eventual translation profile by wheel admissibility, not claims about earliest scale of stabilization or prime occurrence.

## Why 105 classes suffice for the peaks

If an active wheel q admits c normalized shifts, fix any allowed remaining-wheel residue with representative between 1 and P/q. Increasing this representative by P/q enumerates the q residues at q. At most q−c trials fail, so M ≤ (q−c+1)P/q. For each of the three winners and each q in {11,13,17,19,23}, the bound is at most 8P/11. Thus no such active wheel can occur at either of the top two values. The other scales are exactly the 105 residue classes s=a(P/105) mod P, and are checked in the short replay. In these classes M=P for a=0,35,70, and the largest other value is achieved only at a=27.

For the period, P is already a period by CRT. Every maximal proper divisor P/q except P/3 is ruled out by the single pair 0 and P/q, since the latter is not a maximum. The remaining divisor P/3 is ruled out by s=2, where M=132, versus s=2+P/3, where M=867. Any smaller period would also imply a proper divisor of P as a period by the gcd identity for periods.

```js
const ps=[3,5,7,11,13,17,19,23], P=ps.reduce((a,b)=>a*b,1), d=11;
const inc=[0,...Array.from({length:d},(_,i)=>i+1),...Array.from({length:d},(_,i)=>d-i),0];
const shape=w=>{let z=[0],j=0;for(const v of inc)z.push(z.at(-1)+(v?((w>>j++&1)?v:-v):0));const b=Math.min(...z);return z.map(x=>x-b)};
const mask=(w,p)=>Array.from({length:p},(_,m)=>m).filter(m=>{let t=0,b=1;for(const x of shape(w)){t=(t+2*(x+m))%p;b|=1<<t}return b!==(1<<p)-1});
const winner=s=>s%3?3722040:s%105?2708826:611675;
const mod=(a,b)=>((a%b)+b)%b;
const mm=s=>{const r=ps.map(p=>s%p?mask(winner(s),p).map(x=>mod(x*s,p)):[0]);if(r.some(a=>!a.length))throw Error();const g=ps.filter((p,i)=>r[i].length===1&&r[i][0]===0).reduce((a,b)=>a*b,1);for(let m=g;m<=P;m+=g)if(ps.every((p,i)=>r[i].includes(m%p))) return m;throw Error("CRT");};
const expectations=[22309287,47805615,30421755,34321980,6561555,5870865,4849845];
if(P!==111546435||mm(0)!==P||mm(2)!==132||mm(2+P/3)!==867)throw Error("period");
ps.slice(1).forEach((p,i)=>{if(mm(P/p)!==expectations[i])throw Error("period witness");});
for(const q of ps.slice(3))
 for(const w of [3722040,2708826,611675])
  if(11*(q-mask(w,q).length+1)>8*q)throw Error("dense wheel bound");
const rows=Array.from({length:105},(_,a)=>[a,mm(a*(P/105))]);
const best=rows.filter(e=>e[1]<P).reduce((a,b)=>Math.max(a,b[1]),0);
if(best!==108359394||String(rows.filter(e=>e[1]===best).map(e=>e[0]))!=="27"
  ||String(rows.filter(e=>e[1]===P).map(e=>e[0]))!=="0,35,70")throw Error("peak ledger");
```
