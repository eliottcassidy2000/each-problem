# Singleton visits, not singleton coverage, give a sharper wheel veto

The [repeat-guard atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/f378e9211d985efd02498626cb9e0a05d1a0f482/abstract-concepts/gilbreath-synchronized-wheel-exact-run-matching-and-repeat-guard.md) uses same-parity runs to measure distinct coverage. Apply its actual walk constraint to **occurrence counts**. This continues the [two-class mod-15 veto](three-loss-sharp-mod15-two-class-veto.md). The new mark has a simple definition even at larger wheels: count primes P for which **neither P−2 nor P+2 is coprime to the wheel**. These are precisely the isolated unit sites in the lift z=−P/2 mod W. Count just the first N labels as before.

For synchronized H≡−2 mod W, z has increments 2t−1, thus odd positive steps or −1 within adjacent unit pairs. Since 3 divides W every connected unit component is a singleton or a pair; the lift cannot visit components out of order. Divide each consecutive block of singleton components into maximal runs with all sites of the same parity (parity of the *lifted integers*, not a label assigned independently of the lift). A run copy contributes at most one occurrence: visiting two would require an opposite-parity intervening site within the run. Counting one occurrence per run does not assume equidistribution or discard repeated residues in different laps.

Let R be the run count per wheel turn. The finite gap-price cap gives net displacement D=2Q−N=172872439636. All visited singleton sites lie between the initial and final lift positions: an initial/final backstep can only move within a pair, and changes no singleton in this span. For maximal D, write D=qW+r. The number of run intervals meeting [a,a+D] is qR plus the number of run intervals (including translated copies) meeting [a,a+r]. One proof is to count all run starts up to the right endpoint and subtract all run ends strictly below the left endpoint. Increasing the right endpoint by W adds R. The latter count can be maximized by a one-period sweep; when shifting an interval right by one, add the run starts newly included and subtract the run ends now excluded. This is an upper bound even if a very short remainder interval touches the continuous hull of a run between two actual sites. For the complete interval at this D (D≥W) no such issue arises. Ignoring the extra condition of exactly N steps, this occurrence envelope is sharp in the lifted-wheel model: select one site in each intersected run, adjacent runs in the same singleton block have opposite parity, and any intervening complete pair supplies an adapter for the prescribed entry and exit parities (bounce once if needed). Start and stop at the first and last selected sites. The cap for N actual gaps remains a necessary count condition only.

Exact results for the same N=345744867380 and Q≤259308653508:

| W | isolated unit classes | parity runs per turn | maximum count from envelope | share allowed | share under uniform classes |
|---:|---:|---:|---:|---:|---:|
| 105 | 18/48 | 14 | 23049658619 | 6.666667% | 37.5% |
| 1155 | 210/480 | 154 | 23049658621 | 6.666667% | 43.75% |
| 15015 | 2790/5760 | 1974 | 22727285776 | 6.573427% | 48.4375% |
| 255255 | 47610/92160 | 32934 | 22304679362 | 6.451196% | 51.660156% |

For modulus 105 this is already a **30.8333 percentage-point deficit**, as opposed to the 18.3333-point two-class screen mod 15. The exact numerator differs by only one from the mod-15 bound, but the measured sets are different and the reference masses are not close. The larger marks can tolerate more analytic error but are at larger moduli; no analytic estimate of actual consecutive-prime counts is claimed. We have exchanged a small interval count on the full conductor for one explicit union-of-residues question at a choice of wheels.

```js
const N=345744867380n,Q=259308653508n,D=2n*Q-N;
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(const [W,K,R,B] of [[105,18,14,23049658619n],[1155,210,154,23049658621n],
 [15015,2790,1974,22727285776n],[255255,47610,32934,22304679362n]]){
 const u=Array.from({length:W},(_,i)=>i).filter(i=>gcd(i,W)===1), U=new Set(u);
 const solo=z=>!U.has((z+W-1)%W)&&!U.has((z+1)%W);
 // The first and last units are paired because ±1 and ±2 are all units.
 const runs=[];
 for(let j=0;j<u.length;j++){
  if(!solo(u[j])||(j>0&&solo(u[j-1])&&(u[j]-u[j-1])%2===0))continue;
  let k=j;
  while(k+1<u.length&&solo(u[k+1])&&(u[k+1]-u[k])%2===0)k++;
  runs.push([u[j],u[k]]);
 }
 const r=Number(D%BigInt(W)), starts=new Uint8Array(W), ends=starts.slice();
 for(const [a,b] of runs){starts[a]++;ends[b]++;}
 let x=runs.filter(([a])=>a<=r).length,best=x;
 for(let a=0;a<W-1;a++){x+=starts[(a+r+1)%W]-ends[a];best=Math.max(best,x);}
 const count=(D/BigInt(W))*BigInt(runs.length)+BigInt(best);
 if(u.filter(solo).length!==K||runs.length!==R||count!==B)throw Error(W);
}
```
