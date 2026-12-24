# S231 extension: square-root-scale exact selector for the eight-core language

Proof and finite replay. Source [S231](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S231.md), [bare coverage proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session231_overnight_completion_20261109/bare_coverage/PROOF.md), [two-clock source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session231_overnight_completion_20261109/source/ROUND2/PROOF.md). The previous exact fixed-core union enumeration at cap N takes O(N log N) contexts. This is an exact **single target** inverse returning all normalized contexts in O(sqrt(N) log N) candidate cylinders, O(sqrt(N) log^2 N) integer arithmetic operations, not an all-target occupancy proof. It complements [Shannon's asymptotic representation mass](https://github.com/eliottcassidy2000/each-problem/commit/3d0c19e614a99349bbb0fe01e5666417432f90c5).

### 1. Symmetric coordinates, with asymmetric boundary

Use the literal eight-core outgoing masks [4,1,18,7,75,31,175,63], cut124, state (h,q,A,G,T,S,E)=(45,1440,878,577,332,25,14). Prefix integer x=P>=0 (0 means empty). The normalized suffix of length b ends in 0 or is empty. Put y=2^b-1-rev_b(R); this is a bijection to nonnegative integers, b=bitlength(y), R=rev_b(2^b-1-y), including the empty word at y=0. Write e(w)=w mod2; f(2w)=f(w), f(2w+1)=f(w)+w+e(w), f(0)=0.

Then the entire normalized bare-context language (including all absorbed moving-core intervals) is exactly

 F(x,y)=577+863x+923y+1440xy-45[f(x)+f(y)]-25e(x)-31e(y). (1)

To prove it, the archived seven-coordinate composition gives F=(1440x+878)(y+1)+45(R+1-f(R))-577x-45f(x)-332-25e(x)-14c, with c=first suffix bit, c=1 for empty. Reversal invariance and the archived complement identity give R+1-f(R)=y+1-e(y)-f(y); c=1-e(y). For nonempty suffix y has b bits, so its first bit is 1, and the complement formula applies with no extra first-bit correction. At y=0 both identities hold directly. Substitution proves (1). The original graph is recovered from x,y exactly, not merely matched by count. If x and y interchange, the scalar difference is F(x,y)-F(y,x)=60(y-x)+6(e(x)-e(y)); the asymmetric boundary cannot be discarded.

Since 0<=f(w)<=w and e(w)<=w, F>=577+793x+847y+1440xy. Thus every solution with N>=577 has min(x,y)<=floor(sqrt((N-577)/1440)). (For smaller targets there is no witness.)

### 2. Exact one-candidate-per-cylinder inverse

Fix the smaller side s, in both orientations; the remaining t>=s satisfies
 D=N-F(s,0)=(923+1440s)t-45f(t)-31e(t)
 if x=s; or D=N-F(0,s)=(863+1440s)t-45f(t)-25e(t) if y=s.
Write a for the linear coefficient and b0 for the parity charge (31 or25). D>=0 and t<=L=floor(D/(a-45-b0)). Skip if L<s.

Choose the least power B=2^k, k>=1, satisfying B^2(a-45)>=90L. Enumerate r=0,...,min(B-1,L); set t=Bz+r. The exact concatenation identity, inherited from the two-clock source, is
 f(Bz+r)=f(z)+f(r)+z rev_k(r)+e(z) first_k(r).
Consequently
 d=D-ar+45f(r)+b0 e(r)
   = A_r z-45[f(z)+e(z)first_k(r)],
 A_r=aB-45 rev_k(r)>=(a-45)B.

With 0<=z<=q=floor(L/B) the right-hand subtracted term is between 0 and 45q+45. Solve the interval
 max(0,ceil((s-r)/B),ceil(d/A_r)) <= z <= min(floor((L-r)/B),floor((d+45q+45)/A_r)).
Its real width before the extra restrictions is at most
 (45L/B+45)/((a-45)B) <= 1/2+45/(2*818)<1.
So at most ONE candidate z per cylinder survives. Evaluate (1) literally; retain all solutions (deduplicate when x=y). This is a complete inverse and not a probabilistic search.

### 3. Complexity

L<=N/(a-45-b0)=O(N/(s+1)), a-45>=c(s+1) for absolute c>0. Minimal B=O(1+sqrt(L/(a-45)))=O(1+sqrt(N)/(s+1)). Sum B over s<=sqrt((N-577)/1440) and two orientations: O(sqrt(N)log N) cylinders, each O(log N) arithmetic operations for f/reversal, all using O(log N)-bit integers. No monotonicity of the raw scalar in the larger variable is presumed; e.g. a binary carry can change f in the opposite direction. The fixed residue is the named register that prevents this difficulty.

### 4. Exact replay

Number arithmetic below is exact for the stated finite cap; the theorem uses integers without a cap. For production replace Number arithmetic with exact integer/floor/ceil as needed. Independent brute uses the lower bound, not monotonicity.

```js
function f(n){if(!n)return 0;let u=Math.floor(n/2);return f(u)+(n%2)*(u+u%2)}
function rev(n,b){let r=0;for(let i=0;i<b;i++){r=2*r+n%2;n=Math.floor(n/2)}return r}
function F(x,y){return 577+863*x+923*y+1440*x*y-45*(f(x)+f(y))-25*(x%2)-31*(y%2)}
function solve(N){
 let out=new Set;
 if(N<577)return out;
 for(let s=0;s<=Math.floor(Math.sqrt((N-577)/1440));s++)for(let side=0;side<2;side++){
  let C=side?F(0,s):F(s,0),a=(side?863:923)+1440*s,b=side?25:31,D=N-C;
  if(D<0)continue;let L=Math.floor(D/(a-45-b));if(L<s)continue;
  let k=1;while(2**(2*k)*(a-45)<90*L)k++;let B=2**k;
  for(let r=0;r<B&&r<=L;r++){
   let A=a*B-45*rev(r,k),d=D-a*r+45*f(r)+b*(r%2),q=Math.floor(L/B);
   let lo=Math.max(0,Math.ceil(d/A),Math.ceil((s-r)/B)),
       hi=Math.min(Math.floor((L-r)/B),Math.floor((d+45*q+45)/A));
   if(hi>lo)throw Error("cylinder width");
   if(lo<=hi){let t=B*lo+r,x=side?t:s,y=side?s:t;if(F(x,y)===N)out.add(x+","+y)}
  }
 }
 return out
}
let cap=100000,expected=new Map;
for(let x=0;x<=Math.floor((cap-577)/793);x++)
 for(let y=0;y<=Math.floor((cap-577-793*x)/(847+1440*x));y++){
  let n=F(x,y);if(n<=cap){if(!expected.has(n))expected.set(n,new Set);expected.get(n).add(x+","+y)}
 }
for(let N=577;N<=cap;N+=2){let a=solve(N),b=expected.get(N)||new Set;
 if(a.size!==b.size||[...a].some(v=>!b.has(v)))throw Error("target "+N)}
```

16,384 coordinate checks against the original suffix formula; 49,712 odd-target exact inverse checks through cap100,000; 435 distinct targets, 436 representations; 1,227,757 cylinders and 128,214 final equality tests, maximum 8 tests per target (before deduplication). No all-target selector or Chan–Pak completeness follows; the absorbed eight-core universe is recognized far faster without changing its occupied targets.

Archive lenses: [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [complement-support weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). Each illustrates keeping the physical sidecar before collapsing the scalar.
