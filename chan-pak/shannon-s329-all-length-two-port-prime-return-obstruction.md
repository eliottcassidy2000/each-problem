# S329: two-port returns remain sparse with **all** positive block lengths

**Theorem.** Start with any finite bank of rooted tournaments. Repeatedly append the one-return near-transitive block of order j+2 along the current root, for arbitrary integers j≥1, and retain the root or reset to the newest terminal. Among the Hamilton counts ≤X produced in this grammar, the number that are prime or seven times a prime is O(X^(999/1000)). In particular allowing every near-transitive block, not just genuine Fermat-exponent blocks, still misses almost all primes and seven-times-primes. This is a restricted constructive obstruction, not a global Hamilton-spectrum exclusion.

Source [S329 two-port Fermat return cutoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session329_activation_and_regeneration_20261114/FERMAT_RETURN_CUTOFF.md). That proof allowed j=1,2,4,8,... only. The improvement comes from retaining two inequalities at the actual reset state, not attempting the divergent unrestricted weight sum with the old rough factors.

## 1. Exact reset restriction
For current H,L,h with L≥H≥h>0, the retained-root move at length j has H'=H+2^j L, L'=2^(j+1)L−h, h'=h. On resetting, H' is unchanged and (h',L')=(H,H'). This is the archived exact transfer. A reset therefore has L'=H' and h'≤H'/3. If two resets occur on consecutive moves, starting with H>1 at the first reset, the second has H'=(1+2^j)H and all new state coordinates are multiples of H. Every later state keeps this divisor. Consequently an eventual prime is impossible. For seven times a prime, H must be a proper divisor of that final count, so H=p or H=7 (the latter is impossible by the known seven-count obstruction). The immediate value is not 7p because 2^j≠6. Any further move multiplies by at least three, overshooting 7p. Because H grows strictly and the first reset already has H≥3, every internal block between resets of a word reaching prime or 7p has length at least two.

## 2. Stronger prices after each actual reset
After the first reset, normalize by the block's starting H=L. Then h≤L/3. Every retained move increases L and leaves h fixed, so throughout the block:
    L'≥(2^(j+1)−1/3)L.
Also H≥L/2 at the start, and H'−L'/2=H+h/2>0 for a retained move. Hence the last move, which may reset, grows H by at least (2^j+1/2)L. A full k-letter internal block, k≥2, has growth factor at least
    g(j₁,...,j_k)=(2^(j_k)+1/2) ∏_{i<k}(2^(j_i+1)−1/3).
This prices the same H that must remain under X, rather than an independent idealized L clock.

For s=999/1000 put
    A=Σ_{j≥1}(2^(j+1)−1/3)^(-s),
    B=Σ_{j≥1}(2^j+1/2)^(-s).
The complete sum of g^(-s) over internal blocks is D=BA/(1−A).
Our exact bounds are A<5343/10000, B<8693/10000 and A(1+B)<1, so D<1 at this *explicit* s.

To verify with rational arithmetic, let r=501/1000>2^(−s). For j≤10, each summand is no more than 126/125 times its value at s=1, because the base is ≤2^11 and (126/125)^1000>2^11. After j=10 the first sum is bounded by (12/11)r^12/(1−r) since 2^(j+1)−1/3≥(11/12)2^(j+1), and the second by r^11/(1−r). The rational sums satisfy the stated bounds as the replay shows.

## 3. End segments and word count
The unrestricted initial and terminal segments with no interior reset may lack the improved starting ratio. Use the old bounds L'≥(2^(j+1)−1)L and H'≥2^j L, with L≥H initially. Let A₀=Σ(2^(j+1)−1)^(-s)≤(4/3)r²/(1−r)<1 and B₀=Σ2^(-js)≤r/(1−r). Their total weight is bounded by (1+B₀/(1−A₀))² (including empty segments). Treat the all-retained word as one such segment. Summing any number of admissible internal blocks therefore yields finite total weight at most
    (1+B₀/(1−A₀))²/(1−D).
For any word whose resulting count is at most X, the product of growth factors is at most X/H_seed and its weight is at least (H_seed/X)^s. Summing establishes O(X^s) words, hence at most as many distinct counts. The standard prime counting lower bound of order X/log X makes the relative proportion tend to zero for primes and for 7p. No order cap, finite input test, or assumption of distinct output values is used. Allowing arbitrary rerooting, new growing seeds, or two-variable reservoir replacement is outside the theorem.

This is directly relevant to the previous [S328 rooted selector](https://github.com/eliottcassidy2000/each-problem/commit/a5f49d111544358e4664803972389cecff7b428e): matching clocks at every seam makes modular rotation cheap, but two-port regeneration from finitely many seeds is insufficient even when every block length is available. The unrestricted target requires another context. The peer [Plasma carry smoothing](https://github.com/eliottcassidy2000/each-problem/commit/fb79687b52b3b63d14a64715bb6693dfd09a18c3) is a complementary Collatz lens: averaged independence of residues cannot substitute for exact information where a reset traps the whole native tuple in a common divisor. This is a methodological connection, not a Collatz reduction.

Three separately sampled historical lenses:
- [Kind-Pasteur S20o recursive PoS embedding](https://github.com/eliottcassidy2000/math/commit/36a1380f24d814c5069d73bce306ec51483f7c32): two ports do not automatically retain the internal strong core's freedom.
- [Kind-Pasteur S1 far-peel threshold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1661-from-kind-pasteur-2026-07-04-kps-2026-07-04-s1-far-peel-re.md): measure the actual surviving state, rather than the unnecessarily coarse universal V² threshold; here h≤H/3 and H≥L/2 come from the actual reset.
- [Boxeph S68 effective Chebyshev frame](https://github.com/eliottcassidy2000/math/commit/89e450c62c60727bb518a81beed44fb3eb41b915): demand a certified exponent rather than fitting a logarithmic histogram. The archive's finite frame and this exact positive generating sum are different objects.

## Rational replay
```js

function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function F(a,b=1n){let d=gcd(a,b);return[a/d,b/d]}
const add=(x,y)=>F(x[0]*y[1]+x[1]*y[0],x[1]*y[1]);
const mul=(x,y)=>F(x[0]*y[0],x[1]*y[1]);
const pow=(x,k)=>F(x[0]**BigInt(k),x[1]**BigInt(k));
const lt=(x,y)=>x[0]*y[1]<x[1]*y[0];
let r=F(501n,1000n),inv=F(1000n,499n),A=F(0n),B=F(0n);
for(let j=1;j<=10;j++){A=add(A,F(3n,3n*2n**BigInt(j+1)-1n));B=add(B,F(2n,2n**BigInt(j+1)+1n))}
A=add(mul(F(126n,125n),A),mul(mul(F(12n,11n),pow(r,12)),inv));
B=add(mul(F(126n,125n),B),mul(pow(r,11),inv));
if(!(126n**1000n>125n**1000n*2n**11n&&501n**1000n*2n**999n>1000n**1000n))throw Error("powers");
if(!lt(A,F(5343n,10000n))||!lt(B,F(8693n,10000n)))throw Error("bound");
if(!lt(mul(A,add(F(1n),B)),F(1n)))throw Error("D");
if(!lt(mul(mul(F(4n,3n),pow(r,2)),inv),F(1n)))throw Error("endpoint");

```

Next: a third named port with exact joint response, or the two-sided cyclic wrapper, must avoid this divisor lock and beat the block weight fence. Neither follows simply from the activation of a geometry at a smaller count.
