# All-phase low-exit contact mask removes a majority at the physical seven-clock

Extends [the base-phase dyadic contact mask](./seventeen-cross-cycle-dyadic-exit-mask.md) and [explicit low-exit mixed-phase guards](./seventeen-low-exit-mixed-phase-three-guard.md), corrected commit df043a52f83ad4297d58b9e0a0a20e198dfddd88. We now allow each ending phase of the three negative cycles, including the *same* seven-cycle. All contacts here are precise affine equalities yielding a smaller positive coalescing source. The separate [high actual valuation e>=5 switch](https://github.com/eliottcassidy2000/each-problem/commit/d7718d29) is credited rather than re-proved.

Fix L>=3,q odd positive, x=2^{11L+1}q−17, J=7L. Its first J odd forward steps are the rising seven-cycle lift, then a forced a>=2. The actual low first exits a=2,3,4 are the only branches explored here. Upon overshooting a cycle's expected exponent a_ref at phase p, the negative rational reference is −c/2^E, where c is its next periodic magnitude and E=a−a_ref. Each further tail step takes (H,E)→(3H+2^E,E+b). At a terminal reference contact H/2^E, the alternative tail exponent total is E+a_ref, while the actual is E+1. If their lengths are t',t respectively, take the alternate periodic prefix of length J'=7L+t−t' ending at the selected phase. Let C(prefix) be its exact cyclic exponent sum. The valuation saving is

    Δ=11L−C(prefix)+1−a_ref.

For Δ>=1 and J'>=0 the alternate root is positive odd and x'+p'=2^{−Δ}(x+17), hence strictly smaller. The proof is the same terminal-residue transfer as the companion; it does not require another marked root already present at the same X.

For every phase, retain the maximum alternate tail length at a given H,E. This is optimal for gross saving because periodic prefix cost decreases strictly as its length decreases. At the finite depth below E<=18 and L>=3, this choice always has J'>=0 since t'<=E. The ten phase data in fixed order are:
- cycle1: next c=1, a_ref=1;
- phase5 and7: c=7,5, a_ref=1,2;
- phases17,25,37,55,41,61,91: c=25,37,55,41,61,91,17 and a_ref=1,1,1,2,1,1,4.

## 1. Physical finite-L majority

Count first contacts only: do not extend an actual low-exit prefix once any phase gives Δ>=1. A word's exact dyadic cylinder weight over odd positive q is 2^{-E}, as proved in the companion. High first exits (actual a>=5, i.e. initial E>=4) are marked separately via the prior high-exit theorem; no high prefix continuation is used here. The sorted finite truncation through E=18 gives:

    L        total marked numerator (denominator 262144)
    3        135460
    6        137813
    9        139312
    12       139710
    15       139874
    18       139895
    24       139895

Thus already L=3 has certified marked fraction 135460/262144 > 1/2. For fixed tail pair, increasing L never reduces Δ: on cycle1 it increases by4; on cycle5 seven further periodic edges cost10 or11 versus original11; on the seven-cycle itself it is constant. Hence the L=3 lower bound holds for every L>=3. The untruncated high initial tail E>18 adds one further numerator at denominator2^18; retaining the truncated bound alone suffices. This is a dyadic majority **after** the actual finite corridor, at its forced exits, not a ternary inverse collar and not merely an eventual-L measure.

## 2. Stable larger bank

At E<=20 choose each available contact with any sufficiently large corridor giving a positive saving. Same-cycle savings are exactly independent of L once J'>=0, while the faster cycles eventually save. The resulting stable first-hit counts E1,...,20 are

    0,0,0,1,1,2,3,7,17,38,81,159,321,623,1173,
    2255,4198,7799,14553,26723.

All these chosen contacts are physically valid for L>=24, by checking the finite tail-length thresholds. The truncated numerator at E17 is 66048/131072=129/256, already greater than half; at E20 it is 615409/1048576, about .58690. Again the infinite high-initial tail adds one numerator. The low actual branches alone produce all the extra hits apart from the high exits explicitly credited above.

## 3. Exact streaming replay

Each alternate carrier contains extensions of all earlier dyadic tails; max length per H suffices. The actual carrier retains multiplicities of (H,t), not H alone, because the physical prefix alignment depends on length. An earlier surviving word remains eligible to append every larger denominator exponent, hence carriers retain older entries. All arithmetic through E20 is exact Number arithmetic by the denominator/numerator bound from the base-phase mask.

```js
const cs=[1,7,5,25,37,55,41,61,91,17],
 ar=[1,1,2,1,1,1,2,1,1,4], A=[1,1,1,2,1,1,4];
const Ls=[3,6,9,12,15,18,24];
let ext=cs.map(()=>new Map()), evs=Ls.map(()=>new Map()),Ts=Ls.map(()=>0);
let stable=new Map(),T=0,maxL=0,counts=[];
function delta(j,d,L){
 let J=7*L+d;if(J<0)return -Infinity;
 if(j===0)return 4*L-d;
 if(j<=2){
   let S=Math.floor(J/2)*3+(J%2?(j===1?2:1):0);
   return 11*L-S+1-ar[j];
 }
 let i=j-3,S=Math.floor(J/7)*11;
 for(let k=1;k<=J%7;k++)S+=A[(i-k+7)%7];
 return 11*L-S+1-ar[j];
}
function scan(ev,E,banks,L){
 let cur=new Map(ev),hit=0;
 if(E<=3)cur.set(-25*32+1,(cur.get(-25*32+1)??0)+1);
 else hit++; // credited high initial exits a=E+1>=5
 for(let[k,mult]of cur){
   let t=((k%32)+32)%32,H=(k-t)/32,ok=false,best=Infinity;
   for(let j=0;j<10;j++){
     let t2=banks[j].get(H);
     if(t2===undefined)continue;
     let d=t-t2;
     if(L!==null){if(delta(j,d,L)>0){ok=true;break}}
     else {
       let minL=Math.max(1,Math.ceil(-d/7));
       if(j>=3){if(delta(j,d,minL)>0){ok=true;best=Math.min(best,minL)}}
       else for(let b=minL;b<=3*E+4;b++)if(delta(j,d,b)>0){
         ok=true;best=Math.min(best,b);break;
       }
     }
   }
   if(ok){hit+=mult;if(L===null)maxL=Math.max(maxL,best);continue}
   let key=(3*H+2**E)*32+t+1;
   ev.set(key,(ev.get(key)??0)+mult);
 }
 return hit;
}
for(let E=1;E<=20;E++){
 let banks=cs.map((c,j)=>{
   let m=new Map(ext[j]);if(!m.has(-c))m.set(-c,1);return m;
 });
 if(E<=18)for(let[i,L]of Ls.entries())Ts[i]=2*Ts[i]+scan(evs[i],E,banks,L);
 let hit=scan(stable,E,banks,null);T=2*T+hit;counts.push(hit);
 for(let j=0;j<10;j++)for(let[H,t]of banks[j]){
   let z=3*H+2**E,p=ext[j].get(z);
   if(p===undefined||t+1>p)ext[j].set(z,t+1);
 }
 // Free finite-L carriers once their requested depth has been certified.
 if(E===18){if(Ts.join()!=="135460,137813,139312,139710,139874,139895,139895")throw Error("physical");evs=[]}
}
if(T!==615409||maxL!==24||
 counts.join()!=="0,0,0,1,1,2,3,7,17,38,81,159,321,623,1173,2255,4198,7799,14553,26723")
 throw Error("stable replay");
console.log(Ts,T,maxL);
```

For the stable search, d=t−t' lies between −E and E. For cycles1/5 a sufficiently large L always gives positive saving (indeed the displayed finite upper loop 3E+4 dominates the worst offset). For the seven-cycle it is independent of L once J' is nonnegative, so one exact comparison suffices. Thus no hidden unbounded search occurs.

## Scope

The theorem provides a physical dyadic exit majority by finite denominator depth18, uniformly for L>=3. It removes only those addresses with a verified exact same-length coalescing contact; the other odd-q addresses are not decided. The result neither settles what occurs after longer exits nor proves unrestricted Collatz. It complements the prior high-exit theorem and the independent ternary masks by using later low-exit mixed-phase contacts.
