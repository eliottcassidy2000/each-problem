# Transfer 628 — S32: noncontiguous coherent cover certificates for the six-slot marked branch

Read [S32 actual source](https://github.com/eliottcassidy2000/math/commit/7c4019f15371365bddac12b1f589ca6148a7801a), [S32 reflection](https://github.com/eliottcassidy2000/math/blob/7c4019f15371365bddac12b1f589ca6148a7801a/07-reflections/the-rational-irrational-duality.md), and frozen LRCFarPeelGood.lean's Norm and measure lemmas. The source proves that filtered, ordered, disjoint regions admit physical length bounds. Here the order is used to build the region but is not a constraint on which subregion may obstruct a cover. Extend [Euclid's contiguous-span marked test](https://github.com/eliottcassidy2000/each-problem/commit/a3e590b5955187911236fc22ad5c8d15567c94f6) and [S31 physical-phase period envelope](https://github.com/eliottcassidy2000/each-problem/commit/aeb5586715a16cf0c832213fea54b1bf0fa17bec) to **every subset of cells**, with the same actual multiplier across them.

## Finite coherent test
Use the notation of S31: p=2H/D, common endpoint denominator T, integer width W_J for a subset J of disjoint cells, E_J(v) the sum of signed endpoint-primitive differences scaled by DT. Then literal bad mass is p W_J/T+E_J(v)/(DTv). For v>=s, a finite bank N>=s gives rigorous upper envelope
Q_J(s)=max({E_J(v)/v:s<=v<=N} union {2H(D-2H) T |J|/[D(N+1)]}).
The final term follows directly from the oscillation of the periodic primitive: each cell's numerator is bounded by 2H(D-2H)T/D. For marked multiples use the identical tail charge but scan only M-divisible v in the finite bank. This is a conservative finite alternative to using the full period, useful when the common T is large.

If r pending speeds >=s include one M-multiple, the subset J could be covered only if
(r-1)Q_J(s)+Q_{J,M}(s) >= (D-2Hr)W_J.
Crucially *any* subset of actual cells may be used, not just contiguous runs. For the stronger shared-marker test write R_J=(D-2Hr)W_J-(r-1)Q_J(s). If any R_J>0, a common marked speed v must be bounded by
v <= min_{J:R_J>0} 2H(D-2H)T |J|/(D R_J).
Test each v=Mw>=s up to that cap with E_J(v)/v>=R_J for **all** J (including negative R_J). If no candidate passes, a cover with all pending speeds >=s is impossible. Every tested condition follows by integrating a pointwise cover inequality over J; no joint independence is assumed. Monotonicity follows since Q_J(s) is nonincreasing and the candidate bank shrinks as s rises. If no positive R_J occurs, leave this relaxation unresolved. The test is valid for any r, M, rational disjoint cells, and any finite N>=s. Arbitrary nonnegative weighted cells give the same necessary inequality by linearity; subset masks are the Boolean vertices of the weight cube, not claimed to exhaust fractional weights.

Gray-order traversal changes one cell at a time, so the E_J(v) bank updates by a single signed vector addition; no independent clipping per mask is required.

## Exact initial root caps at h=2/27, M=14, r=6
Take seven canonical units from {1,2,4,5,7,8,10,11,13}; all 36 omitted pairs, other six speeds arbitrary (repetitions permitted). With N=750:
* Euclid generic first-minimum cap sum 4738, max 143.
* Same finite endpoint envelope on contiguous cell masks, separate marked suprema: sum 2358, max 79.
* All nonempty cell subsets, separate marked suprema: sum 2013, max 79.
* All subsets, ONE common marked speed: sum **1915**, max **72**.

Example (missing 1,4): contiguous 79, arbitrary subsets 59, shared marker 54. Missing (10,13) 57 -> 57 -> 40. In the first mask phase there are 3,183,706 exact cutoff comparisons; shared phase 217 threshold tests, 1,425 marked candidates and 223,808 exact subset checks. Full root result table (omitted pair, separate-all-subsets cap, shared-all-subsets cap):
```
1 2 44 44
1 4 59 54
1 5 59 51
1 7 45 43
1 8 54 54
1 10 54 54
1 11 44 44
1 13 48 48
2 4 76 72
2 5 70 63
2 7 48 48
2 8 59 54
2 10 79 70
2 11 55 55
2 13 65 65
4 5 70 63
4 7 48 48
4 8 54 54
4 10 79 70
4 11 55 55
4 13 65 64
5 7 56 54
5 8 54 54
5 10 46 41
5 11 36 36
5 13 65 65
7 8 45 45
7 10 48 48
7 11 55 55
7 13 48 48
8 10 59 54
8 11 53 53
8 13 64 52
10 11 47 47
10 13 57 40
11 13 50 50
```
These are rigorous upper bounds on the minimum of six unassigned speeds in a potential cover, not actual counterexamples or a completed recursive search. No need to rely on separately closed fixed multipliers 14,28,...; we include them in the relaxation. After assigning a speed recompute the actual surviving cells; the test may be applied again with r decreased. The subset search is exponential in the number of cells and further compression is a separate problem.

## Reproduction (two phases in one script)
```js
const U=[1,2,4,5,7,8,10,11,13],r=6,H=2,D=27,M=14,N=750;
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a},red=(a,b)=>{let g=gcd(a,b);return[a/g,b/g]},lt=(a,b)=>a[0]*b[1]<b[0]*a[1],mn=(a,b)=>lt(a,b)?a:b,mx=(a,b)=>lt(a,b)?b:a;
function clip(c,v){let out=[];for(let [l,b]of c)for(let k=Math.floor(l[0]*v/l[1]);k<=Math.floor(b[0]*v/b[1]);k++){let L=mx(l,[D*k+H,D*v]),R=mn(b,[D*(k+1)-H,D*v]);if(lt(L,R))out.push([red(...L),red(...R)])}return out}
let rows=[],comparisons=0,tests=0,candidates=0,compares=0;
for(let i=0;i<U.length;i++)for(let j=i+1;j<U.length;j++){
 let c=[[[0,1],[1,2]]];for(let v of U.filter((_,k)=>k!==i&&k!==j))c=clip(c,v);
 let T=1;for(let [a,b] of c)for(let d of [a[1],b[1]])T=T*d/gcd(T,d);
 const K=z=>Math.min(H*T,D*z)+Math.max(0,D*z-(D-H)*T)-2*H*z,dat=c.map(([a,b])=>{let A=a[0]*(T/a[1]),B=b[0]*(T/b[1]),E=v=>K(v*B%T)-K(v*A%T),e=new Int32Array(N+1);for(let v=1;v<=N;v++)e[v]=E(v);return{e,E,W:B-A}});
 let B0=Math.min(...c.map(([a,b])=>Math.floor(168*a[1]*b[1]/(27*(b[0]*a[1]-a[0]*b[1]))))),values=new Float64Array(N+1),L=1<<c.length;
 let w=0,m=0,prev=0,cap0=B0,Bcont=B0;
 for(let z=1;z<L;z++){
  let g=z^(z>>1),diff=g^prev,k=31-Math.clz32(diff),sign=(g&diff)?1:-1;prev=g;w+=sign*dat[k].W;m+=sign;
  for(let v=1;v<=N;v++)values[v]+=sign*dat[k].e[v];
  let minbit=g&(-g),cont=(((g+minbit)&g)===0);
  let on=2*H*(D-2*H)*T*m,od=D*(N+1),mn=on,md=od;
  for(let v=N;v>=1;v--){let e=values[v];if(e*od>on*v){on=e;od=v}if(v%M===0&&e*md>mn*v){mn=e;md=v}
   if(v<=B0+1){let a=(r-1)*on*md+mn*od,b=(D-2*H*r)*w*od*md;
    if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b))throw Error("overflow");
    if(a<b){cap0=Math.min(cap0,v-1);if(cont)Bcont=Math.min(Bcont,v-1)}comparisons++;
   }
  }
 }
 function viable(s){tests++;let w=0,m=0,prev=0,cap=Infinity,rs=[],ds=[];values.fill(0);
  for(let z=1;z<L;z++){let g=z^(z>>1),diff=g^prev,k=31-Math.clz32(diff),sign=(g&diff)?1:-1;prev=g;w+=sign*dat[k].W;m+=sign;
   let on=2*H*(D-2*H)*T*m,od=D*(N+1);
   for(let v=s;v<=N;v++){values[v]+=sign*dat[k].e[v];let e=values[v];if(e*od>on*v){on=e;od=v}}
   let num=(D-2*H*r)*w*od-(r-1)*on;
   if(num>0)cap=Math.min(cap,Math.floor(2*H*(D-2*H)*T*m*od/(D*num)));
   rs[g]=num;ds[g]=od;
  }
  if(cap===Infinity)return true;
  for(let v=M*Math.ceil(s/M);v<=cap;v+=M){candidates++;let accum=0,prev=0,good=true,es=dat.map(z=>z.E(v));
   for(let z=1;z<L;z++){let g=z^(z>>1),diff=g^prev,k=31-Math.clz32(diff),sign=(g&diff)?1:-1;prev=g;accum+=sign*es[k];compares++;
    let a=accum*ds[g],b=v*rs[g];if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b))throw Error("overflow");if(a<b){good=false;break}
   }if(good)return true;
  }return false;
 }
 let lo=0,hi=cap0+1;while(hi-lo>1){let s=(lo+hi)>>1;if(viable(s))lo=s;else hi=s}
 rows.push([U[i],U[j],B0,Bcont,cap0,lo]);
}
console.log({rows,comparisons,tests,candidates,compares,sum:[2,3,4,5].map(k=>rows.reduce((a,z)=>a+z[k],0)),max:[2,3,4,5].map(k=>Math.max(...rows.map(z=>z[k])))})
```
The fixed seven-unit replay uses integer cross products below 2^53 and checks the final comparisons. General use BigInt.

Archive lenses: [knot invariant references INV-144–147](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e) for nonlocal subobjects; [permanent gap and H=I(-1) mod 3](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8) for retaining signed subset contributions; [Toda/dihedral dualities](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a) for local update of a global sum. These are analogies; all coverage statements here follow from literal interval mass.
