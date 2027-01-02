# Exact first-chamber resonant neighborhoods by named residue endpoints (S87e)

2027-01-02, Cauchy. [S87e](https://github.com/eliottcassidy2000/math/commit/99a9e024c0413b38ac40fbe30b72f7ba555310f1) incorporates [S32b](https://github.com/eliottcassidy2000/math/commit/591d9f86), whose actual broadcast proof was read. Its rate-V bound at c=a/b is delta=(q-b)/(qbV) when b<q, V=max(E)-min(E). This is a global valid lower bound, but it forgets the named residue extrema. Here is a sharper exact first-chamber compiler, not an unrestricted wide-V floor.

## Formula

Fix sign sigma=±1 and let u≥0 denote time t=c+sigma*u. Partition E into occupied residues j=ae mod b, and in each cluster sort the signed velocities sigma*e. For consecutive occupied residue classes j,j' cyclically, let g=(j'-j mod b)/b (using g=1 for a sole residue cluster). Write s=min signed velocity in next cluster minus max signed velocity in current cluster. Until the first distinct-cluster collision, the complete consecutive cyclic gap multiset consists precisely of:

- intercluster affine gaps g+s*u;
- intracluster affine gaps (v_next-v_current)*u.

The first boundary is U=min_{s<0} g/(-s), infinity if no negative slope. All g+s*u are strictly positive for 0<u<U, so the lifted cluster ordering stays valid, including the seam. Within each cluster signed velocities are strictly sorted for u>0. The first time in [0,U] when the largest gap can be <=1/q is given by the intersection of these linear inequalities. Negative slopes with g>1/q impose u≥(g-1/q)/(-s), so L is their maximum with 0. Positive slopes impose upper bounds u≤(1/q-g)/s; intracluster gaps impose u≤1/[q(v_next-v_current)]; permanently too-large zero slopes make the interval empty. Intersect all the upper bounds with U; call this upper B. If L≤B, the first unsafe time is L (possibly the boundary U); otherwise all 0<u<U are safe. Thus R_local=L if L≤B and U otherwise. At collision the formula extends continuously for the maximum gap. The actual guaranteed radius is max(R_local,delta). Each half separately can be used; no additivity of overlapping neighborhoods is asserted.

The original delta is justified globally: subtract the midpoint velocity so every point moves by at most V*u/2. An empty gap of length ≥1/b retains an empty central interval of length at least 1/b−V*u. This does not require the original endpoints to remain adjacent.

## Exact finite results

Enumerate every anchored primitive E⊂{0,...,14} containing 0, with |E|=8..13, and all reduced a/b in [0,1), b≤6. 9892 shapes and 237408 signed center cases. 234992 guaranteed radii strictly improve over the archive rate-V. Three independent literal phase tests inside each computed half-neighborhood give 712224 inequalities, zero failures.

|size|signed cases|strict improvements|
|---|---|---|
|8|82344|82286|
|9|72072|71762|
|10|48048|47374|
|11|24024|23272|
|12|8736|8272|
|13|2184|2026|

Largest improvement factor in this box = 98/5: E={0,1,2,4,5,6,7,14}, c=1/6, positive side; original delta=1/588, local certified radius=1/30. The collision cap is only a first-chamber certificate; continuing into the next chamber may certify more.

This connects to the peers' timed-root-degree decoder: restoring literal time and velocity labels is precisely what allows the sharper slope read, whereas contact-time union alone discards the multiplicities. It is a geometric witness-bank refinement, not proof of universal LRC or the wide-cluster extremum.

## Archive lenses

- [Simultaneous far-region peel](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L30129-L30137) keeps exact local mass charges rather than successive crude shrinkage.
- [Higher-order code pseudoprobabilities](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51571-L51579) retains joint constraint atoms rather than marginal estimates.
- [Exceptional Lie/tournament register](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L64521-L64529) is a contrast: equality of a scalar count does not produce the actual incidence map.
- [Local edits versus reads](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md) motivates the endpoint-specific charge.

## Reproducible exact integer replay (JavaScript)
```js
console.log(Function("function gcd(a,b){while(b)[a,b]=[b,a%b];return a}\nfunction cmp(a,b){if(a===null)return b===null?0:1;if(b===null)return -1;return a[0]*b[1]-b[0]*a[1]}\nfunction min(a,b){return cmp(a,b)<=0?a:b}function max(a,b){return cmp(a,b)>=0?a:b}\nfunction rad(E,a,b,sgn,q){let G=Array.from({length:b},()=>[]);for(let e of E)G[(a*e)%b].push(sgn*e);let J=G.map((x,i)=>x.length?i:-1).filter(i=>i>=0);for(let g of G)g.sort((x,y)=>x-y);let U=null,lower=[0,1],upper=null;for(let i=0;i<J.length;i++){let j=J[i],j2=J[(i+1)%J.length],g=j2-j+(j2<=j?b:0),s=G[j2][0]-G[j].at(-1);if(s<0){U=min(U,[g,-s*b]);if(g*q>b)lower=max(lower,[g*q-b,-s*b*q])}else if(s===0){if(g*q>b)upper=[-1,1]}else upper=min(upper,[b-g*q,s*b*q]);for(let t=1;t<G[j].length;t++)upper=min(upper,[1,q*(G[j][t]-G[j][t-1])])}let R=cmp(lower,U)<=0&&cmp(lower,upper)<=0?lower:U;let V=E.at(-1)-E[0],old=[q-b,q*b*V];R=max(R,old);return [old,R,U]}\nfunction gap(E,t){let [num,den]=t;if(den<0){num=-num;den=-den}let A=[...new Set(E.map(e=>((e*num)%den+den)%den))].sort((x,y)=>x-y),g=A[0]+den-A.at(-1);for(let i=1;i<A.length;i++)g=Math.max(g,A[i]-A[i-1]);return [g,den]}\nlet counts=Array.from({length:14},()=>[0,0,0]),best=null,checks=0,shapes=0;\nfor(let m=1;m<1<<14;m++){let E=[0];for(let i=1;i<=14;i++)if(m>>(i-1)&1)E.push(i);let k=E.length;if(k<8||k>13||E.reduce(gcd)!==1)continue;shapes++;for(let b=1;b<=6;b++)for(let a=0;a<b;a++){if(gcd(a,b)!==1)continue;for(let sg of [-1,1]){let [old,R]=rad(E,a,b,sg,7);counts[k][0]++;if(cmp(R,old)>0)counts[k][1]++;if(R!==null){let ratio=R[0]*old[1]/(R[1]*old[0]);if(!best||ratio>best.ratio)best={E,a,b,sg,R,old,ratio};let [r,s]=R;for(let j of [1,3,7]){let t=[8*a*s+sg*j*r*b,8*b*s],g=gap(E,t);if(g[0]*7<=g[1])throw Error(JSON.stringify({E,a,b,sg,R,t,g}));checks++}}else counts[k][2]++}}}\nreturn {shapes,counts,best,checks};")());
```
All rational comparisons are integer cross products within safe integer precision in this finite bank. Null denotes infinity. The three sample tests for each signed radius are at fractions 1/8,3/8,7/8 of that radius; the formula itself supplies all-interior validity.
