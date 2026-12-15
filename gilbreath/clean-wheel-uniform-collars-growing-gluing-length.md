# Clean wheel: prime-uniform collars and a growing gluing length

The [finite collar census](https://github.com/eliottcassidy2000/math/blob/6e898904cadce0518178e331deb8b494aa55ed46/research/gilbreath-clean-wheel-collars-primes-through-47.md) suggested entrance and exit depths 3 and 4. They are exact for **every prime p≥17**. The depth is stable but the first uniform gluing length is not: any length L at which every viable entrance joins every viable exit, at every phase, must satisfy **floor(L²/4)+1≥p**. Thus the needed interior length is at least 2√(p−1). This is a one-wheel result, not a prime occurrence or simultaneous CRT transport result.

## Phase flats give a finite symbolic proof across primes

The phase state is (c,g,t). The next state for sign s is (c+1,g+s(c+1),t+g+s(c+1)); the previous state is (c−1,g−s c,t−g). In both directions start with bad set B_0={t=0} and set B_(d+1)={t=0} union the intersection of the two sign preimages of B_d. Each B_d is a finite union of affine flats in three coordinates. Store exact reduced equations. Pullback is affine substitution, intersections concatenate equations, and one may discard a flat contained in another.

Over Q the counts of newly bad pieces and their equations are given below. Signs in a single row are linked, and all earlier pieces persist.
```
depth    forward newly bad                    backward newly bad
 0       t=0                                  t=0
 1       c=-1, g+t=0                          t=g
 2       c=-2, g=±3, t=∓4                     c=0, t=2g
 3       c=-3, g=±5, t=∓7                     c=1, g=±3, t=±7
 4       none                                  c=2, g=±5, t=±12
 5       already stable                        none
```
This is a symbolic calculation, not a test of finitely many large primes: all nonunit pivot and row-normalization divisors in the replay have prime factors in {2,3,5,7,11,13,17,19}. The same exact reductions, including inconsistency and containment tests, therefore specialize for primes outside that set. The last forward point (-3,5,-7) and last backward point (2,5,12) are outside the preceding sets for all p>19, so the depths are minimal. Explicit field iteration at the remaining primes gives p=2,3,5,7,11,13,17,19 respectively (3,3),(3,3),(3,4),(2,2),(3,4),(4,5),(3,4),(3,4).

## Gap projection already obstructs joining

At any phase, every gap residue has at least one viable label at both boundaries: the displayed flats remove only a bounded number of labels per fixed gap and phase. Choose an integer start phase c centering the L actual phase increments c+1,…,c+L about zero. Along any route, even allowing all forbidden labels, the integer gap displacement with this choice of lifts is a signed sum of those increments. Every such sum has the same parity, and its absolute value is at most S=sum |c+j|=floor(L²/4). Hence at most S+1 residues can occur, regardless of the start gap or label. If S+1<p, some terminal gap is missing even before enforcing cleanliness; a viable label at that gap witnesses failure of gluing.

## Replay
The following exact-integer script returns the two rational tables and the exceptional primes. The values remain small integers.
```js
function symbolic(){
const seen=new Set(),steps=[];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function norm(a){const d=a.reduce(gcd,0);if(d>1)seen.add(d);if(!d)return a;const j=a.find(x=>x);return a.map(x=>x/d*Math.sign(j))}
function red(R){let A=R.map(norm),i=0;for(let j=0;j<3;j++){
 let l=A.findIndex((r,k)=>k>=i&&r[j]);if(l<0)continue;[A[l],A[i]]=[A[i],A[l]];const p=A[i][j];seen.add(Math.abs(p));
 for(let k=0;k<A.length;k++)if(k!==i&&A[k][j]){const q=A[k][j];A[k]=norm(A[k].map((x,t)=>p*x-q*A[i][t]));}
 i++;
 }for(let k=i;k<A.length;k++)if(A[k][3])return null;return A.slice(0,i).map(norm)
}
const key=JSON.stringify;
const sub=(a,b)=>{const c=red([...a,...b]);return c&&key(c)===key(a)};
function pre(a,s,rev){return a.map(([c,g,t,u])=>rev?[c-s*g,g-t,t,u-c]:[c+s*(g+t),g+t,t,u+c+s*(g+t)])}
function solve(rev){const wall=[[0,0,1,0]],counts=[],lists=[];let F=[wall];for(let d=0;d<8;d++){
 counts.push(F.map(f=>f.length));lists.push(F);
 const H=new Map([[key(wall),wall]]);
 for(const a of F)for(const b of F){const z=red([...pre(a,1,rev),...pre(b,-1,rev)]);if(z)H.set(key(z),z)}
 const M=[...H.values()];const G=M.filter((f,i)=>!M.some((g,j)=>j!==i&&g.length<=f.length&&sub(f,g))).sort((a,b)=>key(a).localeCompare(key(b)));
 if(key(F)===key(G))return {counts,lists};F=G;
 }}
const f=solve(false),b=solve(true);const exceptional=[...seen].flatMap(n=>{const a=[];for(let p=2;p<=n;p++)if(n%p===0){a.push(p);while(n%p===0)n/=p}return a}); return {f,b,exceptional:[...new Set(exceptional)].sort((a,b)=>a-b),seen:[...seen].sort((a,b)=>a-b)};
}
console.log(symbolic());
```

## Atlas and three archive tests
The [phase-matched cost card](https://github.com/eliottcassidy2000/abstract-structures/blob/334667a4129076e198ceaa2043a9a281e0f4e5f0/abstract-concepts/finite-transfer-cost-separability-and-seam-matching.md) keeps the seam address. Here the gap coordinate alone prevents a match even after both separate endpoint tests pass.
- [Signed prime-clock Gram](https://github.com/eliottcassidy2000/math/blob/399637b26d86b31ebcd8563bb1cdf16538adbd94/01-canon/theorems/THM-3347-u-spine-signed-prime-clock-gram-and-projective-fold-boundary.md): the unfurled sign mark certifies positivity; here the sum-of-absolute-values shell must still carry the fixed parity.
- [Colored-cycle Burnside](https://github.com/eliottcassidy2000/math/blob/6e85ac32e58e41d8a84f62121d03547ebc7e4981/05-knowledge/results/chanpak_h9_cycle_metagraph_20261114/PACKING_BURNSIDE.md): prescribed marks affect the quotient count; here a phase minimum cannot stand in for a phase-uniform gluing length.
- [Apex partition inversion](https://github.com/eliottcassidy2000/math/blob/84b30d8c1a4fb8004c21e60eae98f231ef0037ee/05-knowledge/results/session153_gadgets_20261103/mobius/NOTE.md): extracting the one-cycle contribution requires keeping the distinguished apex; here computing only endpoint marginals loses the paired reachability relation.
