# S220: at most nine exact evaluations for the full two-word envelope

Status: PROVED for every fixed nonempty strong-core bank obeying the physical coordinate inequalities. Includes all maximizing words, not just one. Exact finite controls. Sharp hull, not occupancy.

Primary source [S220 extrema](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session220_binary_envelopes_and_selectors_20261107/extrema/PROOF.md), which proves that a maximum lies among a top one-run prefix and arbitrary one-run suffix, hence polynomial-size candidate list. We sharpen the *joint* optimization to a constant number of objective evaluations, with exact integer threshold selection. The S216 formula and S217 inverse remain inherited.

Fix core constants (h,q,A,G,T,S,E) with q≥2h, G≤q−h, 0≤S,E≤h. At padding lengths a,b choose legal P (positive a-bit if a>0, P=0 with nonempty core cut if a=0) and any b-bit R. Put B=qP+A>0 and z=2^b. The readout is

    F=B(2z-rev_b(R))+h(2R+1-f(R))-PG-hf(P)-T-S(P mod2)-E first_b(R).

## 1. Nonzero maximizing suffixes are TOP runs too

S220's rounding lemma shows R must have at most one one-run. If nonzero and its leading bit is zero, replace R by 2R within length b. Then f is unchanged, rev is halved, and the first-bit penalty increases by at most E≤h. The increase of the suffix part is

    2hR+B rev_b(R)/2 − E(first_b(2R)−first_b(R)) >0.

Thus no such leading-zero nonzero word maximizes, and every optimal suffix belongs to {0}∪{z−2^j:0≤j<b}. This strengthening uses the actual physical bound E≤h, not an arbitrary scalar objective.

For a fixed P and nonzero top-run R=z−2^j, f(R)=2^(b−j)−2 and rev_b(R)=2^(b−j)−1. The j-dependent loss is exactly

    2h·2^j + (B+h)·2^(b−j).

Its minimum over j∈[0,b−1] has one or two adjacent integer minimizers, selected by the first sign change of

    2h·2^(2j+1) − (B+h)·2^b.

Equality gives the two candidates. Add R=0. Hence every P requires at most three suffix evaluations. If b=0 only zero.

## 2. A single universal prefix candidate list of size ≤3

At fixed R, S220's theorem selects P=2^a−2^i and compares the special i=0 (parity penalty) to minimizing K 2^i+h2^(a−i) on 1≤i<a, where K=q(2z−rev_b(R))−G. But across all R,

    K_min=q(z+1)−G ≤ K ≤ K_max=2qz−G,
    1 ≤ K_max/K_min ≤ 2.

The positive K bound follows from G≤q−h; the ratio bound is equivalent to G≤2q. The continuous minimum index j*(K)=(a+log₂(h/K))/2 therefore moves by at most HALF a lattice unit across the entire suffix family. The minimizing integer is nearest to j*, with the two adjacent possibilities at a half-integer (source S220), clipped to 1..a−1. A closed interval of length≤1/2 can encounter at most two distinct nearest integer values, including boundary ties. Equivalently get the exact minimizing index interval for K_min and K_max via the monotone integer comparisons K2^(2i+1) vs h2^a, and take every integer between the extremal selected indices. There are at most two; their union covers every intermediate K. Adding i=0 yields a universal prefix list of at most three. For a=1 only i=0; for a=0 only P=0.

Every global maximizing pair must maximize each coordinate at the other fixed coordinate. Both arguments above are strict for internal rounding/leading shift except the expressly retained arithmetic ties. Hence evaluating the at-most-three universal prefixes and their at-most-three suffix candidates captures ALL maximizing pairs. This is an at-most-nine-read theorem over the full rectangle, independent of both lengths and the bank's state size. Exact threshold selection uses O(log(a+b+2)) integer comparisons by binary search (or direct bit-length and nearby integer checks), not inaccurate floating logs. One evaluation still involves O(a+b)-bit integers.

The bound is an envelope optimization, NOT nine witnesses cover the interior. S220's core0 a=4,b=0 gap519 remains valid; this does not settle count attainment.

## 3. Independent controls

For all legal rectangles of the pinned 80-state table with a+b≤10, compare the full maximizer SET (including ties) using the constant candidate decoder against exhaustive P,R enumeration. 5,247 rectangles, 46 tied maximizer sets, max six objective evaluations in that test (nine universal proven). No differences. Reproduce with STATES loaded from the pinned [S216 state table](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session216_overnight_constructions_20261107/three-core/CORE_STATES.txt):

```js
let states=STATES.trim().split(/\n/).map(s=>s.split(/ +/).map(Number));function f(x){let s=0;while(x){let y=Math.floor(x/2);if(x%2)s+=y+y%2;x=y}return s}
function rev(x,b){let r=0;for(let i=0;i<b;i++){r=2*r+x%2;x=Math.floor(x/2)}return r}
function val([h,q,A,G,T,S,E],P,R,b){return(q*P+A)*(2**(b+1)-rev(R,b))+h*(2*R+1-f(R))-P*G-h*f(P)-T-S*(P%2)-E*(b?Math.floor(R/2**(b-1)):0)}
function mini(V,W,lo,hi){if(lo>hi)return[];let x=lo,y=hi;while(x<y){let i=Math.floor((x+y)/2);if(V*2**(2*i+1)>=W)y=i;else x=i+1}return x<hi&&V*2**(2*x+1)===W?[x,x+1]:[x]}
function opt(s,a,b){let[h,q,A,G]=s,pp=[0],tested=0;if(a){let K0=q*(2**b+1)-G,K1=q*2**(b+1)-G,inds=[0];if(a>=2){let l=mini(K1,h*2**a,1,a-1)[0],r=mini(K0,h*2**a,1,a-1).at(-1);if(r-l>1)throw Error("range");for(let i=l;i<=r;i++)inds.push(i)}pp=inds.map(i=>2**a-2**i)}
let best=-Infinity,sol=[];for(let P of pp){let B=q*P+A,rr=[0];if(b)rr.push(...mini(2*h,(B+h)*2**b,0,b-1).map(j=>2**b-2**j));for(let R of rr){tested++;let v=val(s,P,R,b);if(v>best){best=v;sol=[]}if(v===best)sol.push([P,R].join(","))}}return{best,sol,tested}}
let n=0,maxeval=0,ties=0;for(let s of states)for(let a=0;a<=10;a++)for(let b=0;b<=10-a;b++){if(!a&&!s[2])continue;let x=opt(s,a,b),best=-Infinity,sol=[];for(let P=a?2**(a-1):0;P<2**a;P++)for(let R=0;R<2**b;R++){let v=val(s,P,R,b);if(v>best){best=v;sol=[]}if(v===best)sol.push([P,R].join(","))}
if(best!==x.best||sol.sort().join(";")!==x.sol.sort().join(";"))throw Error([s,a,b,best,x,sol]);n++;maxeval=Math.max(maxeval,x.tested);if(sol.length>1)ties++}console.log({n,maxeval,ties})
```

Three prior roots: S203 incidence curvature, S216 two-sided carry seam, S217 sharp inverse cylinders. Boxeph's partial-rotation crossing bound reports a separate suffix-square energy; its positive quadratic tariff and this exact dyadic half-step balance both arise from retained boundary coordinates, but no graph-crossing identity is claimed. One possible next experiment is use these sharper hull endpoints in a branch-and-bound all-length inverse; no claim that the worst-case exponent is improved merely by making the upper bound exact.
