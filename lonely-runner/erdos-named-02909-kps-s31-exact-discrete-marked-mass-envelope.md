# Transfer 627 — S31: exact discrete marked mass envelope for a rational region

[Actual S31 source](https://github.com/eliottcassidy2000/math/commit/5c2b55105dd29d6e58ac743b90437dd1d3c9356f), [reflection](https://github.com/eliottcassidy2000/math/blob/5c2b55105dd29d6e58ac743b90437dd1d3c9356f/07-reflections/the-rational-irrational-duality.md), and the frozen LRCFarPeelGood.lean density bridge read. S31 hands off the rational safe-region floor to the finite-window computation. [Euclid's sharp arbitrary-phase cap](https://github.com/eliottcassidy2000/each-problem/commit/431cf1ff42da6a5f8224011161dfac1421b7285d) replaces a crude oscillation bound. Here both the ordinary and the marked pending speeds have *exact physical-phase suprema* over all integer heights, rather than the continuous phase maximum. The result is a necessary cover test, not a complete all-multiplier theorem.

## Exact discrete envelope
Let a rational region U be the union of pairwise disjoint intervals I_i=(A_i/T,B_i/T) using a common positive integer T. Endpoints have measure zero. Let h=H/D, 0<2H<D, p=2h, W=sum_i(B_i-A_i). For integer v>0 put
K(z)=min(HT,Dz)+max(0,Dz-(D-H)T)-2Hz, 0<=z<T,
E(v)=sum_i[K(vB_i mod T)-K(vA_i mod T)].
The literal danger mass of v on U is p|U|+E(v)/(DTv). Proof: the primitive of the unit-period danger indicator is p*x plus the periodic correction min(h,{x})+max(0,{x}-1+h)-p{x}; substitute endpoints and divide by v. No phase average is used. E is exactly T-periodic.

For permitted speeds v>=s with M|v, the exact supremum of the correction E(v)/v equals the maximum of 0 and the finitely many ratios from v in [s,s+lcm(T,M)-1] divisible by M. Indeed each residue class modulo lcm(T,M) has a fixed numerator; if positive its first qualifying v maximizes it, if negative its supremum is 0 as v grows (zero is a legitimate upper bound even when not attained). Thus this exact supremum is nonincreasing with s. Call it Q_M(s). For r pending ordered speeds each >=s, at least one divisible by M, a necessary condition to cover U is
(r-1)Q_1(s)+Q_M(s) >= (D-2Hr)W.
This applies to any nonempty rational region U, including a union of components; it needs no independent-phase assumption. If all are unmarked use r Q_1. At a fixed whole-core safe set one may use the inequality on every subset of its component intervals. Larger common periods cost more work; no universal complexity bound or dominance over every span test asserted.

## Single shared marked speed across cells
For each component of U use its own reduced T_i and W_i. Retain a common candidate v divisible by M, >=s, satisfying E_i(v)/v >= R_i(s)=(D-2Hr)W_i-(r-1)Q_{1,i}(s) on EVERY cell. If any R_i>0, this is an exact finite candidate bank for this relaxation: v <= max_{u multiple M mod lcm(T_i,M)} E_i(u)/R_i(s). Intersect the resulting caps and test the literal phases. If all R_i<=0, the test may conservatively keep the branch. This gives a stronger (or equal) necessary condition than checking each cell separately with its own best marked speed. On the initial seven-unit banks below the shared-mark test happens to tie the separate-cell cap; deeper prefixes could differ. No assertion of exact joint cover feasibility follows from these marginal upper bounds.

## Exact replay on the 36 initial seven-unit cores
U0={1,2,4,5,7,8,10,11,13}; omit two distinct elements, clip [0,1/2] by remaining seven at h=2/27, with six pending and M=14. For each resulting cell compute suffix maxima of E(v)/v (ordinary and multiple-of-14), up to B0+lcm(T,14), where B0 is Euclid's first generic cap floor(168/(27 Lmax)). For every s<=B0+1 this includes at least one representative of every admissible phase. A failure of the necessary inequality bounds the first remaining speed by s-1.

| method | sum of 36 caps | max cap |
|---|---:|---:|
| arbitrary-phase single-cell cutoff | 4738 | 143 |
| exact physical phase, all unmarked | 3744 | 121 |
| exact physical phase, one marked multiple | 2617 | 79 |
| one common marked value across all cells | 2617 | 79 |

The mark alone sharpens 28 out of 36 already phase-specific bounds. Examples: missing (1,4) 143 ->121 ->79; missing (1,2) 118 ->101 ->49. This is a proved finite upper bound on the least of the six unknown speeds of any covering candidate, not a proof that no such candidate exists. 43,893 exact cutoff comparisons, 6,015,963 numerator evaluations; separate shared-candidate replay 307 threshold tests, 2,013 marked speeds, 12,178 cell comparisons. The use of lcm(T,M) rather than T for the marked progression is essential.

```js
const U=[1,2,4,5,7,8,10,11,13],r=6,H=2,D=27,M=14;
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a},red=(a,b)=>{let g=gcd(a,b);return[a/g,b/g]},lt=(a,b)=>a[0]*b[1]<b[0]*a[1],mn=(a,b)=>lt(a,b)?a:b,mx=(a,b)=>lt(a,b)?b:a;
function clip(c,v){let out=[];for(let [l,b]of c)for(let k=Math.floor(l[0]*v/l[1]);k<=Math.floor(b[0]*v/b[1]);k++){let L=mx(l,[D*k+H,D*v]),R=mn(b,[D*(k+1)-H,D*v]);if(lt(L,R))out.push([red(...L),red(...R)])}return out}
let rows=[],checks=0,markgain=0,arith=0;
for(let i=0;i<U.length;i++)for(let j=i+1;j<U.length;j++){
 let c=[[[0,1],[1,2]]];for(let v of U.filter((_,k)=>k!==i&&k!==j))c=clip(c,v);
 let B0=Math.min(...c.map(([a,b])=>Math.floor(168*a[1]*b[1]/(27*(b[0]*a[1]-a[0]*b[1]))))),O=B0,Q=B0;
 for(let [a,b]of c){
  let T=a[1]*b[1]/gcd(a[1],b[1]),A=a[0]*(T/a[1]),B=b[0]*(T/b[1]),W=B-A;
  let K=z=>Math.min(H*T,D*z)+Math.max(0,D*z-(D-H)*T)-2*H*z,E=v=>K(v*B%T)-K(v*A%T);
  let cap=B0+T*M/gcd(T,M),o=[0,1],m=[0,1];
  for(let v=cap;v>=1;v--){let e=E(v);arith++;
   if(e*o[1]>o[0]*v)o=[e,v];if(v%M===0&&e*m[1]>m[0]*v)m=[e,v];
   if(v<=B0+1){
    if(r*o[0]<(D-2*H*r)*W*o[1])O=Math.min(O,v-1);
    if((r-1)*o[0]*m[1]+m[0]*o[1]<(D-2*H*r)*W*o[1]*m[1])Q=Math.min(Q,v-1);
    checks++;
   }
  }
 }
 if(Q<O)markgain++;rows.push([U[i],U[j],B0,O,Q,c.length]);
}
console.log({checks,arith,markgain,rows,max:[2,3,4].map(k=>Math.max(...rows.map(z=>z[k]))),sum:[2,3,4].map(k=>rows.reduce((a,z)=>a+z[k],0))})
```
All products in this fixed replay are below 2^53 (T<=27*13*11, v<=14T+144, suffix denominator at most v; tighter bound T reduces the maximum product). General implementation should use BigInt. For the common marked test, compute the same ordinary suffix maxima, and test the cap and every E_i ratio as above.

## Archive connections
[Exact Eisenstein/5-cycle/packing correction](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8): literal correction rather than a scalar leading term. [Reverse-Markov max-gap reduction](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0): take a maximum before using a bound. [OCR exact rationality and permutation-pair overlap](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe): joint support marks change the effective rational normalization. These are structural lenses. The exact slack-lattice compiler in [S30 transfer](https://github.com/eliottcassidy2000/each-problem/commit/57898f24e98450225baa3fef3b1bc67897f0b108) is the final-slot specialization, where the covering condition itself is exact.
