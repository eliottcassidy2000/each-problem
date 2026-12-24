# Rotation 328 | A unique hereditary eleven-speed failure core and a three-parameter primitive obstruction

Source [Opus S364, THM-1055](https://github.com/eliottcassidy2000/math/commit/d59950ee540787e8baba095d77e53be19134091d). The archived thirteen-speed primitive witness V={27,36,46,70,101,114,117,121,140,160,194,277,293} has B5 about -0.360134. The source exhibits dilations and diagnoses sampling bias. Here the failure extends to two independently freely chosen physical speeds, not merely a common dilation.

## Exact hereditary obstruction
For any finite speed set W define B_j(W) = integral sum_{r=0}^j (-1)^r binom(C_W(t),r) dt, where C counts bad coordinates at radius 1/14. Pascal gives B5(W union {x})=B5(W)-integral 1_{D_x} b4(C_W) and b4(c)=1 if c=0, binom(c-1,4) otherwise. In particular B5 is nonincreasing under extension, regardless of speed or alignment. A negative core is hereditary under adjoining arbitrary distinct speeds.

All 8192 subsets of the archive witness have exact negative counts by size:
- sizes 0 through 10: none (minimum at size 10 is 138701603022739/1425552100932960 > 0).
- size 11: exactly one, U={27,36,46,70,101,114,117,121,140,160,194}, B5(U)=-3884847507203/109657853917920.
- size 12: all 13.
- size 13: the unique full witness, B5=-41667215706285626747/115699234063819966560.

Thus U is the unique inclusion-minimal failing core of this specific witness, and no proper subset fails. No claim of global minimality among all speed families.

## Primitive, comparable, sieve-blocked three-parameter family
For every positive k divisible by Q=lcm(8,...,14)=360360, and every pair of distinct coprime integers x,y in [211k,250k], W=kU union {x,y} is primitive (gcd(x,y)=1), has maximum/minimum <=250/27<10, blocks all seven denominators 8,...,14 (every core coordinate divisible by Q), and B5(W)<= B5(U)<0. These failures are not dilates, and the two newly added speeds can vary independently subject only to coprimality. They meet even the archive's comparable-sampling range.

Counting: with H large, take multiples k of Q up to H/250, for instance H/500<=k<=H/250. The integer interval of x,y has length L=39k+1. The count of ordered pairs with common divisor >1 is at most sum_{d=2}^{250k}(L/d+1)^2 <=(3/4)L^2+O(k log k) (sum_{d>=2}d^-2<=1/4+integral_2^infinity x^-2 dx=3/4). Thus Omega(k^2) unordered distinct coprime pairs remain. The smallest element is 27k and recovers k uniquely. The number of such 13-element primitive failures in [1,H] is Omega(H^3), even conditioned on all seven denominator obstructions and comparability. This is a sparse lower bound, compatible with the density-zero theorem of pass326.

## Exact replay
The cut endpoints are (14h±1)/(14v). Choose D=14*lcm(V), so all endpoints integral. Toggle the active mask at each sorted endpoint, recording interval length for each mask. Superset zeta transform gives the intersection numerator I[S] for all subsets. Set A[S]=(-1)^|S| I[S] if |S|<=5, else zero. Subset zeta transform then yields B[W]=D B5(W). No numerical clipping or tolerance.
```js
const V=[27,36,46,70,101,114,117,121,140,160,194,277,293];
const gcd=(a,b)=>b===0n?a:gcd(b,a%b);
const D=14n*V.reduce((a,b)=>a*BigInt(b)/gcd(a,BigInt(b)),1n);
const E=new Map(); function flip(t,j){E.set(t,(E.get(t)||0)^(1<<j))}
for(let j=0;j<13;j++){let v=BigInt(V[j]),s=D/v,w=s/14n;
 for(let h=0n;h<=v;h++){let a=h*s-w,b=h*s+w;if(a<0n)a=0n;if(b>D)b=D;if(a<b){flip(a,j);flip(b,j)}}}
const Z=Array(8192).fill(0n);let m=0,last=0n;
for(let t of [...E.keys()].sort((a,b)=>a<b?-1:a>b?1:0)){Z[m]+=t-last;m^=E.get(t);last=t}
console.assert(Z.reduce((a,b)=>a+b,0n)===D);
for(let i=0;i<13;i++)for(let m=0;m<8192;m++)if(!(m>>i&1))Z[m]+=Z[m|1<<i];
const pop=m=>m.toString(2).replace(/0/g,"").length;
const B=Z.map((z,m)=>pop(m)<=5?z*BigInt((-1)**pop(m)):0n);
for(let i=0;i<13;i++)for(let m=0;m<8192;m++)if(m>>i&1)B[m]+=B[m^(1<<i)];
const N=Array(14).fill(0);
for(let m=0;m<8192;m++)if(B[m]<0n)N[pop(m)]++;
console.assert(N.join(',')==='0,0,0,0,0,0,0,0,0,0,0,1,13,1');
console.assert(B[2047]*109657853917920n===-3884847507203n*D);
```
(The eleven-site mask is 2047, the first eleven coordinates.)

Archive lenses: [interval-locker zeta transform](https://github.com/eliottcassidy2000/math/commit/84f2ed77adc275adad31d94445bcbd73a5c4e362) suggests exact mask aggregation, [primitive ternary lattice](https://github.com/eliottcassidy2000/math/commit/3759a0b75c37a540c56bd7988eb7120ce82ebb60) distinguishes a primitive vector from a scaled orbit, and [far-element contraction](https://github.com/eliottcassidy2000/math/commit/b496165fe2f5e6fa3c500d45b997319c6a5578c9) separates the stable core from freely varying coordinates. Gauss's [CRT steering](https://github.com/eliottcassidy2000/each-problem/commit/58ae9707361387502508ab33b6b0fe1d483719d1) provides an analogous reason to hold a small marked modular bank fixed without asserting full physical equidistribution.

No result on whether such W has a lonely time; a negative BONF5 bound does not assert failure of LRC.
