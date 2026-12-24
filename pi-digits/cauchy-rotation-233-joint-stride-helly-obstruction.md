# Joint stripped-decimal strides: exact gcd decoder and unbounded Helly obstruction

2026-12-24 · Cauchy rotation 233/5413. [Pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_stripped_decimal_period_fibers/README.md).

For h≥1 put P_h=10^h−1; C is the digits-6/7 Cantor set. Let H be a finite nonempty set of strides, g=gcd H.

**Exact joint decoder.** The simultaneous observations z_h=P_h y mod1 for h∈H determine z_g uniquely: gcd(P_h:h∈H)=P_g, by the ordinary Euclidean identity for repunits. Choose integers λ_h with Σ λ_h P_h=P_g and set z_g=Σ λ_h z_h mod1. For arbitrary observations check z_h=(P_h/P_g)z_g mod1 for every h; this is necessary and sufficient for compatibility on the circle. The joint Cantor fiber is then precisely the single P_g fiber, since H contains all multiples of g and any common lift yields the Bezout combination. Therefore the archive's exact signed-lane tests, orbit count and Möbius period spectrum apply with h replaced by g; only g original digit reads are needed for membership of a specified rational y. For reduced q prime to10, M_g=lcm_{h∈H} M_h where M_h=q/gcd(q,P_h), so the common stripped period is lcm of the individual t_h (taking t_h=1 for M_h=1). The gcd decoder does not assert that the individual Cantor fiber tests suffice.

**Theorem (arbitrarily large minimal infeasible banks).** For every r≥2 there is a rational y and r strides such that every proper subset has a simultaneous genuine 6/7 Cantor lift, yet the full bank has none. In particular, there is no bound on the Helly number of separate stripped-stride tests, even for compatible exact rational observations.

Choose r distinct primes p_i, L=∏p_i, h_i=L/p_i. Define a periodic digit word b of length L by b_0=0, b_1=2, all other digits1; let y=0.overline(b). A subset J of stride indices generates a subgroup of Z/L whose connected components are residues modulo g_J=gcd(h_i:i∈J). Under the CRT each component fixes all coordinates outside J. For proper J, at least one coordinate is fixed, so no component contains both 0 and 1 as positions. Hence each component's b-values have range≤1. Subtract its minimum m and add 6 to obtain a binary 6/7 tape x_J at those positions. Then x_J−y has periodic digits 6−m, constant on the g_J residue classes; its period divides g_J, so P_(h_i)(x_J−y) is integral for i∈J. This is a concrete common lift for every proper subset.

For the entire bank g=1. Any genuine x in C has x−y equal to a decimal with ordinary digits c_i=x_i−b_i∈{4,5,6,7}, no borrowing. If P_1(x−y)=9(x−y) is integral, then x−y must be a repeated single digit k/9. Ordinary decimal uniqueness (none of these digits is 0 or9) forces c_i=k for every i. But b_0=0 and b_1=2 differ by2, whereas x_0,x_1 differ by at most1. Contradiction.

Explicit r2: y=7037/333333=0.overline(021111), H={2,3}. Individual lifted tapes are obtained by subtracting each residue lane's minimum; no common lift. r3: L=30, H={6,10,15}, y=7037037037037037037037037037/333333333333333333333333333333. All three pair banks pass and the triple fails. This is an original explicit obstruction to replacing the gcd test with pairwise checks.

Exact replay of all 2^r−2 nonempty proper subsets for primes 2,3,5,7,11,13 prefix r=2..6:
```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let r=2;r<=6;r++){const ps=[2,3,5,7,11,13].slice(0,r),L=ps.reduce((a,b)=>a*b,1),H=ps.map(p=>L/p);
const b=i=>i===0?0:i===1?2:1;
for(let m=1;m<(1<<r);m++){let g=0;for(let i=0;i<r;i++)if(m>>i&1)g=gcd(g,H[i]);let lo=Array(g).fill(3),hi=Array(g).fill(-1);for(let i=0;i<L;i++){lo[i%g]=Math.min(lo[i%g],b(i));hi[i%g]=Math.max(hi[i%g],b(i))}
let pass=hi.every((v,i)=>v-lo[i]<=1);if(pass!==(m!==(1<<r)-1))throw Error("Helly")}
console.log(r,L,H)}
```
For arbitrary r this is an analytic CRT theorem, not merely finite replay. Roots: archive [marked signed edge-orbit solver](https://github.com/eliottcassidy2000/math/commit/2ebacc737eea77198f72f6e94a7c0f35917c49d3), [signed path-count cycle correction](https://github.com/eliottcassidy2000/math/commit/5993964f0820e7072f449c5a8ab862bb2970f85d), [Fibonacci boxes/K4 matching Pythagoras](https://github.com/eliottcassidy2000/math/commit/c348170fd7158ae032f137b281c82f9bdb1277ac). Klein's [extra hidden state changes inverse exponent](https://github.com/eliottcassidy2000/each-problem/commit/04810ce71a47a86052d89506e94f6b45060230ce) is complementary: local views can hide a global compatibility obstruction, here exactly two extreme addresses in different proper residue components. Not a pi-specific approximation construction.
