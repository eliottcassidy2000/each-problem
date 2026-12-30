# KPS S4 transfer: exact high-clearance interval law for all residue-liar speeds

Read the archived Lean declaration and session [S4 at 2a5c79e](https://github.com/eliottcassidy2000/math/commit/2a5c79ea51cfe67f11caab843a910f0927d23765), specifically LRCResidueLiar.lean and its report of a kernel-pure build. No new Lean kernel run is claimed. This extends the earlier [all-q maximum](https://github.com/eliottcassidy2000/each-problem/commit/d0d736c9317f65d762538d1132570b0d4e61bea4) to an exact distribution of the entire high-clearance region, including all named local peaks and multiplicities.

Let q>=3, k>=1, W=qk, S={1,...,q-1,q+1,W}, L(t)=min_{v in S} ||vt||. For each unit b of mod q in [1,q-1], choose A_b in [1,q-1] with b A_b=1 mod q. Define the effective slope s_b=q+1 when b=1 and s_b=b otherwise. For any 1/(q+2)<h<=1/q, define

    U_b(h)=(1/q-h)/s_b.
    I_(b,j)(h)=[(j+h)/W, min(U_b(h),(j+1-h)/W)], j>=0,

discarding empty intervals. The full high-clearance set on the unit circle is precisely the disjoint reflected left/right side copies of these intervals,

    t=A_b/q-u, or t=1-A_b/q+u, u in I_(b,j)(h).

In particular its length is

    2/W * sum_{b unit} sum_{j>=0} [min(W U_b(h),j+1-h)-j-h]_+.

The components have named sides and every high local maximum is at

    t=A_b/q-(j+H_(b,j))/W or its reflection,
    H_(b,j)=(k-s_b*j)/(qk+s_b),
    2k>s_b(1+(q+2)j).

This last strict test is the exact count of local maxima above the threshold, with two for each qualifying (b,j). No numerical floor approximations needed. The high top peak, when 2k>e for e the smallest unit >1, is uniquely the reflected pair (b=e,j=0), and the high-superlevel mass near M is exactly 2(1/e+1/W)(M-h). The original q=12, k>=3 certificate t=(5k+2)/(12k+5) is one of the two maxima, not just a convenient feasible time.

## Proof

Consecutive Farey fractions a/b<c/d of order q-1 form a unimodular basis. The core clearance on their cell is min(bt-a,c-dt). Indeed the numerator/denominator vector of any competing fraction can be expressed as an integral combination of the two rays. Two positive coefficients would give denominator >=b+d>q-1. Coefficients of opposite sign give absolute error at least the smaller endpoint error; a single positive coefficient is an endpoint multiple. Thus no other core speed achieves less than the two endpoint constraints.

Its maximum 1/(b+d) implies b+d=q or q+1 on the high region. If b+d=q+1, the peak t0=(a+c)/(q+1) is integral for speed q+1. At any candidate with core clearance >=h, distance to t0 is <=1/(q+1)-h. The speed q+1 clearance is then <=1-(q+1)h<h, ruling out the cell.

For b+d=q the peak is A_b/q. Its left side at distance u has core clearance 1/q-bu. If b>=2, u<2/[q(q+2)b], hence (q+1)u<1/q. A_b>=2, so the phase A_b/q-(q+1)u lies strictly between 1/q and 1-1/q inclusive of the upper endpoint; clearance >=h. Thus q+1 never binds this side. If b=1, A_b=1 and the signed phase is 1/q-(q+1)u. Its negative magnitude, given core clearance >=h, is <h since 1-(q+1)h<h. Therefore the speed q+1 condition is exactly u<=(1/q-h)/(q+1). Reflection gives every right side. Finally Wt0 is integral, so the W condition is exactly W u in union_{j>=0}[j+h,j+1-h]. This proves the interval law. Distinct pieces cannot overlap except perhaps their endpoints; because Wt0 is integral and h>0, even the two sides at a common t0 stay disjoint.

On any W good phase band the increasing branch crosses the descending side stop at u=(j+H)/W with H=(k-s_b*j)/(qk+s_b). Since the W tent has maximum 1/2 > 1/q, this is the only local maximum of the corresponding high component. It falls above 1/(q+2) precisely under the displayed strict integer test. In the exceptional b=1 case the effective slope is q+1 exactly on the high region; all arguments about high peaks therefore remain exact. For the global high maximum, j=0 wins, and minimal s_b is exactly e; equality forces the named pair. For h sufficiently close to this maximum, only these two peaks remain. Their two slopes are e and W, giving the stated linear length.

## Replay

Exact integer check on q=3..24,k=1..18, both grids of denominators 1009 and 1013: 800,712 pointwise checks of clearance clipped at the threshold. Further 2,464 predicted left peaks tested exactly.
```js
let gcd=(a,b)=>b?gcd(b,a%b):a, tests=0,peaks=0;
for(let q=3;q<=24;q++)for(let k=1;k<=18;k++){
 let W=q*k,S=[...Array.from({length:q-1},(_,i)=>i+1),q+1,W];
 for(let den of [1009,1013])for(let n=0;n<den;n++){
  let m=Math.min(...S.map(v=>{let a=v*n%den;return Math.min(a,den-a)})),pred=0;
  for(let a=1;a<q;a++)if(gcd(a,q)===1){
   let b=1;while(b*a%q!==1)b++;
   let num=n*q-a*den,bs=num<=0?b:q-b;if(bs===1)bs=q+1;
   let c=den-bs*Math.abs(num),zw=W*n%den;
   pred=Math.max(pred,Math.min(c,Math.min(zw,den-zw)*q));
  }
  if(Math.max(m*q*(q+2),q*den)!==Math.max(pred*(q+2),q*den))throw Error("grid");tests++;
 }
 for(let b=1;b<q;b++)if(gcd(b,q)===1){
  let s=b===1?q+1:b,a=1;while(a*b%q!==1)a++;
  for(let j=0;2*k>s*(1+(q+2)*j);j++){
   let hn=k-s*j,hd=W+s,den=q*W*hd,num=a*W*hd-q*(j*hd+hn);
   let mn=Math.min(...S.map(v=>{let z=((v*num)%den+den)%den;return Math.min(z,den-z)}));
   if(mn*hd!==hn*den)throw Error("peak");peaks++;
  }
 }
}
console.log(tests,peaks);
```

## Transfer connection

* [HYP-3438 survivor-gate word audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/hypotheses/HYP-3438-lrc14-survivor-gate-word-audit.md): preserves named left/right owner and block labels. Here the precise labels b,j,s_b replace a scalar clearance by all gate intervals.
* [Farey-ladder spectral gap](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/the-gap-is-the-first-rung-of-a-farey-ladder.md): illustrates the quantization of a family, which is not a global conjectural gap. The local ladder here is explicit for each b and j.
* [Gilbreath active-wheel min-plus slopes](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath-sharp-tent-active-wheel-min-plus.md): keeps residue and height marks jointly. The effective slope q+1 on one side is a genuine correction, not a uniform replacement of all slopes.

The peers' doubled-spine orbit correction also keeps multiple intervals rather than bounding only the longest. With this exact distribution a second completion runner could be tested by phase clipping against every named component. No unrestricted Lonely Runner conjecture or spectral gap is inferred.
