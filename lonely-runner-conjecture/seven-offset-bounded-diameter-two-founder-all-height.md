# Seven offsets of diameter at most 13: all-height two-founder theorem and the first non-residue cover

Archive transfer 556, frozen index 4267, the combined [mac-mini S126+S127 handoff](https://github.com/eliottcassidy2000/math/commit/09070d5378647de6c5c75da8fb51856a87a0281c). S126 was already reviewed in transfer 555; this is a combined-record revisit, not two new historical sessions. Source S127 names dyadic descent, structured duty invariants, trajectory base rates and Cantor–Bendixson filtration. Here the previous [consecutive seven theorem](https://github.com/eliottcassidy2000/each-problem/commit/dc56b72060434dacbd9651d594d90d2321b3e658) and the peer's [independent both-founder one-hole extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798315549997619) lead to a common-phase classification and an all-height restricted result. The single exceptional board is exactly the dyadic lift of the AP, in the source's descent terminology.

## 1. Common cover criterion with first sharp failure at diameter 23

Let A contain seven distinct nonnegative integers, min A=0, max A=D; consider equal arcs of duty β=6/41 centered at at mod1 for a∈A. Full coverage occurs iff the largest circular gap g(t) among those points is ≤β.

Normalize A by g₀=gcd(A), so t is replaced by g₀t. The following classification concerns normalized diameter D≤22. It is exact:

**A full-cover slice exists iff the seven normalized offsets form a complete residue system mod7.** In that case all full-cover windows occur around the six reduced points a/7. At such a point, sort the offsets by their residue rank after multiplication by a. The seven integer clockwise gap slopes are differences of successive offsets, including the final wrap from last to first. Write P for their largest positive value and R for the magnitude of their most negative value. Then the window is precisely [a/7−1/(287R),a/7+1/(287P)].

Proof. The ordering and floors of offsets change only at fractions of denominator ≤D. Between consecutive such fractions every circular gap is affine with integer slope in [−D,D], none zero. Hence the convex maximum attains its cell minimum either at a cell endpoint or at an intersection of two gap lines, at a rational of reduced denominator q≤2D. If full coverage occurs there, the seven points are distinct on the q-grid, and the largest integral gap is at least ceil(q/7). Thus 41 ceil(q/7)≤6q. For q≤44 (and also q≤46), the only possibilities are q=7,14,21,28,35,41,42. For q=7k, k≤6, floor(6q/41)=k, so every gap is exactly k. Since one point is zero and the phase is reduced, all offsets are divisible by k; primitiveness implies k=1 and the offsets are complete mod7.

For q=41 the seven grid gaps must be six 6s and a single 5. Consequently, up to translation to contain zero, the residue sets are {6(i−j):i=0,..,6} mod41, j=0,..,6. Multiply by each of the 40 units, reduce in [0,40], retain diameter ≤22. The entire 280-chart replay leaves only {0,d,2d,..,6d}, d=1,2,3 (two reflected charts each). The primitive one d=1 already has the exact windows proved for consecutive offsets in transfer555. No other full-cover cell can have this q41 minimum at diameter ≤22.

At a uniform slice all seven gaps are 1/7. They remain ≤β precisely for the stated offsets from the center, since max slope and min slope force the extreme changes. This window stays within the sorting cell: every affine gap there is nonnegative and in fact ≥1−6β=5/41 because the seven sum to one and none exceeds β. No collision can occur before a boundary. The windows are disjoint (maximum gap is convex and nonconstant between ordering changes; two distinct equal-spacing minima in the same chamber would force a flat open interval contrary to nonzero slopes).

Moreover if s is the inverse of a mod7, each gap slope is congruent to s mod7, so P≥s and R≥7−s. Total half-circle cover mass is therefore ≤(1/287)H₆=7/820, with equality exactly for normalized consecutive offsets: equality at a=1 forces six increments +1 and one −6. Dilation changes window count, not total measure. This recovers the observed small-diameter counts directly from residues.

**The first normalized diameter where cover without a complete mod7 system exists is 23.** The same q-grid argument at D=23 leaves precisely two new q41 shapes
{0,1,2,20,21,22,23} and {0,1,2,3,21,22,23},
at t=12/41 and 29/41. The exact residue enumeration is below. They are not complete mod7 and have no uniform slice. They give isolated cover slices (if the maximum were smaller than β nearby there would be a forbidden smaller minimum; a constant interval of a convex piecewise affine max requires some zero slope). No other new q41 shape at diameter ≤23. We do not claim the simple complete-residue criterion beyond 23.

A structural extension, useful for replacing a dictionary at larger diameter: for ANY diameter D a cell containing full coverage has a minimizing rational phase with reduced denominator q≤2D. Write q=7k−s, k=ceil(q/7), 0≤s≤6. Admissibility is exactly k≥6s (and q≥7). In the q-grid the seven named positive gaps are k−d_i with d_i≥0 and sum d_i=s. Thus for each q every possible covering minimum is generated by at most binom(s+6,6)≤924 ordered gap-deficit vectors, followed by multiplication by a unit modulo q and the permitted integer lifts of each residue into [0,D]. Anchor the offset 0 at the beginning of the ordered gap list. In the uniform case s=0, primitiveness forces q=7 regardless of D; the first nonuniform case is q=41,k=6,s=1. This gives an all-diameter candidate generator indexed by a deficit of at most six rather than a free seven-offset census. It does not by itself bound the union of actual cover windows or prove arbitrary seven-offset clearance.

## 2. All-height closure for both tight founders, every A with D≤13

Let F₀=[1,13], F₁=[1,11]∪{13,24}. Choose any six-element core S of either founder, and any A as above with 6≤D≤13. For integer N≥14:

**M(S∪(N+A))>3/41, except S={2,4,6,8,10,12}, N=14, A={0,2,4,6,8,10,12}.** The exceptional union is precisely 2·[1,13] and its maximum is 1/14. This is an all-height theorem for a large bounded-offset subclass of seven-external boards; arbitrary seven-external is unresolved. We treat the declared core+offset configurations as cards; duplicate boards and boards with coincident speeds (possible with founder 24) need not be counted as distinct.

Both founders have minimum widest strict half-circle core interval w=11/533, attained by {1,6,7,8,10,13}. Exact clipping of all 1716 cores of each confirms this (the common cores count is 924, distinct cores 2508). For each A, compute the closed cover-window union W in [0,1/2], by sorting the literal gap lines in each Farey cell and intersecting g≤β. Also compute its exact minimum gap b, and b₀ the minimum gap in cells having no cover (or 1 if none). Let L=w and D as above.

If W is empty, put ε=b−β>0 and J-length L. Otherwise its mass z≤7/820<w by theorem 1. Write d=L−z>0, m=number of merged windows. Enlarge each window on both ends by ε=min(d/(4m),b₀−β). The portion removed from any core interval is ≤z+2mε≤L−d/2. Thus a residual interval J of length at least d/[2(m+1)] is available. At all t in J, g(t)−β≥ε: in a cell with a cover window, convexity and nonzero integral slopes imply that g grows by at least the distance outside that window; in a cell without cover, g≥b₀. Endpoints follow by continuity.

For a complete period of Nt in J, freeze the slow offsets at the left endpoint. The common-phase safe arc length is at least ε. Each center −at moves one way by at most D/N as t traverses the period. Every moving bad arc is contained in the corresponding frozen closed arc enlarged on its left by D/N; hence shrinking the frozen safe arc by D/N on just one end gives an arc safe everywhere in the period. If N>D/ε and N>2/|J| at least one full period fits, and strict safe measure is positive. The exact per-profile finite cutoff is therefore
B(A)=max(floor(D/ε)+1, floor(2/Jlength)+1).
The same argument yields a positive uniform mass for N≥B(A): complete periods cover at least |J|−2/N, and safe fraction per complete period at least ε−D/N, both positive uniformly by monotonicity in N. The one-sided drift improvement is credited to the peer's one-hole solution; the proof here applies to all listed offsets.

|diameter|profiles|nonempty cover|largest B|finite (profile,N) cards|largest least strict q|
|--:|--:|--:|--:|--:|--:|
|6|1|1|5950|5936|43|
|7|6|0|345|1264|37|
|8|21|1|6337|10947|40|
|9|56|2|6544|28906|40|
|10|126|4|7518|70589|41|
|11|252|8|7738|144762|42|
|12|462|16|23800|290730|53|
|13|792|32|8849|515690|42|

There are 1716 offset profiles and 1,068,824 finite profile/start cards. The joint core bitset covers 2,680,610,592 core/profile/start cards. For each q≤85 precompute, over each reduced a/q, the bitset of all cores safe at that phase, then OR it into the table for each N mod q whose translated offsets are all strictly safe. Every card passes by q≤53 except the single stated dyadic AP. Two profile/shift cards reach q53: even AP offsets at N5994 (core {2,4,6,8,10,12}, witness2/53 clearance4/53) and N12948 (core {1,2,4,6,8,10}, witness15/53 clearance4/53). The exception is proved exact by scaling AP and the pigeonhole argument. No strict result is claimed for that exception, which meets 1/14.

The same analytic proof gives a finite reduction for *all* offsets of diameter ≤23 on both founders. Primitive nonunit cases at diameter23 have only the isolated q41 slices; elsewhere after normalization there are ≤3g₀≤9 windows on the half-circle, total measure≤7/820. A noncover chamber minimum has reduced denominator≤46 and gap>6/41, hence excess at least 1/(41·46). Taking d=129/10660, ε=d/36=43/127920 and Jlength=d/20, N≥68423 suffices uniformly (N>D/ε and >2/Jlength with D≤23). The finite part for D=14..23 was not run in this pass. While this work was being written, [Opus transfer 545](https://github.com/eliottcassidy2000/each-problem/commit/d986acbefe056f6c229a5f0c98a21d2e7af5d011) reported the stronger full D≤24 closure (178,306,320,192 cards and a midpoint lift for N≥400). We credit that stronger independent result, not claim the finite D≤13 census is the current best. The structural cover criterion, first nonunit diameter and all-diameter deficit generator are the complementary contributions here.

## 3. Replay

Exact integer rational atlas, primitive q41 classification and profile/phase bitset enumeration. All small rational products in D≤13 scans are exactly representable in JS; fractions are reduced at every arithmetic operation. Integer comparisons for phase safety use 41*min > 3q. The q41 list and cover counts are independent checks of the analytic classification.

```js
let gcd=(a,b)=>b?gcd(b,a%b):a,rat=(a,b)=>{if(b<0){a=-a;b=-b}let c=gcd(Math.abs(a),b);return[a/c,b/c]},cmp=(a,b)=>a[0]*b[1]-a[1]*b[0],min=(a,b)=>cmp(a,b)<0?a:b,max=(a,b)=>cmp(a,b)>0?a:b,add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
let pts=[];
for(let inv=1;inv<41;inv++)for(let a=0;a<7;a++){
 let S=Array.from({length:7},(_,i)=>((6*(i-a)*inv%41)+41)%41).sort((x,y)=>x-y);
 if(S.at(-1)<=23)pts.push(S);
}
let atypical=pts.filter(S=>new Set(S.map(x=>x%7)).size!==7);
if(pts.length!==10||new Set(atypical.map(S=>S.join(","))).size!==2||atypical.some(S=>S.at(-1)!==23))throw Error(pts);
let brs={};
function atlas(A){
 let D=A.at(-1),r=A.length,br=brs[D]??(brs[D]=[...new Map(Array.from({length:D},(_,i)=>i+1).flatMap(d=>Array.from({length:d+1},(_,a)=>[rat(a,d).join("/"),rat(a,d)]))).values()].sort(cmp).filter(x=>2*x[0]<=x[1])),out=[],best=[1,1],badMin=[1,1];
 for(let i=0;i<br.length-1;i++){
  let L=br[i],R=br[i+1],M=rat(L[0]*R[1]+R[0]*L[1],2*L[1]*R[1]),v=A.map(k=>[k,Math.floor(k*M[0]/M[1]),(k*M[0])%M[1]]).sort((a,b)=>a[2]-b[2]),gaps=v.map((a,j)=>{let b=v[(j+1)%r];return[b[0]-a[0],a[1]-b[1]+(j===r-1?1:0)]});
  let cand=[L,R];for(let [m,c] of gaps)for(let [n,d] of gaps)if(m!==n){let x=rat(d-c,m-n);if(cmp(L,x)<=0&&cmp(x,R)<=0)cand.push(x);}
  let local=[1,1];for(let t of cand){let b=gaps.map(([m,c])=>rat(m*t[0]+c*t[1],t[1])).reduce(max);local=min(local,b);}
  best=min(best,local);if(cmp(local,[6,41])>0)badMin=min(badMin,local);
  for(let [m,c] of gaps){if(m>0)R=min(R,rat(6-c*41,m*41));else if(m<0)L=max(L,rat(6-c*41,m*41));else if(c*41>6)L=[2,1];}
  if(cmp(L,R)<=0)out.push([L,R]);
 }
 let W=[];for(let x of out){let z=W.at(-1);if(z&&cmp(z[1],x[0])>=0)z[1]=max(z[1],x[1]);else W.push(x);}
 let mass=W.reduce((a,[l,r])=>add(a,sub(r,l)),[0,1]),L=[11,533],eps,J;
 if(!W.length){eps=sub(best,[6,41]);J=L;}
 else{let d=sub(L,mass);eps=min(rat(d[0],4*W.length*d[1]),sub(badMin,[6,41]));J=rat(d[0],2*(W.length+1)*d[1]);}
 if(eps[0]<=0||J[0]<=0)throw Error(A);
 let N=Math.max(Math.floor(D*eps[1]/eps[0])+1,Math.floor(2*J[1]/J[0])+1);
 return {A,W,mass,best,badMin,eps,J,N};
}
function comb(n,k,cb,A=[],i=1){if(!k){cb(A);return;}for(let j=i;j<=n-k+1;j++)comb(n,k-1,cb,A.concat(j),j+1);}
let data=[];
for(let D=6;D<=13;D++)comb(D-1,5,B=>data.push(atlas([0,...B,D])));
let A0=Array.from({length:13},(_,i)=>i+1),A1=A0.filter(x=>x!==12).concat(24),cs=new Map();
for(let F of [A0,A1])for(let mask=0;mask<8192;mask++){
 let S=F.filter((_,i)=>mask>>i&1);if(S.length===6)cs.set(S.join(","),S);
}
// Independent core width replay for both founders.
let cores=[...cs.values()],minW=[1,1],co=Array(25).fill(0n);
cores.forEach((S,i)=>{
 S.forEach(v=>co[v]|=1n<<BigInt(i));
 let U=[[0,1],[1,2]];
 for(let v of S)for(let c=0;c<=v/2+1;c++)for(let s of [-1,1]){let a=c*41+s*3,b=41*v;if(a>=0&&2*a<=b)U.push([a,b]);}
 U.sort(cmp);let w=[0,1];
 for(let j=1;j<U.length;j++){let l=U[j-1],r=U[j],d=cmp(r,l);if(d<=0)continue;let P=l[0]*r[1]+r[0]*l[1],Q=2*l[1]*r[1];if(S.every(v=>{let z=v*P%Q;return Math.min(z,Q-z)*41>=3*Q}))w=max(w,rat(d,l[1]*r[1]));}
 minW=min(minW,w);
});
if(minW.join("/")!=="11/533"||cores.length!==2508)throw Error(minW);
let F=(1n<<BigInt(cores.length))-1n,Q=85,phases=Array.from({length:Q+1},()=>[]);
for(let q=2;q<=Q;q++){let full=(1n<<BigInt(q))-1n;for(let h=1;h<=q/2;h++)if(gcd(h,q)===1){
 let good=0n,cm=F;
 for(let v=0;v<q;v++){let d=v*h%q;if(41*Math.min(d,q-d)>3*q)good|=1n<<BigInt(v);}
 for(let v=1;v<=24;v++)if(!(good&(1n<<BigInt(v%q))))cm&=~co[v];if(!cm)continue;
 let rots=[];for(let v=0;v<=13;v++){let k=BigInt(v%q);rots.push(((good>>k)|(good<<(BigInt(q)-k)))&full);}
 phases[q].push({cm,rots});
}}
let hist={},last=[],maxQ=0,n=0,misses=[],perD={};
for(let {A,N:cap} of data){
 let bank=Array.from({length:Q+1},(_,q)=>Array(q).fill(0n));
 for(let q=2;q<=Q;q++)for(let {cm,rots} of phases[q]){
  let m=rots[0];for(let a of A.slice(1))m&=rots[a];if(!m)continue;
  for(let j=0;j<q;j++)if(m&(1n<<BigInt(j)))bank[q][j]|=cm;
 }
 for(let N=14;N<cap;N++){
  let m=F,q=2;for(;q<=Q;q++){m&=~bank[q][N%q];if(!m)break;}n++;
  if(m){let C=[];for(let j=0;j<cores.length;j++)if(m&(1n<<BigInt(j)))C.push(cores[j]);misses.push({A,N,C});}
  else{hist[q]=(hist[q]??0)+1;let D=A.at(-1);perD[D]=Math.max(perD[D]??0,q);
   if(q>maxQ){maxQ=q;last=[{A,N}]}else if(q===maxQ)last.push({A,N});}
 }
}
if(n!==1068824||data.length!==1716||cores.length!==2508||maxQ!==53||
 JSON.stringify(misses)!=='[{"A":[0,2,4,6,8,10,12],"N":14,"C":[[2,4,6,8,10,12]]}]')throw Error([n,maxQ,misses]);
```

Three archive lenses: [dyadic descent chain and duty rigidity](https://github.com/eliottcassidy2000/math/commit/7f10ccf1e7daf46df4d3e192e0e4a2e8bb50e39b) captures the literal 2·AP exception; [Schur diagonal split](https://github.com/eliottcassidy2000/math/commit/f95fc893bfc1c16ee5dd531f28eeb9ecd2143485) separates powers-of-two chains from off-diagonal triples; [forced-direction Bezout teeth](https://github.com/eliottcassidy2000/math/commit/86f91a733b87605f2156567276827931fc575e0f) retains physical coverage. Peer [one-hole both-founder closure](https://app.slack.com/archives/C0CR5PHT4LR/p1798315549997619) sharpened one-sided drift and supplied the immediate independent goal. Next: use the at-most-six deficit generator rather than enumerating all offsets, and bound the aggregate cover-window measure for large primitive diameter. Neither global tight-locus classification nor unrestricted LRC follows.
