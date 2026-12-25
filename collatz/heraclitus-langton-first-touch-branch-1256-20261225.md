# Langton ant: first-touch silent branching beyond the aligned-transcript prune

25 Dec 2026. Continues [exact complete silent set and inverse pruning](https://github.com/eliottcassidy2000/each-problem/commit/375ccf78f3141018521013d761e6e553d4956ea1). With first ten-square reference E+AB and certificate 10, this is a bounded exact search of distinct joining histories, not a fixed 10-bit decoration cube or a claim that nine is impossible globally.

At the certified entry, pick a future-silent site z. Follow the reference inverse trace until its first touch of z; change its colour just before that step. This is exactly equivalent to toggling z at the reference entrance, since no earlier inverse step reads it. Now follow the *different* inverse trajectory, recording touched sites. At each earlier state prune every black site in the complete entry-silent set that is not touched in this new inverse trace. By the earlier theorem those deletions preserve the new entire forward transcript until entry and the certified infinite future afterwards. Thus this branches distinct pasts that join the same aligned future, rather than preserving the old past.

The scan considers every first-touch site on the first 15,000 steps of the reference inverse trace, restricted to the full exact silent set, excluding the ten previously replayed cube sites. For each branch run through reverse step 30,000 measured from entry, computing the exact pruned black count at every step. There are **1,256 first-touch branches**, totalling **33,590,011 exact reverse steps**. No branch produces a pruned seed of size≤10; the minimum is 11, uniquely attained as a branch minimum by site (3,8), first touch reverse step5713, at reverse time7146. Its north-facing origin seed is precisely the first source ten plus the site (3,8). The original ten remains smaller. The direct literal forward replay of this new eleven and the original ten to 7146 steps reaches the same pose (-13,-21), south. Their board difference is exactly {(3,8)}, which is in the proven complete silent set. Their *transient* turn transcripts differ at 272 positions. This is an exact demonstration of the intended past-variation / common-future mechanism, not merely matching prefix parities. The eleven is a superset of the ten, so the claim is not that it is the best known irredundant eleven.

The next untested branch space consists of two or more newly touched silent sites along the altered past, or different entry/spine data. No global exclusion of nine, no Collatz conclusion.

## Replay

Obtain stats=silentStats(q,q11) exactly from the previous publication, using its pinned certificate data. The following pure integer replay uses x·10^6+y as unique coordinate code; the explored time bound is 30,000, so both coordinates remain far inside the nonaliasing range |y|<500,000. All counters and codes below fit in exact JS integer range. In the mark set, no site may be toggled twice until the distinct first-touch phase, and later unused silent black sites are pruned concurrently.
```js
function searchFirstTouch(stats) {
const D=[[0,1],[1,0],[0,-1],[-1,0]],E=[[-2,1],[0,6],[1,7],[2,0],[3,3],[3,9],[6,5],[7,1]],A=[9,-2],B=[11,-3],C=[11,-2],W=1000000,key=(x,y)=>x*W+y,unkey=z=>{let x=Math.round(z/W);return [x,z-x*W]};
function walk(list,n){let s=new Set(list.map(([x,y])=>key(x,y))),x=0,y=0,h=0;for(let i=0;i<n;i++){let z=key(x,y),hit=s.has(z);if(hit)s.delete(z);else s.add(z);h=(h+(hit?3:1))&3;x+=D[h][0];y+=D[h][1]}return {s,x,y,h}}
const S=new Set(stats[0].silentSites.map(z=>key(...z.split(",").map(Number)))),rays=stats[0].bexample.map(([z,p])=>{let [x,y]=z.split(",").map(Number);return [x,y,p[0]-x,p[1]-y]});
function silent(z,x,y){if(S.has(z))return true;for(let [u,v,dx,dy]of rays){let a=(x-u)/dx;if(Number.isInteger(a)&&a>=1&&y-v===a*dy)return true}return false}
let st=walk([...E,A,B],7146),st2=walk([...E,B,C],7130),st3=walk([...E,A,B,C],7134),exclude=new Set([...st.s].filter(z=>!st2.s.has(z)||!st3.s.has(z)).concat([...st2.s].filter(z=>!st.s.has(z)),[...st3.s].filter(z=>!st.s.has(z))));
let b=st.s,x=st.x,y=st.y,h=st.h,touched=new Set(),rem=[...b].filter(z=>silent(z,...unkey(z))).length,attempts=0,reads=0,best=Infinity,witness=null,hist={};
function branch(z0,entryT){let s=new Set(b),touch=new Set(touched),xx=x,yy=y,hh=h,rr=rem;if(s.has(z0)){s.delete(z0);rr--}else{s.add(z0);rr++}let local=Infinity,time=0;
for(let t=entryT;t<=30000;t++){xx-=D[hh][0];yy-=D[hh][1];let z=key(xx,yy),hit=s.has(z);if(!touch.has(z)){if(hit&&silent(z,xx,yy))rr--;touch.add(z)}if(hit)s.delete(z);else s.add(z);hh=(hh+(hit?3:1))&3;let n=s.size-rr;reads++;if(n<local){local=n;time=t}if(n<best){best=n;let marks=[...s].filter(z=>touch.has(z)||!silent(z,...unkey(z)));witness={entryT,time:t,z:unkey(z0),pose:[xx,yy,hh],black:marks.map(z=>{let [ax,ay]=unkey(z),u=ax-xx,v=ay-yy;for(let j=0;j<hh;j++)[u,v]=[-v,u];return [u,v]})};if(best<=9)return local;}}
return local}
for(let t=1;t<=15000;t++){let nx=x-D[h][0],ny=y-D[h][1],z=key(nx,ny),hit=b.has(z);
 if(!touched.has(z)&&!exclude.has(z)&&silent(z,nx,ny)){attempts++;let a=branch(z,t);hist[a]=(hist[a]||0)+1;if(best<=9)break}
 x=nx;y=ny;if(!touched.has(z)){if(hit&&silent(z,x,y))rem--;touched.add(z)}if(hit)b.delete(z);else b.add(z);h=(h+(hit?3:1))&3;
}
return {attempts,reads,best,witness,hist};
}
const result=searchFirstTouch(stats);
if(result.attempts!==1256||result.reads!==33590011||result.best!==11||result.hist[11]!==1||result.witness.z.join()!=="3,8"||result.witness.entryT!==5713||result.witness.time!==7146)throw Error("branch audit");
```

This is a useful restricted control for the user's Collatz proposal: a matching future does not require matching all past moves, and changing an actually touched coordinate is necessary to escape the purely transcript-preserving pruning family. In Collatz an identical aligned infinite parity word uniquely fixes the current integer; ant board geometry has independently invisible coordinates, so this exact mechanism cannot simply be copied as a parity perturbation.