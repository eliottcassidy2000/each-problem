# Transfer 416 — exact equality classification on ten-of-twelve cores plus three arbitrary extras

Frozen final-index4127 S128c60. Read [THM-1061](https://github.com/eliottcassidy2000/math/commit/6ddf0572170394a9ad1ea6eb83ee1113c0ca6b6d). Its far-three covering census has 3,408,751 finite cases; the asserted all-scale horn scaling is reported as measured, not independently proved. We avoid that inference with a nested exact-tail certificate. [Transfer414](https://github.com/eliottcassidy2000/each-problem/commit/ce7708242788e13ea02b2d47c00038f8df2b697c) gives absolute three-fast cutoff 78; [transfer415](https://github.com/eliottcassidy2000/each-problem/commit/f147b73bf6bb191968efe26c8a6891d257448a7c) classified two extras.

**Theorem.** Let P be any ten-element subset of {1,...,12}. Adjoin any three distinct positive integer speeds not in P (no far, covering, gap, or ratio restriction). The 13-speed family V satisfies M>=1/14. Equality occurs exactly for {1,...,13} and {1,...,11,13,24}. In particular every covering family within this core range has strict clearance >1/14, since neither equality set contains a multiple of 14. This classification is for a set of speeds, not labeled representations. General LRC remains open.

**All-scale proof architecture.** Let the three extras be w<v<u.
- If w>=78, transfer414 yields strict clearance even with arbitrary phases on the extras.
- Otherwise w<78. Compute the longest exact open safe component of P∪{w}, length L>0 for all 4422 such initial cards. On that component the exact largest possible one-runner bad fraction at v is f(vL)=(k/7+min(1/7,r))/(k+r), k+r=vL. For two distinct extras, if vL>=2/7 then f<=1/2 with equality only at vL=2/7, while u>v is strict. Thus for v>=ceil(2/(7L)) both fit at some strict safe time. This cutoff is <=52 for every initial card.
- Otherwise enumerate v from w+1 below that cutoff, excluding P. For these 3143 pairs form the longest exact safe component of P∪{w,v}, length L'>0 verified in each. If u>1/(7L'), the length of an individual bad arc is <L', so it cannot cover the component. Therefore all u>=floor(1/(7L'))+1 are discharged; these cutoffs are <=63. Only the 2937 actual third-speed cards below their local cutoffs remain. This recursively bounds every possible unbounded branch, without an empirical all-scale ratio law.
- Exact interval sweep of those cards gives 77 zero-length representations, comprising precisely the two tight sets. At t=1/14 both of these have clearance>=1/14. Continuity then certifies equality: a strict larger maximum would give a positive-width strict interval. All other scanned cards have positive-length intervals, so strict witnesses exist.

This improves the previous 2-extra classification by one physically arbitrary speed, includes low-speed regimes absent from the source census, and reduces the last finite horn from millions to 2937 (different enumeration/stronger domain, so this is not a claim that source implementation was redundant). No lower-order LRC theorem needed for the restricted proof.

**Replay.** Use D=14*lcm(V), every endpoint lies on its integer grid. Touching intervals can discard isolated equality but never a strict positive-width interval.
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function safe(V){let D=V.reduce((a,b)=>a*b/gcd(a,b),1)*14;if(!Number.isSafeInteger(D))throw Error("D");let A=[];for(let v of V){let T=D/v,h=T/14;for(let i=0;i<v;i++){let x=i*T,lo=x-h,hi=x+h;if(lo<0)A.push([0,hi],[lo+D,D]);else A.push([lo,hi]);}}A.sort((a,b)=>a[0]-b[0]);let end=0,L=0;for(let [l,h] of A){if(l>end)L=Math.max(L,l-end);end=Math.max(end,h)}if(end<D)L=Math.max(L,D-end);return{D,L}}
let small1=0,small2=0,small3=0,maxcut1=0,maxcut2=0,tight=new Set(),reps=0;
for(let a=1;a<=12;a++)for(let b=a+1;b<=12;b++){
 let P=Array.from({length:12},(_,i)=>i+1).filter(x=>x!==a&&x!==b);
 for(let w=1;w<78;w++)if(!P.includes(w)){
  let s=safe([...P,w]);small1++;if(!s.L)throw Error("zero initial");
  let cut1=Math.ceil(2*s.D/(7*s.L));maxcut1=Math.max(maxcut1,cut1);
  for(let v=w+1;v<cut1;v++)if(!P.includes(v)){
   let t=safe([...P,w,v]);small2++;if(!t.L)throw Error("zero pair");
   let cut2=Math.floor(t.D/(7*t.L))+1;maxcut2=Math.max(maxcut2,cut2);
   for(let u=v+1;u<cut2;u++)if(!P.includes(u)){
    let z=safe([...P,w,v,u]);small3++;
    if(!z.L){let V=[...P,w,v,u].sort((a,b)=>a-b);tight.add(V.join(","));reps++;}
   }
  }
 }
}
console.log({small1,small2,small3,maxcut1,maxcut2,reps,tight:[...tight]})
// 4422,3143,2937,52,63,77, two tight sets stated above
```

Three archive lenses: [three-killer measure horn](https://github.com/eliottcassidy2000/math/commit/413237aec91a5315cc88ebc25788b36d47f73375), [finite horn and scaling audit](https://github.com/eliottcassidy2000/math/commit/be02ffff42554ee22eda56e5ef9bfcb04fef075b), [two-killer source](https://github.com/eliottcassidy2000/math/commit/18e36fef675bed99ca7f932d70afc23b02f23b46). The peer [exact phase overlap](https://github.com/eliottcassidy2000/each-problem/commit/2557f5fbf98e913893ed95a4c21d2a7919210305) keeps named interval boundaries; here the recursion recomputes the largest actual component before each next speed. The next concrete target: for nine-of-twelve cores plus four arbitrary extras, begin 208 cutoff, compute nested local cutoffs rather than one large Cartesian box. No unrestricted conjecture proof or claimed global Fourier bound.
