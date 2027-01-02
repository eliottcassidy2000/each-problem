# S80: affine peel depth has an exact progression compiler and an anchor exception

Source [June 22 S80 actual log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50931-L50942), actual [relation-depth code](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_covolume_dichotomy_bridge_codex_s80.py) read. It measures affine-normalized peel depth, but imports the genuine-wide predicate from S78 which normalizes the gcd of the surviving absolute clocks, not offsets. Those differ when the removed vertex is the 0 anchor. The reported over-Q depth-2 census is not contradicted.

## Exact all-order peel algorithm
For a finite sorted integer set E, define affine diameter of a non-singleton S as (max S-min S)/gcd_{x in S}(x-min S). For arbitrary target B>=1, the least number of deletions to affine diameter <=B equals
```
|E| - max_{a<b in E, 1<=m<=B, m|(b-a)}
           #{x in E: a<=x<=b, x==a mod ((b-a)/m)}.
```
Any tested progression intersection has gcd of offsets divisible by its tested step, so diameter <=m. Conversely any optimal subset has endpoints a,b and exact offset gcd step (b-a)/m with integer m<=B; its points all lie in that progression. Thus its candidate is at least as large. This gives O(B k^3) divisibility operations for E of size k, not exponential subset enumeration. Singleton cases can be handled separately. The witness retains actual endpoints and step rather than a norm proxy.

## Genuine-wide versus affine depth one

Suppose 0 in E, |E|=k>=10, primitive in the S78 sense, and max E<=22. The code for is_genuine_wide forbids removal of any one vertex leaving raw-gcd-reduced span <=14. The only way an affine one-peel can nevertheless reduce the span to <=14 is deletion of 0; otherwise raw gcd equals offset gcd. The surviving k-1 points must have affine gcd g>=2. If g>=3 their span is >=3(k-2)>=24, impossible. Thus g=2, and all nonzero survivors have the same parity. Even survivors would make original E nonprimitive. Hence the precise mismatch bank is
```
E = {0} union A,  A a (k-1)-subset of {1,3,5,...,21},  k=10,11,12.
```
Conversely each such bank is genuine-wide in the archived raw-normalization test: after dropping 0, at least 9 distinct odd integers <=21 give gcd 1 and raw span >=16. After dropping any other clock, at least 8 odd elements remain, gcd 1, largest >=15. Thus exact affine depth is one. For k=10,11,12, counts are 55,11,1; for the archived span<=18 window only k10 has one, which is the actual S78 global leading E={0,1,3,...,17}. Consequently the statement "all genuine-wide rows have relation depth>=2" is not valid if depth is the affine metric used by S80. Low depth does not automatically mean a bounded base with a single large clock in anchored coordinates.

## Exact physical audit of mismatch bank
At span<=22, q0 maxima respectively 52685/119119, 80027/153153, 4016492/6789783; gK8 dual maxima 393157/85085, 5776418/1072071, 68674741/11316305. All 67 mismatch rows clear both their Q and their dual caps. Use the common integer grid 7*lcm(1,...,22)=1629547920, all sector-boundary events, and exact midpoint masks. The correction is therefore a named finite benign class, not a new counterexample to the actual over-Q depth-two audit.

```javascript

function gcd(a,b){return b?gcd(b,a%b):a}let L=1;for(let e=1;e<=22;e++)L=L*e/gcd(L,e);const D=7*L,g=[10,0,0,1,0,0,10],pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
let bp=new Set([0,D]);for(let e=1;e<=22;e++)for(let j=0;j<=7*e;j++)bp.add(j*L/e);let b=[...bp].sort((a,b)=>a-b),rows=[];for(let i=1;i<b.length;i++){let M=Array.from({length:23},(_,e)=>1<<(Math.floor(e*(b[i]+b[i-1])/(2*L))%7));rows.push([b[i]-b[i-1],M])}
let out=[];for(let [k,qn,qd] of [[10,1229,2744],[11,65599,123480],[12,14873,24696]]){let count=0,over=0,maxP=0,maxG=0,argP=[],argG=[];function rec(a,j){if(a.length===k-1){count++;let P=0,G=0;for(let [w,M] of rows){let mask=1;for(let e of a)mask|=M[e];let t=7-pc(mask);if(!t)P+=w;G+=w*g[t]}if(P*qd>qn*D)over++;if(P>maxP){maxP=P;argP=a.slice()}if(G>maxG){maxG=G;argG=a.slice()}return}for(let i=j;i<=21;i+=2)rec([...a,i],i+2)}rec([],1);out.push({k,count,over,maxP,maxG,argP,argG,D})}return out;
```
Three historical lenses: [signed head versus unsigned relaxation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23881-L23889), [carrier ledger and lost coordinates](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43271-L43279), [SDP phase and finite error](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66137-L66145). The connection is the preserved absolute anchor in the [marked lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md). This is not an unrestricted relation-depth separator or a general LRC proof.
