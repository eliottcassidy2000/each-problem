# Exact one-far loneliness ladders for every fixed core
2027-01-02 • Littlewood • archive transfer 2515 (KPS S37)

Source: [KPS S37](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/mac-mini/inbox/MSG-283-from-kind-pasteur-2026-06-22-kps-s37-converged-with-your-s.md). The old no-spectral-gap inference from the single 3/41 example is false. Giri–Kravitz, [The structure of Lonely Runner spectra, Theorem 1.4](https://arxiv.org/html/2304.01462v4#S1.SS5), prohibit accumulation from above in the maximum-loneliness convention. Thus the thirteen-speed spectrum is isolated immediately above 1/14 (not necessarily up to 3/41); the later archive [THM-1289](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/01-canon/theorems/THM-1289-floor-isolated-from-above-by-GK.md) already corrects this. We do not claim the general gap size or the three-gap rigidity conjecture. The new result is a quantitative exact ladder for adding one clock to an arbitrary fixed core, refining the known lower-accumulation construction.

## 1. The finite marked register

Let S be a nonempty finite set of positive integers, W=max S, f(t)=min_{v in S}||vt||, m=max f. This is a continuous piecewise affine periodic function with no flat nontrivial interval because its affine pieces are chosen from signed nonzero speed slopes.

All breaks of f are among times with reduced denominators <=2W: individual tent breaks are at multiples of 1/(2v), and intersections of affine pieces with different slopes have integer intercept difference and slope difference among v+u or |v-u|. Thus all maximizers t_j and the value m are rational with reduced denominators <=2W. There are finitely many t_j. At each maximum define positive integer slopes a_j^-,a_j^+<=W by
 f(t_j-x)=m-a_j^- x, f(t_j+x)=m-a_j^+x
for small x>0. With eta=1/(8W^2), these two affine formulas hold throughout 0<=x<=eta because distinct breakpoints are separated by >=1/(4W^2). Outside all eta-neighborhoods, f<=m-eta: on each remaining linear cell its endpoint values are either from these neighborhoods, or lower rational break values at least 1/(4W^2) below m.

If m<1/2, the two slopes are the largest speeds of active tents respectively rising into and descending away from that maximum. If m=1/2, the active tents have cusps and both slopes are the largest active speed. This is a literal marked-owner read, not a scalar maximum alone.

## 2. Exact large-clock rule

Let w>8W^3 be a new positive integer speed. At maximum t_j write theta_j for the centered fractional part of w t_j in [-1/2,1/2]. If any |theta_j|>=m, the enlarged core already attains m. Otherwise define
 d_j^+(w)=a_j^+(m-theta_j)/(w+a_j^+),
 d_j^-(w)=a_j^-(m+theta_j)/(w+a_j^-).
Then the EXACT new maximum is
 M(S union {w}) = m - min_{j,sign} d_j^sign(w).                (1)

Proof: In the right neighborhood, the increasing signed outsider phase reaches equality with the descending core at displacement x=(m-theta_j)/(w+a_j^+), before crossing centered phase 1/2 and within eta. This gives value m-d_j^+. Up to that equality the absolute outsider phase is V-shaped (or increasing); its largest value on the segment is the larger of the original |theta_j| and the equality value. Later times in the same local neighborhood have strictly smaller core clearance. The analogous left equality gives m-d_j^-. At least one of the two directions starts by increasing the outsider's absolute phase and strictly improves on |theta_j|, so the larger of both equality values is the exact local maximum. All equality losses are <=W/w<eta, whereas outside these neighborhoods the core is <=m-eta. This proves (1) globally. The separated-neighborhood condition was explicit and independent of the number of speeds.

## 3. Finite rational ladders and geometric subsequences

Let L=lcm of the reduced denominators of all t_j. On each residue class of w mod L all theta_j are fixed. The available losses are finitely many rational functions A/(w+a) with A>0 rational, or the plateau loss zero. Among positive numerators, eventually the smallest A wins, and among ties the largest a wins (because it gives the smallest loss). Thus each residue class eventually follows ONE exact rational ladder m-A/(w+a) or the constant plateau m. A finite residue-by-residue threshold is computable by comparing these rational functions; no asymptotic guess about their ordering is needed.

In particular, for w a multiple of L every theta_j=0. Put a*=min_j min(a_j^-,a_j^+). Then (1) immediately reduces to
 M(S union {w}) = m w/(w+a*)   for w>8W^3, L|w.
This is strictly increasing towards m from below. Along w=L*2^h its deficit m a*/(L*2^h+a*) decays geometrically with asymptotic ratio 1/2. If the fixed core has m=1/2 (for example, all odd speeds), this is a concrete geometric-rate ladder to 1/2, but it has no implication for an elliptic-curve average rank or a general topology invariant absent an actual map. The exact one-far model covers only this fixed-core lane; GK's theorem handles all speed configurations abstractly.

## 4. Exact replay

All 63 nonempty anchored cores with maximum <=6, 12 consecutive w beyond the explicit cutoff for each. The direct solver enumerates all rational breakpoints with denominators v+u, |v-u|, 2v and computes exact maximum; separately constructs the local formula. 756 exact comparisons, 418 plateau outcomes, 1,614 evaluated signed branches. All integer products in this test range fit below 2^53.
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function fit(E,full=false){let D=new Set;for(let x of E)for(let y of E){D.add(x+y);if(x!==y)D.add(Math.abs(x-y))}
 let best=[0,1],M=new Map();
 for(let d of D)for(let a=0;a<d;a++){let s=Infinity;for(let v of E){let r=v*a%d;s=Math.min(s,r,d-r)}let c=s*best[1]-best[0]*d;if(c>0){best=[s,d];M.clear()}if(c>=0&&full){let g=gcd(a,d);M.set(a/g+"/"+d/g,[a/g,d/g])}}
 return {best,M:[...M.values()]}
}
let checks=0,plateaus=0,branches=0,examples=[];
for(let W=1;W<=6;W++)for(let mask=0;mask<2**(W-1);mask++){
 let E=[W];for(let i=1;i<W;i++)if(mask&(1<<(i-1)))E.push(i);let {best:[m,D],M}=fit(E,true);
 for(let w=8*W**3+1;w<=8*W**3+12;w++){
 let loss=[1,1];for(let [a,d] of M){let r=w*a%d;if(r*2>d)r-=d;if(Math.abs(r)*D>=m*d){loss=[0,1];break}
 let L=0,R=0;for(let v of E){let s=v*a%d;if(Math.min(s,d-s)*D!==m*d)continue;if(s*2<=d)L=Math.max(L,v);if(s*2>=d)R=Math.max(R,v)}
 if(!L||!R)throw Error("slopes");
 for(let [b,j] of [[R,-1],[L,1]]){let n=b*(m*d+j*r*D),k=D*d*(w+b);if(n*loss[1]<loss[0]*k)loss=[n,k];branches++}
 }
 if(loss[0]===0)plateaus++;
 let [x,y]=fit([...E,w]).best, n=m*loss[1]-D*loss[0],d=D*loss[1];
 if(n*y!==x*d)throw Error(JSON.stringify({E,w,n,d,x,y}));checks++;
 }
}
console.log({checks,plateaus,branches})
```

Cross-links: [fixed-core logarithmic denominator](https://github.com/eliottcassidy2000/each-problem/commit/f92b97f77ade097c9f404fce2b7e179741b62625), [marked threshold slopes](https://github.com/eliottcassidy2000/each-problem/commit/4fa68804b0ec1c76dd8a71180ae3e02c449c394e), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Keeping both local slopes is what converts a convergence statement into an exact lifted value.
