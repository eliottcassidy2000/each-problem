# S83: exact mesoscopic pair-energy asymptotic down to the cube-root scale

**Theorem.** Let g(0)=1, g(2v+1)=g(v), g(2v)=g(v)+v+(v mod2), and N=2^(n−1), the number of n-bit words. Write E(Δ)=#{v,v' in [N,2N): |g(v)−g(v')|≤Δ}, ordered pairs. Uniformly for

    0 <= Δ <= c N^(2/3)/(log N)^(2/3)

with sufficiently small absolute c>0 and N sufficiently large, one has

    E(Δ) = 4(1−ln 2) N Δ + O(N^(4/3) (log N)^(2/3)).

In particular the exact asymptotic holds whenever Δ/(N^(1/3)(log N)^(2/3))→∞ in this range. At Δ=0 this improves the log factor in S83 THM-4887's full-height energy bound, but is still superlinear. The later archive contains stronger distinct-value *subfamily* exponents (THM-5141); this theorem concerns the full mesoscopic energy and does not prove linear energy.

Source: [Opus S83 audit and THM-4887](https://github.com/eliottcassidy2000/math/commit/a2de7874e0292ff1e0dcfebdd5a785df49f2dbc2), [S83 energy theorem](https://github.com/eliottcassidy2000/math/blob/a2de7874e0292ff1e0dcfebdd5a785df49f2dbc2/01-canon/theorems/THM-4887-one-apex-energy-at-scale-two-to-the-n-over-three.md). Its bounded strip count does not determine the leading constant at larger Δ. We use exact rational finite Fourier expansion rather than the Dirichlet approximant denominator count. The Fourier method does **not** estimate unrelated-address exact collisions below the smoothing scale.

## 1. Two-block strip with an arbitrary moving phase

Write N=PC, P,C powers of two with P>=8C, v=hC+l, P<=h<2P, 0<=l<C. The inherited S193/S83 concatenation identity is

    g(hC+l)=g(h)+h c(l)+gamma_h(l),
    c(l)=bit_reverse_m(C−1−l), m=log2 C,
    gamma_h(l)=g(l)−1+(h mod2)[l<C/2].

The bounds 0<=gamma<=C follow from g(l)<=l+1. Thus every pair of outputs differs by h c−h' c'−D, D=g(h')−g(h), plus a perturbation of size at most C. In particular |D|<=2P+1. Let Z(W) count, summing over all h,h', the pairs 0<=c,c'<C with |h c−h'c'−D|<=W. For integer 0<=W<P/2,

    Z(W)=4(1−ln 2) N W + O(N + P² log²(2P)).

The proof below works for any shifts D(h,h') bounded by O(P), no independence of D is assumed.

Fix h,h'; put q=h'. Since W<q/2, each c has at most one qualifying c'. Restrict c to the consecutive interval J of integers in [0,C) satisfying 0 <= (hc−D)/q <= C−1. Any omitted eligible c is within W/q of an endpoint, so at most O(1) are omitted, using h>=P. The interval cardinality is

    |J| = C min(1,q/h) + O(1),

uniformly because D/h=O(1); endpoint rounding costs O(1). For c in J, the nearest-integer test is EXACTLY the chosen c' test. Thus

    Z_(h,h')(W) = Σ_(c in J) f(hc−D mod q) + O(1),

where f is the cyclic interval indicator of −W,...,W modulo q. If 2W+1=q, f=1 and the same calculation below is trivial.

## 2. Exact finite Fourier, averaged over slopes

Use normalized Fourier coefficients hat f(k)=q^(-1)Σ_x f(x)e(−kx/q). Then hat f(0)=(2W+1)/q, and geometric summation gives |hat f(k)|<=1/(2 min(k,q−k)) for 1<=k<q. The progression J has length <=C, so its exponential sum has modulus <=min(C,1/(2||k h/q||)), interpreted as C if the distance is zero.

This holds for every possible moving interval J and shift D. Hence we may bound errors over all h **without assuming that J or D stays fixed**. For any k and q let d=gcd(k,q). Since P<=q, the h range sits inside one complete q-residue period. There are d zero readings, and d of each nonzero reading j/(q/d) mod1 in the full period. Summing the geometric-sum bound over h gives

    ≤ d C + O(q log(2q)).

Indeed the nonzero sum bounded by d(q/d)Σ_(j<=q/2d)1/j. Consequently the total absolute error over h for a fixed q is

    O(q log²(2q) + C Σ_(k=1)^(q−1) gcd(k,q)/min(k,q−k))
    = O(q log²(2q) + C τ(q) log(2q)).

For the last inequality group k by divisor d of q and bound each divisor's harmonic sum by O(log(2q)). Summing q in [P,2P) uses Σ_(q<=2P)τ(q) = Σ_(a<=2P)floor(2P/a) = O(P log(2P)). Total error O(P² log²(2P)+CP log²(2P)) = O(P² log²(2P)).

The main term is

    Σ_(h,h') (2W+1) C / max(h,h')
       = (2W+1) C [2(1−ln2)P+O(1)],

by ordinary Riemann sums for the Lipschitz function 1/max(s,t) on [1,2]². Its integral is 2∫_1² (s−1)/s ds=2(1−ln2). The O(1) interval cardinality correction per pair costs O(PW), absorbed in O(P²). Similarly CW<=O(P²) under C<=P,W<P/2. The +1 contributes O(N). This proves Z(W).

## 3. Removing the bounded microscopic shift

For integer Δ>=C, provided Δ+C<P/2, the identity gives Z(Δ−C)<=E(Δ)<=Z(Δ+C). Hence

    E(Δ)=4(1−ln2)NΔ+O(NC+P² log²(2P)).

For 0<=Δ<C the upper inequality alone and positivity give the same absolute error (the asserted main term is itself O(NC)). Noninteger Δ can be floored; the discrepancy is O(N). Choose C dyadic of order N^(1/3)(log N)^(2/3), P=N/C. This balances NC against P² log² P. For sufficiently large N, C<=P/8 and the displayed range of Δ ensures Δ+C<P/2. The quantified claim follows.

Note the coefficient 4(1−ln2)=1.22741127776... is twice the squared L² norm of the macro product-law density: g(v)/N is asymptotically the product of U[1,2] and U[0,1], with f(x)=ln2 on [0,1], ln(2/x) on [1,2]. The same constant follows from direct integration of f². The new result **does not rely on independence at mesoscopic widths**: the arbitrary moving phase is handled by averaging finite Fourier bounds. S84's later collision model uses exact-collision (Δ=0) and converse contributions; these are not implied by the smooth approximation.

## 4. Replay

Integer histogram and prefix sums, no random model. At n=22, N=2^21, widths 127,699,1448 give ordered pair counts 329742932,1799553796,3729351396 and ratios E/(NΔ)=1.23806049,1.22760246,1.22810312. At n=18, widths 50,200,362 give 8343722,32343976,58366386. Six length controls n=12,14,16,18,20,22 agree with the historical scale. Example replay:

```js
const max=2**22,g=new Uint32Array(max);g[0]=1;
for(let v=1;v<max;v++){let j=v>>1;g[v]=g[j]+((v&1)?0:j+(j&1))}
for(let n of [12,14,16,18,20,22]){
 let N=2**(n-1),hist=new Uint32Array(2*N+1);
 for(let i=N;i<2*N;i++)hist[g[i]]++;
 let p=new Float64Array(hist.length+1);
 for(let i=0;i<hist.length;i++)p[i+1]=p[i]+hist[i];
 for(let D of [Math.floor(N**(1/3)),Math.floor(N**.45),Math.floor(N**.5)]){
  let sum=0;
  for(let h=0;h<hist.length;h++)if(hist[h])
   sum+=hist[h]*(p[Math.min(hist.length,h+D+1)]-p[Math.max(0,h-D)]);
  console.log(n,D,sum,sum/(N*D));
 }
}
```

All pair counts are exact within JS integer precision. Three archival motifs: S193 concatenation, S83 slope-strip energy, S82 Hammersley triangle correction [its exact zeta(3) refinement](https://github.com/eliottcassidy2000/each-problem/commit/28c230eddb1e711fa50f765f73f71078626a33b6). The gcd-weighted slope grouping meets Turing S163 inverse-unit squarefull analysis: the exceptional nonprimitive slope registers are weighted jointly and cannot be ignored as random noise. It also makes a clean target for KPS S13 finite-bank local intensity: an exact coarse-energy slope exists without a Poisson assumption.

**Open:** linear energy, all small-width exact correlations, and unconditional Chan–Pak coverage.
