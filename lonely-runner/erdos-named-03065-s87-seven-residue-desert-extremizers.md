# Transfer 783: exact seven-residue desert extremizers, not only the consecutive comb

Archive source [opus July 5 S87](https://github.com/eliottcassidy2000/math/commit/f3fc1a73c5e176a81eeba19155fb8ea88b68be8e), logical index 3065. Its label-drift mechanism and q=7 co-incidence assembly are distinct from its unproved sharp localization. Here is an all-height proof of the q=7 maximum width, including all extremizers; the finite table's wording “always consecutive” does not imply uniqueness.

Let D be seven distinct integer offsets, one per residue mod 7, normalized by min D=0. At t=p/7, gcd(p,7)=1, the phases d t form exactly the seven-grid. Label them d_0,...,d_6 by ascending phase, with wrap d_7=d_0. Put delta_i=d_(i+1)-d_i, a inverse of p mod 7 in {1,...,6}. Every delta_i≡a mod7, and their sum is zero. Let P=max delta_i and M=-min delta_i, both positive. With threshold 2/13, the net component containing p/7 has EXACT length
  (1/91)(1/P+1/M).
In particular the binding drifts are the **largest** positive and negative magnitudes, not the smallest. To prove the formula, while the circular order is fixed the gaps are 1/7+epsilon delta_i. All seven gaps <=2/13 automatically implies each gap >=1-6(2/13)=1/13>0. No label collision can occur in this component. The full feasible epsilon interval is therefore [-1/(91M),1/(91P)]; it cannot be continued after either endpoint, since the violating gap is strictly positive and no label collision has occurred.

Now P>=a and M>=7-a, giving width <= (1/91)(1/a+1/(7-a)), with equality iff every drift is in {a,a-7}. There must be exactly a negative drifts. Thus for p=1,2,3 (and their reflections) the respective maxima are 1/78, 1/156, 1/130, confirming the numeric values in S87 without a height cutoff.

All maximizing sets come from the cyclic length-seven words of a steps a-7 and 7-a steps a: form cumulative sums of the first six steps, translate by their minimum. The partial sums are distinct mod7 and stepping by a visits all residues. Cyclic rotation corresponds exactly to changing the phase origin (translate then normalize); the unique smallest partial sum gives a canonical rotation. Since seven is prime, each such nonconstant word has seven rotations. Hence there are binom(7,a)/7 normalized maximizing sets, respectively 1,5,3 for p=1,2,3. The complete maximizer lists at p=2,3:
- p=2: {0,1,2,3,4,5,6}, {0,1,3,4,5,6,9}, {0,2,3,4,5,6,8}, {0,3,4,5,6,8,9}, {0,3,4,6,8,9,12}.
- p=3: {0,1,2,3,4,5,6}, {0,2,3,4,5,6,8}, {0,2,4,5,6,8,10}.

Reflection p→7-p preserves these lists. The upper bound thus needs no bounded pattern search; however the all-maximizer family is larger than the consecutive comb. This matters for any simultaneous-resonance reduction that tries to replace equality by consecutive rigidity. This is a net-offset component theorem, not a bound on finite-W physical cover deserts, nor a proof of the source's sharp localization or unrestricted LRC.

## Replay

```js
let cnt=0,eq=[];
for(let p=1;p<=6;p++){
 let a=1;while(p*a%7!==1)a++;
 let winners=[];
 for(let mask=0;mask<64;mask++){
   let D=[0];for(let r=1;r<7;r++)D.push(r+7*((mask>>(r-1))&1));
   const L=[...D].sort((u,v)=>p*u%7-p*v%7);
   const ds=L.map((v,i)=>L[(i+1)%7]-v);
   const plus=Math.max(...ds),minus=-Math.min(...ds);
   if((plus+minus)*a*(7-a)>7*plus*minus)throw Error("bound");
   if((plus+minus)*a*(7-a)===7*plus*minus)winners.push(D.sort((x,y)=>x-y).join(","));
   cnt++;
 }
 eq.push(winners.length);
 // Generate all maximizing words with a negative drifts, independently.
 let W=new Set();
 for(let mask=0;mask<128;mask++){
   let ones=0;for(let i=0;i<7;i++)ones+=(mask>>i)&1;
   if(ones!==a)continue;
   let ds=[0];for(let i=0;i<6;i++)ds.push(ds.at(-1)+a-7*((mask>>i)&1));
   let mn=Math.min(...ds),D=ds.map(x=>x-mn).sort((x,y)=>x-y);
   if(new Set(D.map(x=>x%7)).size!==7)throw Error("residue");
   W.add(D.join(","));
 }
 if(W.size!==winners.length||winners.some(s=>!W.has(s)))throw Error("maximizers");
}
if(cnt!==384||eq.join(",")!=="1,5,3,3,5,1")throw Error("census");
console.log("PASS",cnt,eq);
```

The preceding [fixed-difference desert transfer](https://github.com/eliottcassidy2000/each-problem/commit/34746c6efa29083aaf8f3d541e5ccba306adb6a2) handles the gap function itself away from fixed denominators; this sharp q=7 result retains the ordered labels. Related archival mechanisms: [folded orbit coverage](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60).
