# Exact one-far-speed peak-tent compiler

Chronological transfer 2497, [KPS S31o](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1299-from-kind-pasteur-2026-06-22-kps-s31o-covering-crux-decomp.md). The source proposes equidistribution for one huge committed speed and reports the explicit covering case 5040. The following proves a stronger exact eventually periodic formula resolving one-fast maximum, recovering the source's numerical example and classifying its full particular family. It does not prove a uniform margin for an arbitrary 12-speed core.

## General local compiler

For a fixed finite positive integer core C put f(t)=min_{c in C}||ct|| and H=max f(t). The continuous piecewise-linear graph has finitely many isolated maximizers t_i (all linear slopes nonzero on intervals), each rational. On some small disjoint neighborhoods of these peaks it is the exact tent
f(t_i−x)=H−a_i x, f(t_i+x)=H−b_i x, a_i,b_i>0,
where the slopes are actual core speeds (take the steepest active runner for the corresponding direction). Pick a common radius r>0 on which all these identities hold and the neighborhoods are disjoint. Let g>0 be the gap from H to the maximum of f on the complement of their interiors, and V=max C.

For an added speed v, define signed offset s_i=vt_i−nearest integer in [-1/2,1/2], with either convention at a half-integer. If |s_i|>=H, this peak achieves H for the enlarged set. Otherwise for all sufficiently large v its exact local optimum is
H − min( a_i(H+s_i)/(v+a_i), b_i(H−s_i)/(v+b_i) ).
Indeed, moving left from t_i, the new runner first reaches the descending core height when x=(H+s_i)/(v+a_i); moving right the corresponding distance is (H−s_i)/(v+b_i). On each side, before the crossing the new runner is bounded by the larger of its initial value |s_i| and the corresponding crossing height (it can first decrease toward zero); beyond the crossing the decreasing core bounds the minimum. The crossing in the direction of initially increasing added-runner distance exceeds |s_i|, so the better of the two crossing heights is the local optimum. The crossing stays below the added runner's half-peak. The smaller loss wins, and both points lie in the tent neighborhood for v>2H/r. One crossing loses at most VH/v (choose the direction requiring H−|s_i|); for v>VH/g that loss is less than g, so no global maximizer can lie outside the peak neighborhoods. Consequently the global answer is H minus the minimum of these local losses over all peaks, using zero for already-good peaks.

This is an exact finite tent bank for every sufficiently large v, not merely a surviving measure. For each residue modulo lcm of the denominators of t_i, all s_i are fixed. A finite list of rational functions const/(v+slope) has eventually stable order on that residue (pairwise comparison is affine after clearing positive denominators). Thus the enlarged maximum is eventually a fixed rational function on every residue class, with error O(1/v) and exact maximizing time available. The threshold depends on the core, not only the number of runners.

## The covering family from S31o

Take C={1,...,11,13}. Its exact maximum is H=1/12 with peaks 1/12,5/12,7/12,11/12 and respective (a,b)=(13,11),(5,7),(7,5),(11,13). For any v not divisible by 12, t=1/12 achieves H even with v added. If v divisible by 12, all four offsets vanish and the best slope is 5. For v>=36 the exact optimum is v/[12(v+5)], attained at t=5/12−1/[12(v+5)], or its reflection.

To check the small threshold v=36 rather than invoke unspecified largeness, the core's good set at level 3/41 comprises exactly these four closed intervals:
[44/533,38/451], [17/41,120/287], [167/287,24/41], [413/451,489/533].
Their endpoints are precisely the stated tents cut at level 3/41; all higher core levels lie in those same tents. The candidate v/[12(v+5)] is >=3/41 iff v>=36, so the tent comparison is global. For all valid v outside the core the only exceptions are v=12 (consecutive 13-speed core) and v=24 (GW), each M=1/14, by exact rational critical-point replay. In particular v=5040 has M=84/1009 and a maximizing t=2102/5045, as in the archived example. This family is strictly loose beyond GW; neither the covering family nor its large witness denominator obstructs loneliness.

## Replay

Maxima and peak slopes are exact from the sawtooth intersection grid a/q with q<=2 max C (a maximum lies at a peak or at equality of one rising/one falling active line). The following independently computes the superlevel components with rational walls. D=lcm(Q*c). Each interval between walls is checked using the exact midpoint. Endpoint singletons can also be tested; none occur outside the four intervals at this level. For completeness, the slope pieces of f are verified by subdividing at every possible sawtooth line intersection (a/q with q<=2 max(C)) and testing the tent against f on endpoints. On each resulting cell f is affine, so endpoint equality suffices.

```js
function gcd(a,b){return b?gcd(b,a%b):a}
let C=[...Array.from({length:11},(_,i)=>i+1),13];
function lr(S){S=[...S].sort((a,b)=>a-b);let n=0,d=1,T=new Set;
 for(let q=1;q<=2*S.at(-1);q++)for(let a=0;a<=q;a++){
  let v=Math.min(...S.map(s=>Math.min(s*a%q,q-s*a%q)));
  if(v*d>n*q){n=v;d=q;T.clear()}
  if(v*d===n*q){let g=gcd(a,q);T.add(a/g+'/'+q/g)}
 }let g=gcd(n,d);return {H:n/g+'/'+d/g,peaks:[...T]}
}
function superlevel(S,P,Q){let D=1;for(let s of S)D=D*Q*s/gcd(D,Q*s);let W=new Set([0,D]);
 for(let s of S)for(let k=0;k<s;k++)for(let v of [k*Q+P,(k+1)*Q-P])W.add(v*D/(Q*s));
 let A=[...W].sort((a,b)=>a-b),I=[];
 function good(n,q){return S.every(v=>{let u=v*n%q;return Q*Math.min(u,q-u)>=q*P})}
 for(let i=1;i<A.length;i++){let a=A[i-1],b=A[i];if(good(a+b,2*D)){if(I.length&&I.at(-1)[1]===a)I.at(-1)[1]=b;else I.push([a,b])}}
 for(let a of A)if(good(a,D)&&!I.some(([l,r])=>l<=a&&a<=r))throw Error('unexpected singleton');
 function f(x){let g=gcd(x,D);return x/g+'/'+D/g}return {D,I:I.map(([a,b])=>[f(a),f(b)])}
}
console.log(lr(C),superlevel(C,3,41),lr([...C,12]),lr([...C,24]));
let peaks=[[1,12,13,11],[5,12,5,7],[7,12,7,5],[11,12,11,13]];
let bounds=[[44,533,38,451],[17,41,120,287],[167,287,24,41],[413,451,489,533]];
function verify(a,q,i){let [x,y,L,R]=peaks[i], [l,d,r,e]=bounds[i];if(a*d<l*q||a*e>r*q)return 0;
 let dist=Math.min(...C.map(s=>Math.min(s*a%q,q-s*a%q))),side=a*y<=x*q?L:R;
 if(dist*12*y!==q*y-side*12*Math.abs(a*y-x*q))throw Error('tent mismatch');return 1
}
let checks=0;for(let i=0;i<4;i++){for(let q=1;q<=26;q++)for(let a=0;a<=q;a++)checks+=verify(a,q,i);let [l,d,r,e]=bounds[i];checks+=verify(l,d,i)+verify(r,e,i)}
console.log(checks);
for(let v=36;v<=240;v+=12){let h=lr([...C,v]).H,[a,b]=h.split('/').map(Number);if(a*12*(v+5)!==b*v)throw Error('apex mismatch')}
```

The code was executed: core and both exceptional maxima matched, no extra singleton, all 16 exact tent endpoint comparisons passed, and every multiple of 12 from 36 through 240 matched the formula. This gives the promised exact finite core-tent method. The source's distinction between unbounded witness denominator and absence of loneliness is correct; a finite denominator cap is an observer limitation, not a mathematical obstruction. Multi-large-speed resonances remain a separate problem.
