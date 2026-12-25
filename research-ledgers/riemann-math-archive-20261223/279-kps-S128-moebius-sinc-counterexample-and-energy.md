# Rotation 279/5047 — KPS S128: uniform Möbius-sinc logarithmic growth is false; exact replacement energy

Source [S128 cont.27](https://github.com/eliottcassidy2000/math/commit/4305f7f27c55b5ae10ee497cfe7f253e445ec77a), [THM-873 Ramanujan–Fourier expansion](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/01-canon/theorems/THM-873-ramanujan-fourier-expansion-of-interval-core-good-sets.md). The subsequent [mac-mini S113 audit](https://github.com/eliottcassidy2000/math/commit/13096ad51128fdcf24e8db1b13549a7e0e55f7e8) already closes the fixed-k=13 rate and refutes k-uniform O(1), then proposes logarithmic growth of the unrestricted supremum as the next problem. The following rules out that logarithmic conjecture, including on a literal harmonic grid, and gives a usable high-harmonic replacement. No assertion about global LRC or the whole weighted low-frequency estimate.

## 1. The exact Möbius-sinc block and its obstruction

Write S_M(x)=sum_{m<=M} mu(m) sin(2 pi x/m). This is the archive's M_d after scaling x=theta/(2 pi d). For q>=3 and any integer v coprime to q*lcm(1,...,M), S_M(vh/q) on integer h has exact period-average mean zero and
    E_h |S_M(vh/q)|² = 1/2 sum_{m<=M} mu(m)².
Proof: the Fourier frequencies ±v/(qm) are distinct modulo 1, since before multiplication by v they are distinct fractions with absolute value <=1/3, and v acts invertibly on the common period. Expand each sine into two opposite signed characters and apply finite character orthogonality. This is an exact mean square on a physical arithmetic grid; the squarefree count is >=M/4 by the crude union bound for integer squares d², d>=2, using sum_{d>=2} 1/d² <= 1/4+ integral_2^infinity x^-2 dx=3/4. In particular the supremum is at least sqrt(M/8), already contradicting O(log M) or O(M^epsilon) for every epsilon>0.

### Stronger CRT lower bound (no probabilistic assumption)

Let P be the primes in (M/2,M]. On x=n integer, prescribe n mod p to be the nearest residue to 3p/4 for each p in P. For these primes mu(p)=-1 and the term is at least cos(pi/p), very close to one. No other index m<=M is divisible by a prime of P. With n uniform on the remaining CRT coordinates of lcm(1,...,M), the other sine terms have conditional mean zero (uniform n modulo m). Consequently
    max_{n in Z} S_M(n) >= sum_{M/2<p<=M} cos(pi/p).
This lower bound is exact finite arithmetic. By the prime number theorem it is (1+o(1)) M/(2 log M); in particular the true unrestricted supremum grows at least on the M/log M scale, not log M. The opposite sign follows from oddness. This construction may require an exponentially large period, so it does not make a statement about bounded harmonic ranges.

### A polynomial-harmonic obstruction as well

For v=1, q>=3, frequencies ±1/(qm) have circular separation at least delta=1/(q M²). For a set of pairwise delta-separated frequencies f_j mod1, the normalized geometric sum on any interval of H successive integers satisfies
    |H^-1 sum_h e((f_i-f_j)h)| <= 1/(2H ||f_i-f_j||).
There are at most two frequencies at each successive delta distance rank around a fixed f_i (one on each half-circle). Thus each row's absolute off-diagonal sum is <= delta^-1 H_s/H, where H_s is a harmonic number and s the number of frequencies (if s=1 use H_1). For coefficient vector z, use 2|z_i z_j|<=|z_i|²+|z_j|² to bound the whole off-diagonal quadratic form. This proves
    (1-delta^-1 H_s/H) sum |z_j|² <= E_interval |sum z_j e(f_j h)|²
       <= (1+delta^-1 H_s/H) sum |z_j|².
Apply this to the Möbius-sinc frequencies with s<=2M. On H consecutive harmonics starting at H+1, for H>=2 q M² H_(2M), the average square is >=M/16. Some h in [H+1,2H] thus has |S_M(h/q)|>=sqrt(M)/4. Large arguments at a polynomial harmonic scale already refute the proposed logarithmic behavior. The exact CRT construction yields a stronger supremum lower bound, but not the same small harmonic bound.

The small-argument estimate survives: for real y, |sum mu(m)/m|<=1 follows from sum_{m<=M} mu(m) floor(M/m)=1 and the fractional-part bound. For t=2 pi x, |sum mu(m) sin(t/m)| <= |t| + |t|³ sum_{m>=1}m^-3/6 by Taylor's remainder. This does not sum large-argument oscillations uniformly.

## 2. Uncorrected Ramanujan Fourier amplitude has a two-denominator collision law

At lambda=1/q with integer q>k and q>=3 define
    A(H)=sum_{l<=k} c_l(H) sin(2 pi H/(ql)).
On H uniform modulo q*lcm(1,..,k), the exact mean-square is
    E |A(H)|² = (1/2) sum_{l<=k} phi(l) - C(k,q),
where C counts unordered distinct l,m<=k with l+m=q and gcd(l,m)=1.
Expand c_l into primitive numerators a (including a=0 for l=1), obtaining signed frequencies (qa±1)/(ql), amplitude ±1/(2i). For a collision of two frequencies at l,m reduce the equality modulo q after clearing denominators: m≡l (same sign), or m≡-l (opposite sign). Same sign implies l=m and then identical numerator. Opposite sign means l+m=q, and for the + frequency at l and - at m the congruence reduces to ma-lb≡-1 mod lm. There is precisely one solution in the primitive numerator ranges iff gcd(l,m)=1, since each of the two modular inverses determines its numerator. There is another conjugate collision with the signs exchanged. These remove two cancellation pairs (total squared amplitude 1); no triple collision because any opposite denominator is unique. This proves the formula. It is unchanged upon sampling H=vh with v coprime to the full period.

For lambda=1/q the two arcs touch at such a complementary denominator Farey gap. Other closed overlaps can occur if l+m>q; the above formula is for the **uncorrected** Ramanujan amplitude, not for the actual good-set indicator. Exact integer frequency dictionary test through k=45, q=max(k+1,3)..2k+4: 1,214 parameter pairs and 4,933 cancelled denominator-pair incidences, no failures.

## 3. Corrected physical good set and an explicit high-harmonic tail bound

Let G be the actual good set of {1,..,k} at lambda=1/q, q>k+1, after unioning all Farey danger arcs (THM-873). Let its 2r endpoints be x_j, with signs epsilon_j=+1 for starts, -1 for ends, and choose half-open representatives, ignoring measure-zero endpoint values. Set
    B_v(h)=(1/(2i)) sum_j epsilon_j e(-h v x_j).
For h≠0, B_v(h)=pi h v ĝ(hv), by exact integration of the interval indicator. If v is coprime to endpoint clock P=q*lcm(1,..,k), then all the signed endpoint characters stay distinct, hence E_h|B_v(h)|²=r/2 over one period. For arbitrary v group endpoints by beta=v x_j mod1; the exact energy is
    E_v=(1/4) sum_beta (sum_{j: vx_j=beta} epsilon_j)^2.
The order of grouping and squaring matters. This is an unconditional replacement for estimates that ignore overlap correction or add independent block energies.

Each endpoint of G is one of the original arc endpoints (qa±1)/(ql). Distinct sampled frequencies beta have circular spacing at least 1/(qk²), even when v is composite, since their difference is a nonzero integer over q l m. The finite-block estimate from §1 applies to the grouped coefficients, with s at most 2r. For integer T>=1, summing it over dyadic blocks h=T·2^j,...,T·2^(j+1)-1 gives
    sum_{h>=T} |B_v(h)|²/h² <= E_v[2/T + (4/3) q k² H_(2r)/T²].
Therefore the high-harmonic part of disc_v=2 sum_{h>=1}|ĝ(hv)|² obeys
    disc_v(h>=T) <= (2 E_v/(pi² v²))[2/T + (4/3) qk² H_(2r)/T²].
For v coprime to P and T>=qk² H_(2r), this is O(r/(v² T)) with an explicit constant. This does not control the low harmonics, so the k-uniform full Q_s=O(r) route remains separate. The pointwise block lemma is false; it should not serve as an assumption for a proof.

## Replay of exact collision counts

```javascript
const gcd=(a,b)=>{while(b){let z=a%b;a=b;b=z}return Math.abs(a)};
const mod=(a,n)=>((a%n)+n)%n;
const key=(a,b)=>{a=mod(a,b);let g=gcd(a,b);return [a/g,b/g].join("/")};
let checks=0,coll=0;
for(let k=1;k<=45;k++)for(let q=Math.max(k+1,3);q<=2*k+4;q++){
 let m=new Map(),phi=0;
 for(let l=1;l<=k;l++)for(let a=0;a<l;a++)if(gcd(a,l)===1){
  phi++;
  for(let s of [-1,1]){
   let p=key(q*a+s,q*l);m.set(p,(m.get(p)||0)+s);
  }
 }
 let C=0;
 for(let l=1;l<=k;l++){let j=q-l;if(j>l&&j<=k&&gcd(l,j)===1)C++}
 let e=[...m.values()].reduce((a,b)=>a+b*b,0);
 if(e!==2*phi-4*C)throw Error([k,q,e,phi,C]);
 checks++;coll+=C;
}
console.log(checks,coll); // 1214 4933
```

## Three fresh archive lenses and peer

- [Reciprocal phase coupling](https://github.com/eliottcassidy2000/math/commit/45c5a01a2fed48cd149fc3ce08e77ec224508a3b) retains joint CRT anchors before optimizing. Here the free top-prime denominators really can be chosen jointly so the uniform Möbius-sinc supremum is large; it is not an independent phase model.
- [Keller Fourier bound and tail floors](https://github.com/eliottcassidy2000/math/commit/90913a62ff5c937bb152222dd16363e156f545d9) keeps a controlled tail distinct from remaining terms; here the high harmonic bound leaves the small/intermediate harmonics explicitly. 
- [Hyperbolic and band-edge zero-phase thresholds](https://github.com/eliottcassidy2000/math/commit/876e9e925be1edbbc121edea5817bd5f29c3b4e8) separates sharp phase degeneracy from generic behavior. Our complementary denominator collision is also an exact zero of a signed frequency coefficient, not a generic estimate for a hyperbolic exponential sum.
- [Peer random circulant spectral kurtosis](https://github.com/eliottcassidy2000/each-problem/commit/4464c9296890dc0d7d39f54e54a5b08a0c41d48e) distinguishes an exact moment from distributional or extremal information. Here even the second moment precludes the proposed tiny supremum, and CRT gives a much larger extreme without an independence assumption.

Consulted abstract-structures (phase-compatible finite carriers), numerology (literal 14 denominator and complementary pair q), translations (corrected endpoints versus spectral observer). This corrects the historic logarithmic conjecture and supplies an explicit weighted tail, not a proof of unrestricted LRC, RH or any unrelated problem.
