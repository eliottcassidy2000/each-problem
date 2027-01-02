# S79 full bounded-base q6 contraction: sharp factor 14/15 for any far insertion

Source [codex S79 addendum and actual Lean-facing receipt](https://github.com/eliottcassidy2000/math/commit/ce646549a3ac5f3f41d760f5c75fac44b29365b1), actual [S79 arithmetic-kernel reflection](https://github.com/eliottcassidy2000/math/blob/ce646549a3ac5f3f41d760f5c75fac44b29365b1/07-reflections/lrc14-gk8-q6-arithmetic-kernels-codex-s79.md) read. The source has a few special contraction rows and a 15-base scout; here the entire bounded-base bank is closed with a much smaller endpoint cutoff than the original period of 7*lcm(B). This is a checked elementary interval theorem, not a Lean build.

**Theorem.** For every nonempty B subset {1,...,14} and every integer f>=15, q6({0} union B union {f}) <= (14/15)q6({0} union B). The constant is sharp, e.g. B={1,2,14}, f=15. No primitive or cardinality restrictions. It does not assert repeated uniform contraction after the base itself becomes unbounded, nor does q6 contraction by itself imply the gK8 dual extremality.

The anchored q6 event is exactly U_B={x in [0,1): frac(bx)<1/7 for all b in B}. Let its disjoint interval components have total length Q and count C. It includes [0,1/(7 max B)), so Q>0. The primitive of 1_{frac(fx)<1/7}-1/7 is f^(-1) times a periodic sawtooth with oscillation 6/49. Therefore q6(B+f)<=Q/7+6C/(49f). This is <=14Q/15 provided f>=90C/(581Q). Thus it suffices to check f>=15 up to floor(90C/(581Q))+1, after which the continuous primitive bound covers every integer. No enumeration of the period is necessary.

Use D=7*lcm(1,...,14)=2522520. Grid all starts and ends of each b-bin0 interval, 152 grid points. At each open cell retain the mask of b whose phase is in bin0; U_B is the union of cells whose masks contain B. Merge adjacent cells to obtain the actual C and total integer length Q_D. For any endpoint a in D-scaled integer coordinates, F(a,f)=floor(fa/D)L+min(fa mod D,L), L=D/7. Thus the exact q6 ratio is sum(F(q,f)-F(p,f))/(f Q_D) over merged intervals [p,q]. The largest per-base tail cutoff is only 26, over 16,383 nonempty bounded bases. All 24,770 exact ratio comparisons pass and the maximum is 14/15 (literal B={1,2,14}, f=15).

```javascript

function gcd(a,b){return b?gcd(b,a%b):a}let L=1;for(let e=1;e<=14;e++)L=L*e/gcd(L,e);const D=7*L;
let bp=new Set([0,D]);for(let e=1;e<=14;e++)for(let j=0;j<e;j++){bp.add(7*j*L/e);bp.add((7*j+1)*L/e)}
let b=[...bp].sort((a,b)=>a-b),rows=[];for(let i=1;i<b.length;i++){let mask=0;for(let e=1;e<=14;e++)if(Math.floor(e*(b[i]+b[i-1])/(2*L))%7===0)mask|=1<<(e-1);rows.push([b[i-1],b[i],mask])}
let maxnum=0,maxden=1,arg=null,maxcut=0,checks=0,violations=0,maxBySize=Array.from({length:15},()=>({num:0,den:1,arg:null,ties:0}));const pc=x=>{let p=0;while(x){x&=x-1;p++}return p};
function F(x,f){let y=f*x;return Math.floor(y/D)*L+Math.min(y%D,L)}
for(let B=1;B<16384;B++){let a=[],total=0;for(let [p,q,S] of rows)if((S&B)===B){total+=q-p;if(a.length&&a.at(-1)[1]===p)a.at(-1)[1]=q;else a.push([p,q])};let cutoff=Math.floor(90*a.length*D/(581*total))+1;maxcut=Math.max(maxcut,cutoff);let row=maxBySize[pc(B)];
for(let f=15;f<=Math.max(15,cutoff);f++){let num=0;for(let [p,q] of a)num+=F(q,f)-F(p,f);let den=f*total;checks++;if(num*15>den*14)violations++;if(num*maxden>maxnum*den){maxnum=num;maxden=den;arg=[B,f,a,total]}if(num*row.den===row.num*den)row.ties++;if(num*row.den>row.num*den){row.num=num;row.den=den;row.arg=[B,f,a,total];row.ties=1}}}
return{D,points:b.length,maxnum,maxden,ratio:maxnum/maxden,arg,maxcut,checks,violations,maxBySize};

```
Note: the optional per-cardinality table is a report of scanned ratios, not a proof of smaller cardinality-specific global maxima; the analytic tail cutoff is chosen only for the global 14/15 claim. The witness for equality has U_B=[0,1/98), then inserting 15 gives [0,1/105), ratio 14/15.

A distinct simple compression of the S79 factorial read is worth retaining. If T=number of missing sectors, let U=T(6-T). The dual
```
10q0+q3+10q6 = E[(U-5)(U-8)/4]
```
since the possible U are 0,5,8,9. It is a quadratic in the reflection-invariant physical miss mark, not just a general quartic factorial polynomial. The convex secant through U=0,9 gives L<=10-E U (equality only for U in {0,9}); this is a sufficient second-moment target, not a proven bound on the actual feasible moment region.

Archive lenses: [orthogonality boxes and connected layers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L18271-L18279), [individual live-color period vs aggregate](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L38731-L38739), [correction of spectral amplitude table](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63277-L63285). The [radial band atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/radial-band-filter/README.md) suggests extracting one bounded atom without claiming full profile majorization; the [previous S78 dual proof](https://github.com/eliottcassidy2000/each-problem/commit/80ac56e0035b470cac12d28968c63e5e5c4e4c71) covers arbitrary two-far rows by a separate exact marked bound.
