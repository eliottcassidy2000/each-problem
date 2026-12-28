# Transfer 2631 — Exact largest-stalk zipper for AP12 with a single far tail

Source https://github.com/eliottcassidy2000/math/commit/9bb65e70a60f1303e2d34078171496fc7071083c (S193/HYP-3029). The archive's exact largest-component key splits its finite target-word bank. Prove an all-height part of that descent and identify its exact eventual cutoff.

At strict threshold h∈(0,1/2), fix a core safe component I=(l,r), add integer speed w, and intersect with tail strips ((j+h)/w,(j+1−h)/w). Every resulting component has length at most (1−2h)/w. It attains this length on I iff there exists an integer j in [wl−h,wr−(1−h)]. Equality at an interval endpoint is allowed because both intervals are open. This is a literal integer-floor test. In particular if w|I|>=2−2h then that interval of possible j has length at least one; some full tail strip survives. Thus for every sufficiently high single tail the longest strict component gives w **exactly**: its length is (1−2h)/w. This is a proof of exact-stalk injectivity along a fixed-core far-tail family, not a claim for arbitrary multiple-tail packets.

For C=1..12, h=1/14 the core has 12 open intervals and longest length 1/168. Therefore all w>=312 attain a full strip. The exact finite remainder test w=13..311 sharpens the eventual cutoff to **297**. Last failure is w=296; first successful w=155, but success is not monotone until the cutoff. Hence the largest exact component is 6/(7w) for all w>=297 and reconstructs w by division, including the enormous mixed zipper rows in transfer 2630.

Exact integer replay for the cutoff, with L=388080:
```js
let L=388080,events=[];for(let v=1;v<=12;v++)for(let k=0;k<v;k++){let t=k*L/v,d=L/(14*v),lo=t-d,hi=t+d;if(lo<0)events.push([0,1],[hi,-1],[lo+L,1],[L,-1]);else events.push([lo,1],[hi,-1])}
let e=new Map();for(let [x,z] of events)e.set(x,(e.get(x)||0)+z);let I=[],c=0,prev=0;for(let x of [...e.keys()].sort((a,b)=>a-b)){if(!c&&x>prev)I.push([prev,x]);c+=e.get(x);prev=x}
let ok=w=>I.some(([l,r])=>Math.ceil((14*w*l-L)/(14*L))<=Math.floor((14*w*r-13*L)/(14*L)));
let first=0,last=0;for(let w=13;w<=312;w++){if(ok(w)){if(!first)first=w}else last=w}
if(I.length!==12||Math.max(...I.map(x=>x[1]-x[0]))!==2310||first!==155||last!==296)throw Error([first,last]);
```

This establishes a concrete all-height zipper: the coarse owner labels might repeat many times, but the largest strict length already acts as the exact tail coordinate beyond the cutoff. One need not evaluate a global histogram. The early target-word collisions at 159/117 and118/104 are below this branch and still need their specific local analysis.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/a738ca1d696da2bc8bd27d575454a6bd577b93b9 — ghost-cycle obstruction: local data must be sufficient for the proposed lift
- https://github.com/eliottcassidy2000/math/commit/eefb4487ddc74aa95493c76dfc92852f930dba94 — spread ladder: retain the exact scale before concluding a bound
- https://github.com/eliottcassidy2000/math/commit/b37e1e61cd2b279e152895402392690583876dcc — small-witness escape atlas: finite exceptional rungs require a literal test

Peer parallel: Lagrange's exact positive peak continuation until a wall is another affine local coordinate. Here the first full strip is an integer endpoint test and the eventual width is exactly reciprocal height.
