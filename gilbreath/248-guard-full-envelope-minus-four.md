# The 248 guard when every hot height may drop by four

**Exact finite envelope theorem.** Use the depth-172 row at offsets −80…+120 around prime 191,913,031. As in the [shared-input single-mark certificate](https://github.com/eliottcassidy2000/math/blob/3e32352f42dbc4658a0f860a37405933c5a0bba8e/research/weil_gilbreath_248_full_stepped_guard_exact_one_mark.md), let an actual 0 or 4 vary in {0,4}, and keep each 2 at 2. Now loosen the previous requirement of knowing every hot height exactly: at **every one of the 31 actual heights h>4**, independently allow h or h−4. This is a supplied row envelope, not an assertion that the alternate rows come from primes or a way to infer the envelope from residues alone.

| Actual exact height labels retained | Minimum fixed guard-cell budget |
|---|---:|
| None | 149 |
| One, optimally chosen | 144 |
| Two, optimally chosen | 143 |

A main-plateau label at **+16 = 6** (prime 191,913,247) or **+17 = 8** (prime 191,913,301) is enough to retain its original height 63 above the baseline. Without it the robust plateau rises to 68 (depth 240). The second exact label, **+98 = 4**, is needed only to keep the first late descent at its original location rather than extending it to the right by one cell. Either pair {+16,+98} or {+17,+98} restores the original 143 guard cells even with every other eligible height free. The counts exclude the cost of certifying the supplied baseline and envelopes.

## Shared-input automaton

At each ending rank retain a set of possible right edges through relative depth 72. When a new allowed height a arrives, initialize its new edge at a. At level t the new edge is the absolute difference of its new level t−1 and the preceding edge's old level t−1. Keep each vector as one state; equality of these vectors makes future transitions through depth 72 identical. Unlike a Cartesian parent screen, this never pairs two different assignments of the same input. In the largest run only 6,588 distinct edges occur at a rank, despite independently allowing all 0/4 toggles and all the downward alternatives. At depth 72 every computed cell is cold (≤4), so all further existing cells within the strip are cold too. For offsets left of 0 all inputs lie in cap four and induction applies there.

Without pins the three consecutive runs of possibly hot ending ranks beyond the baseline, with their maximum required levels, are [0,65] at 68, [96,98] at 3 and [104,108] at 4. With +16 or +17 exact the first maximum is 63. With +98 exact the middle run ends at 97. The earlier [two-sided guard lemma](https://github.com/eliottcassidy2000/math/blob/da58da3083c887ec1db6e246787c15f4b3e8a617/research/gilbreath_two_sided_cap_guard_exact_plateau_budget_20261215.md) prices one flat positive plateau by its length plus height. It is optimal not to merge these three plateaus: the two gaps have length at least 5, while the smaller adjacent maxima are 3 (or less if a candidate lowers anything); the possible saved descent cannot pay for the extra span. Equivalently run the standard plateau dynamic program.

For a lower bound with one mark, a single +98 flip certifiably breaks the original late guard and can only be stopped by a mark at +98. A disjoint early witness flips just +4,+5,+16,+17, turning (4,4,6,8) into (0,0,2,4), and makes a depth-235 required main cell at +32 equal 8. To stop both witnesses needs at least two exact labels. More explicitly, with no +98 mark the middle run must include +98 since the actual row and that one flip are both permitted. If +98 is the only mark, a main cap-four violation at relative depth 63 forces height ≥64. Either way the optimal template costs at least one extra guard cell relative to 143. This gives the claimed one-mark lower bound even for other choices of the single supplied label.

## Standalone replay

```js
const p=[];
for(let n=191904001;n<=191919001;n+=2){
 let d=3;while(d*d<=n&&n%d)d+=2;if(d*d>n)p.push(n);
}
const A=p.indexOf(191913031),L=-80,H=120,D=72;
if(p[A-1]!==191912783)throw Error("anchor");
const a=p.map((x,i)=>i?x-p[i-1]:0);
for(let t=2;t<=172;t++)for(let j=a.length-1;j>=t;j--)a[j]=Math.abs(a[j]-a[j-1]);
const x=a.slice(A+L,A+H+1);
if(x.filter(h=>h>4).length!==31)throw Error("hot slots");
function read(fixed, forced){
 const E0=new Set([""]);let E=E0, peak=1, R=[];
 for(let j=L;j<=H;j++){
   const y=x[j-L], choices=forced ? [forced.includes(j)?y-4:y] :
      fixed.includes(j)?[y]:y===0||y===4?[0,4]:y>4?[y,y-4]:[y];
   const N=new Set();
   for(const s of E)for(const h of choices){
     let u=h,v=[h];
     for(let t=1;t<=D&&t<=s.length;t++){u=Math.abs(u-s.charCodeAt(t-1));v.push(u);}
     N.add(String.fromCharCode(...v));
   }
   E=N;peak=Math.max(peak,E.size);let r=0, v63=0;
   for(const s of E){
     if(s.length>D&&s.charCodeAt(D)>4)throw Error("last row not cold");
     for(let t=0;t<s.length;t++)if(s.charCodeAt(t)>4)r=Math.max(r,t+1);
     if(s.length>63)v63=Math.max(v63,s.charCodeAt(63));
   }
   if(forced&&j===32&&v63!==8)throw Error("disjoint witness");
   if(j>=0)R.push([j,r]);
 }
 const runs=[];for(const [j,r] of R)if(r){
   const t=runs.at(-1); if(t&&t[1]===j-1){t[1]=j;t[2]=Math.max(t[2],r);}else runs.push([j,j,r]);
 }
 let F=[0];for(let j=1;j<=runs.length;j++){
   let b=0,z=Infinity;
   for(let i=j-1;i>=0;i--){b=Math.max(b,runs[i][2]);z=Math.min(z,F[i]+runs[j-1][1]-runs[i][0]+1+b);}
   F.push(z);
 }
 return {peak,runs,cost:F.at(-1)};
}
const B=[[],[16],[17],[98],[16,98],[17,98]].map(F=>read(F));
if(B.map(x=>x.cost).join()!=="149,144,144,148,143,143")throw Error("budget");
read([], [4,5,16,17]); console.log(B);
```

Archive parallels: [graceful-tree fibers](https://github.com/eliottcassidy2000/math/commit/c4f10435c2a269b569ad0811b799795369a1b9dc) retain indices before comparing signed-permutation distance; similarly an edge vector is more informative than independent height ranges. [A203069's finite collar cutoffs](https://github.com/eliottcassidy2000/math/commit/1a690e83283c39b7f8a6434637ce463fef4f0d44) distinguish enough exact input marks from delaying the edge certificate. The [mod-seven Gaussian-period cancellation](https://github.com/eliottcassidy2000/math/commit/631c51b3a64d0cbf091419fb2019d11d0d67352c) distinguishes losing a character under averaging from proving its pointwise vanishing; here an exact state merge is pointwise for every later common continuation, not a mean over synthetic choices.
