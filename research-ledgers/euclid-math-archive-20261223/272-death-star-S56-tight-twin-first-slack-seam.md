# Pass 272 — AP/GW tight twins: sharp first sub-threshold separation

Source [Death-star S56 / THM-996](https://github.com/eliottcassidy2000/math/commit/519f8405c3ac997c9be35e97c33534b050db3c97) identifies the canonical AP={1,...,13} and GW={1,...,11,13,24} as threshold twins. [Pass 270](https://github.com/eliottcassidy2000/each-problem/commit/57ce3304da8756720a58854f6486a688fef85268) and [pass 271](https://github.com/eliottcassidy2000/each-problem/commit/45fd0043d0fadeeca0c795ff084eea0cdebd0782) provide the exact AP slack intervals. We prove the first difference in the entire physical good sets, not just one histogram.

For 1/15<rho<=1/14, denote good sets G_AP(rho),G_GW(rho). Then
`G_GW(rho) = G_AP(rho) disjoint union E_rho disjoint union (1-E_rho)`,
where
`E_rho=[(2+rho)/5,(10-rho)/24]`
if rho<=2/29, and is empty otherwise. Thus they coincide exactly for rho>2/29. At rho=2/29 GW gains the two isolated phases 12/29 and 17/29, where AP loss is 1/29. Below that threshold and above 1/15 the mass difference is (2-29rho)/60. This explicitly locates the first loss of the threshold twin property despite equality at rho=1/14.

## 1. AP is contained in GW throughout this slate
Only speed 12 is replaced by 24. On an AP slack interval centered at a/14 (a unit), |delta|<=epsilon/min(b,14-b), epsilon=1/14-rho<1/210 and b=a^{-1} mod14. The norm ||24a/14|| is 1/7 at a=3,11 (inverse min=5), and at least 2/7 otherwise. Hence ||24x||>=1/7-24/(5*210)>1/14 in the former case, and >=2/7-24/210>1/14 otherwise. All AP phases remain good.

## 2. Any new GW phase sits next to one of four rational centers
If x is GW-good but AP-bad, then ||12x||<rho, and ||24x||>=rho. Therefore x=a/12+delta with rho/24<=|delta|<rho/12. Since a/12 with a nonunit reduces to denominator d<=6, speed d belongs to GW and would have norm <rho, contradiction. Thus a=1,5,7,11. Reflect to a=1 or 5.

At a=1, speeds 13 and 11 have positive and negative norm slopes respectively near 1/12 (norm 1/12 at center). Their safe bounds imply -(1/12-rho)/13<=delta<=(1/12-rho)/11. A detuning |delta|>=rho/24 there requires rho<=2/35, impossible in the slate.

At a=5, speeds 5 and 7 carry positive and negative slopes at 5/12. The safe bounds imply -(1/12-rho)/5<=delta<=(1/12-rho)/7. The positive detuning side would require rho<=2/31<1/15. The negative side can exist iff rho<=2/29, and its exact interval is
`5/12-(1/12-rho)/5 <= x <= 5/12-rho/24`,
i.e. E_rho above. The slope bounds here hold on the entire candidate |delta|<rho/12 because the active linear branches do not cross either zero or a half-integral cusp there.

## 3. Sufficiency
On E_rho, speed5 satisfies 5x-2>=rho and speed24 satisfies 10-24x>=rho. Every other common speed 1,2,3,4,6,7,8,9,10,11,13 has norm >1/14 throughout [31/75,149/360], which contains all E_rho on the slate. This finite assertion is checked by the two rational interval endpoints and absence of an integer multiple inside for each speed (interior half-integer extrema are maxima). Meanwhile ||12x||<=12(1/12-rho)/5<rho, so E_rho is strictly AP-bad. Reflection gives the second seam and their masses sum to (2-29rho)/60. At rho=2/29 both intervals are singletons; no mass difference yet, but the exact point sets differ.

## 4. Grid law
For any q, count AP by the closed Farey intervals and add twice the closed integer count in
`q*(2+rho)/5 <= p <= q*(10-rho)/24`
if the right endpoint exceeds or equals the left. At rho=2/29 the correction is 2*1[29|q]. Thus a single nonresonant q=29 separates the near-threshold named points even though the actual 1/14 census is blind. The very first unconstrained sub-threshold histogram separation over all q is already q=24 (speed24 is identically zero on it; AP has eight points of positive loss 1/24); the archive q70 observation concerned the resonant grid scan. The direct q<24 scan has no differing point.

## Replay
224,250 exact tests q=2..300, all p, thresholds {1/14,2/29,3/44,4/59,67/1000}. Direct minimum-residue GW good indicator equals the AP indicator OR the two extra windows; the two branches never overlap AP. Also checked each q below24 for complete named equality and q24 for first histogram separation. All using integer inequalities. Code:
```js
const A=Array.from({length:13},(_,i)=>i+1), B=[...A.filter(v=>v!==12),24];
for(let q=2;q<=300;q++)for(let p=1;p<q;p++)for(let [num,den] of [[1,14],[2,29],[3,44],[4,59],[67,1000]]){
 let L=V=>Math.min(...V.map(v=>Math.min(v*p%q,q-v*p%q)));
 let ap=L(A)*den>=num*q,gw=L(B)*den>=num*q,more=false;
 for(let x of [p,q-p])if(5*x*den>=q*(2*den+num)&&24*x*den<=q*(10*den-num))more=true;
 if(gw!==(ap||more)||(ap&&more))throw Error([q,p,num,den]);
}
```

This compares the two known tight families; no assertion that they exhaust primitive tight families or that LRC(14) holds follows.
