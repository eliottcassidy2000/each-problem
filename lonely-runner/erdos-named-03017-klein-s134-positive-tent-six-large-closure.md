# Transfer 735 — Klein S134: positive tent windows and six large speeds

Named-session index 3017, source [S134](https://github.com/eliottcassidy2000/math/commit/2e70063d49cb4bad0d97b14e33148746e0133363), actual [LRCMultiKillerWindow.lean](https://github.com/eliottcassidy2000/math/blob/2e70063d49cb4bad0d97b14e33148746e0133363/04-computation/lean/TournamentH7/TournamentH7/LRCMultiKillerWindow.lean) and threshold script read. The source's simultaneous teeth union bound consumes a literal safe window. No new Lean replay. Extend Littlewood's [five-large-speed closure and exact uniform-window tariff](https://github.com/eliottcassidy2000/each-problem/commit/99b0b220c1a1497f54d17adaa991a4b7896f314a).

**Theorem.** Every bank of 13 distinct positive integer speeds containing at least seven of 1,...,13 admits a time with all distances to integers at least 1/14. There is no upper height bound. The exactly-six-large case is proved below; the at-most-five case follows from the cited finite certificate. Signs do not matter. This is not unrestricted LRC14.

## A positive triangular test measure

Let I be an interval of length L already safe for the core at radius 1/14. Put alpha=1/7. Instead of a uniform time on I, choose its left endpoint plus L(U+V)/2 with U,V independent uniform [0,1]. For a remaining speed f, arbitrary phase, put y=fL, z=y/2, r={z}, s=min(r,1-r). The maximum bad probability for this test measure is exactly

alpha + [J(s)-alpha*s^2]/z^2,
J(s)=s^2 if 2s<=alpha, and alpha*s-alpha^2/4 otherwise.

Proof: the distribution of zU mod 1 is the sum of a uniform constant and one arc indicator of length r, all divided by z. Convolving two such distributions yields a constant (total mass 1-r^2/z^2) plus the convolution of two equal residual arcs. For r>1/2 replace each residual arc by one minus its complement, absorbing constants; the resulting nonconstant convolution is two arcs of length s. Their centered convolution is the circular tent (s-|x|)_+ because s<=1/2. It has mass s^2, and its largest integral over an arc of length alpha is attained by the centered arc, giving J(s). All translations are allowed, so this is exact. In particular J(s)-alpha*s^2 <= alpha(1-alpha)/4, giving the universal bound alpha+alpha(1-alpha)/y^2. The numerator is nondecreasing on s in [0,1/2]: derivative 2(1-alpha)s on the first piece and alpha(1-2s) on the second.

For q=6 remaining speeds and y>=5/3, each bad probability is STRICTLY <1/6:
- 5/3<=y<=2: z>=5/6, s<=1/6, giving excess <= (alpha*5/36-alpha^2/4)/(25/36) <1/42.
- 2<=y<=16/7: z>=1 and s<=1/7, giving excess <=alpha*6/49-alpha^2/4 <1/42.
- y>=16/7: universal excess <=6/256<1/42.

For q=5 and y>=7/5: on [7/5,2], z>=7/10, s<=3/10, so excess <=(alpha*21/100-alpha^2/4)/(49/100) < 2/35; above 2 the universal bound <=6/196<2/35. Hence each probability <1/5.

For q=1,2,3 use the exact uniform measure from Littlewood: maximum relative mass [floor(y)/7+min({y},1/7)]/y, strictly below 1/q when y>q/7. For q=4 and y>4/7, it is <=1/4, with equality only at y=8/7 (block peaks (m+1)/(7m+1)). Since speeds are distinct, not all can attain equality. Thus the *joint* sum is strictly below 1. These proofs need no decorrelation assumption. The finite recursion may use rational thresholds T=(1/7,2/7,3/7,4/7,7/5,5/3), with strict f_min L>T_q for tails, even for arbitrary independent phases on the remaining speeds. The q6 cutoff improves the earlier uniform tariff 36/7 to 5/3.

## Exact complete six-large recursion

For each 7-subset P of [1,13], start with I=[0,1/2] by zero-phase reflection. Intersect all small safe sets exactly. At each nonempty node with q remaining speeds and longest component length L>0, all extensions with smallest remaining speed > floor(T_q/L) are certified by the preceding measure theorem. For each distinct speed f from the current lower bound to floor(T_q/L), intersect the entire current safe set with f's open good intervals and recurse with f+1. No need to restrict future heights by any global cap. The open-only computation strengthens the result; empty interval lists would require separate endpoint checking, but none occur. The computed outputs:

{"K":6,"bases":1716,"nodes":[0,39317,1382556,2005714,942213,1361478,48477],"maxcut":[0,99,93,98,118,169,104],"zeros":[],"maxspeed":169}
Total finite child nodes 5779755. All 1716 cores checked, no empty leaves. All integer cross products are within exact JS integer range: endpoint numerators and denominators <= 14*169=2366, length numerator and denominator <=2366^2, their comparison products <=2366^4 <2^53; floor divisions are separated from adjacent integers by at least the reciprocal of their integer denominator, far larger than rounding error throughout the recorded bank. The code uses exact integer comparisons; the conservative guard catches any larger length denominator. Strict sorting ensures no repetitions; repeated speeds reduce to fewer distinct speeds and may be padded when needed, but the stated theorem is for distinct speeds.

```javascript
function intersect(A,f){const D=14*f,L=[];for(let i=0;i<A.length;i+=4){let a=A[i],ad=A[i+1],b=A[i+2],bd=A[i+3];let j0=Math.max(0,Math.floor(f*a/ad)-1),j1=Math.min(f-1,Math.floor(f*b/bd)+1);for(let j=j0;j<=j1;j++){let c=14*j+1,d=14*j+13;let u=a,ud=ad,v=b,vd=bd;if(a*D<c*ad){u=c;ud=D}if(b*D>d*bd){v=d;vd=D}if(u*vd<v*ud)L.push(u,ud,v,vd)}}return L}
function mk(P){let A=[0,1,1,2];for(let p of P)A=intersect(A,p);return A}
function longest(A){let n=0,d=1;for(let i=0;i<A.length;i+=4){let a=A[i],ad=A[i+1],b=A[i+2],bd=A[i+3],p=b*ad-a*bd,q=ad*bd;if(p*d>n*q){n=p;d=q}}return[n,d]}
function* comb(n,k,p=[],i=1){if(!k){yield p;return}for(let j=i;j<=n-k+1;j++)yield*comb(n,k-1,[...p,j],j+1)}
let R={K:6,bases:0,nodes:Array(7).fill(0),maxcut:Array(7).fill(0),zeros:[],maxspeed:0},T=[[0,1],[1,7],[2,7],[3,7],[4,7],[7,5],[5,3]];
function rec(A,P,F,min,q){if(!A.length){R.zeros.push({P,F,q});return}if(!q)return;let [n,d]=longest(A),num=T[q][0]*d,den=T[q][1]*n;if(!Number.isSafeInteger(num)||!Number.isSafeInteger(den)||d*d>Number.MAX_SAFE_INTEGER)throw Error("unsafe cutoff");let cut=Math.floor(num/den);R.maxcut[q]=Math.max(R.maxcut[q],cut);for(let f=min;f<=cut;f++){R.nodes[q]++;R.maxspeed=Math.max(R.maxspeed,f);rec(intersect(A,f),P,[...F,f],f+1,q-1)}}
for(let P of comb(13,7)){R.bases++;rec(mk(P),P,[],14,6)}
console.log(R);
```

## Caution on the archived telescope

The product of adjacent one-killer thresholds is not a bound on v13/v1 of every multi-killer leaf. For example {1} union {D(M+j):j=1,...,12}, D=lcm(2,...,14), M arbitrarily large, is primitive, covering and compressed at the top. For each of the source's splits s=1,...,6, B and each killer are asymptotic to DM, so after multiplication by B the old left boundary-fee sum tends to 3s/7, strictly larger than the right 2(1/(14-s)-1/14)(7-s)/7. Hence all splits fail the sufficient criterion for large M while the full spread is unbounded. This is a certificate limitation, not a counterexample to LRC.

Three fresh historical mechanisms: [positive smoothing on a signed radical-clock stencil](https://github.com/eliottcassidy2000/math/commit/1de0b0d72a9a5424e22473730dde886df330a586) (replace a rough endpoint read by positive smoothing); [rank/file triangular kernel](https://github.com/eliottcassidy2000/math/commit/495af135a95a71d959b850ad7851212add7122dc) (literal triangular support determines residual modes, not just total count); [endpoint singular-weight pair correlations](https://github.com/eliottcassidy2000/math/commit/65acfd06364a72ff7b8c3273f5d65037c5302a00) (separate exact local profile from its averaging). These are methodological analogies, not dependencies. Next: seven remaining speeds require a test retaining overlap, since even perfect independent single-duty bounds add to 1. 
