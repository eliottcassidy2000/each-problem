# S156 — exact Fourier-Toeplitz detection height for seven arbitrary outsiders

Named lap 2341. Sources: [S156 Toeplitz scout](https://github.com/eliottcassidy2000/math/commit/7be4914334492633231e29c7c683486fbeb0e797), [multiplicity moments](https://github.com/eliottcassidy2000/math/commit/a629d0f184c4ebd406b6f5a114c054927acc9f6e), [dual cover](https://github.com/eliottcassidy2000/math/commit/fdc71d3f7dcc2d5e1a1ee65f6c2dd640e1572c42). The suggested global bounded-degree Fourier-Toeplitz certificate is **false even outside the apex-majority branch**. The first negative degree for seven arbitrary far outsiders can be calculated exactly. This is a counterexample to a proof architecture, not to LRC.

## 1. Fourier shelf

At delta=1/14 write D_V(t)=sum_{v in V} 1[||v t||<delta]. Let r(V) be the smallest degree d of an analytic trigonometric polynomial Q(z)=sum_{j=0}^d q_j z^j, z=exp(2pi i t), such that

    int (D_V(t)-1)|Q(z)|^2 dt < 0.

It is the first non-PSD Toeplitz matrix of order d+1. If none exists use infinity. The Fourier formula is

    D_V_hat(0)=|V|/7
    D_V_hat(h)=sum_{v|h, v in V} sin(pi (h/v)/7)/(pi(h/v)) for nonzero h.

Let C be any fixed six-element positive integer core with a strictly safe interval. Let W be seven arbitrary distinct positive outsider speeds not in C, m=min W. Then D_W-1 has mean zero, no nonzero Fourier frequencies below m, and first coefficient c=sin(pi/7)/pi>0 at ±m (unique smallest speed m). Thus for d<m the Toeplitz form of D_C+D_W-1 equals that of D_C, which is PSD. No fixed low-degree test can give a negative certificate.

**Theorem.** For every such fixed core C there is a constant d_0(C) so that for every outsider bank W with m>d_0(C),

    r(C union W)=m.

In particular this proves actual strict safety, not merely an asymptotic numerator condition. None of the six subsequent outsider speeds need a common scale, slope, congruence class, bounded difference or independence.

Proof: construct a slow analytic polynomial P of constant coefficient1 with E=int D_C |P|²<c/2. Choose t0 inside an open safe interval of C, with radius rho>0. The normalized Fejer kernel K_N(t-t0) has mean1 and on the bad support is at most 1/(N sin²(pi rho)); take N so this is <=1/2. Thus K_N-1=Re H(z) for an analytic polynomial H of constant coefficient zero (double strictly positive Fourier coefficients, including their phases), with Re H<=-1/2 on the entire bad support. For sufficiently small epsilon>0, uniformly there |1+epsilon H|²<=1-epsilon/2. Therefore P=(1+epsilon H)^j has constant1 and a weighted energy tending to zero as j grows. Fix one such P and take d_0=deg P.

Now at degree m take the reflected edge polynomial

    Q(z)=P(z)-z^m overline(P(z))   (on |z|=1).

It has frequencies in [0,m], constant coefficient1, leading coefficient -1 because m>deg P. The outsider form at degree m is EXACTLY -2c: the only nonzero frequencies of D_W-1 in reach are ±m, so only the two endpoint coefficients contribute. Meanwhile the core energy is <=4E<2c because |Q|<=2|P| pointwise. Hence Q is genuinely negative. All lower degrees were PSD. The hidden frequency plateau is crossed exactly by the two physical endpoints of the reflected polynomial.

## 2. Explicit degree-59 anchor for C={1,...,6}

The following coefficients in ascending degree, divided by 10^6, give a concrete P with constant1:

    1000000, 511451, 249126, -921603, -2146312, -2644171, -2025630, 1817875, 4257949, 6841112, 4954829, 583570, -7301597, -12176789, -10567335, -5084922, 7438448, 15893691, 19935335, 10727713, -3276246, -17464451, -25697789, -19291667, -4348872, 16213971, 25606424, 26459767, 11707662, -8348552, -23491115, -27550329, -16011004, -1136371, 17188894, 23019389, 18546008, 5160907, -8235341, -15725652, -16274068, -6735038, 1864458, 9432015, 9580524, 6781219, 872440, -4355321, -4852304, -4085845, -1000499, 768214, 2352376, 1566806, 619824, -106011, -553423, -391914, -345838, 240665

Exact rational evaluation gives

    0.0207669713 <= int D_C |P|² <= 0.0207671043 < 1/28.

Since c=sin(pi/7)/pi>1/14, the above proof applies without any unknown constant. **For this core and every seven distinct outsider speeds with minimum m>=60, the first negative Toeplitz degree is exactly m.**

In particular put M=360360 times any positive integer, W={M,2M+2,3M+3,4M+4,5M+5,6M+6,7M+7}. These are distinct and above6. The whole 13-speed row is primitive (contains1), covers every divisor d<=14 (M divisible by all), and has **exactly one** multiple14, not the majority branch. Its exact detection degree is M, its strict-safe measure is positive, and it is not one of the named AP/GW/K33/petal cases. Thus the proposed bounded-degree completeness fails even in the live few-apex qdiv>14 class. The six large affine offsets are not necessary for the theorem; they simply ensure no appeal to the previously closed majority branch. For arbitrary desired degree d, choose M>d.

The mean-zero condition is decisive. With six or fewer large outsiders the low band has a negative constant contribution before adding the core, which can be separated by a slow localization. With eight or more outsiders the fast mean is positive, so detecting degree depends on a further nontrivial fast block.

## 3. General uniform-scaling law

For a fixed C with a strict-safe interval and a fixed multiplier bank A having at least seven members, let V_M=C union M A. Suppose r_*:=r(A) is finite. Then

    M r_* <= r(V_M) <= M r_* + O_{C,A}(1).

Indeed the fast form f_A(Mt), f_A=D_A-1, splits the degree-d coefficient space by frequency residue mod M into blocks of degree at most floor(d/M). Below M r_* these blocks are PSD and adding D_C maintains PSD. For the upper bound choose R of degree r_* giving int f_A |R|² negative, normalized int |R|²=1. A fixed slow polynomial P localized by a Fejer kernel on C's safe interval has int |P|²=1 and int D_C |P|² less than half the fast negative gap. Test P(z)R(z^M). The fast term factors exactly once M>deg P, by Fourier support of |P|². The core term tends to int D_C|P|² by Riemann-Lebesgue applied to the finite |R|² expansion. This yields negativity at degree M r_*+deg P. If A itself has strict safety, r_* is finite by Fejer localization, so this sharp-scale theorem requires no uniform bounded-degree claim. For seven multipliers the exact edge theorem in §1 improves the O(1) to zero and also removes the scaling requirement entirely.

## 4. Rational certificate for P

Let p_j be the displayed integers and A_h=sum_{j+h<=59}p_j p_(j+h). Weighted energy equals

    (6 A_0/7 + 2 sum_{h=1}^{59} A_h sum_{v=1..6,v|h}
      sin(pi(h/v)/7)/(pi(h/v))) / 10^12.

Reduce sine indices mod14, use sign and reflection into r=1,2,3. The numbers sin(pi*r/7)/pi lie strictly between K_r/10^12 and (K_r+1)/10^12, with

    K=(138109483615,248864690199,310329192763).

These bounds were verified with rational arithmetic: Machin formula with 30/31 alternating arctangent terms gives 3141592653589793238/10^18<pi<3141592653589793239/10^18; the 16/17-term alternating sine brackets at the corresponding argument endpoints give the three directed sine estimates. The energy check uses only integer arithmetic after those three brackets, reproduced below. Cholesky numerics were only used to find a candidate, not to certify it.

```js
const p=[1000000,511451,249126,-921603,-2146312,-2644171,-2025630,1817875,4257949,6841112,4954829,583570,-7301597,-12176789,-10567335,-5084922,7438448,15893691,19935335,10727713,-3276246,-17464451,-25697789,-19291667,-4348872,16213971,25606424,26459767,11707662,-8348552,-23491115,-27550329,-16011004,-1136371,17188894,23019389,18546008,5160907,-8235341,-15725652,-16274068,-6735038,1864458,9432015,9580524,6781219,872440,-4355321,-4852304,-4085845,-1000499,768214,2352376,1566806,619824,-106011,-553423,-391914,-345838,240665].map(BigInt);
const gcd=(a,b)=>{while(b){let x=a%b;a=b;b=x}return a};
let L=1n;for(let n=1n;n<=59n;n++)L=L/gcd(L,n)*n;
const scale=10n**12n,K=[0n,138109483615n,248864690199n,310329192763n];
let low=p.reduce((s,x)=>s+x*x,0n)*6n*(L/7n)*scale,high=low;
for(let h=1;h<60;h++){
 let A=0n;for(let j=0;j+h<p.length;j++)A+=p[j]*p[j+h];
 for(let v=1;v<=6;v++)if(h%v===0){
  let k=h/v,r=k%14,sign=r<7?1n:-1n;r%=7;r=Math.min(r,7-r);if(!r)continue;
  let f=2n*A*sign*(L/BigInt(k)),l=K[r],u=l+1n;
  if(f<0n)[l,u]=[u,l];low+=f*l;high+=f*u;
 }
}
let den=L*scale*scale;
if(!(high*28n<den))throw Error("energy");
console.log(String(low*10n**10n/den),String((high*10n**10n+den-1n)/den));
```

The outputs are 207669713,207671043 (units 10^-10). The same lower band PSD argument is exact for every allowable outsider bank and is not a numerical eigenvalue test.

## 5. Archive and peer connections

- [Euclid high-alias Fourier tariff as exact Toeplitz spectrum](https://github.com/eliottcassidy2000/math/commit/bfdd6745965c0cb92a3e4c9d3713987677254619): sparse harmonic bank has a concrete finite matrix price; here the first negative frequency block cannot be approached by an unscaled finite cutoff.
- [KPS cyclotomic Fejer magic function](https://github.com/eliottcassidy2000/math/commit/436833f862cd989db05764297a1d7d6a03492fe4): positive geometric-sum kernel has a literal zero and weight structure. Here a localized kernel is converted to a constant-one analytic edge witness.
- [Ramanujan reciprocal-window frequency edge budget](https://github.com/eliottcassidy2000/math/commit/cd438692364143bb3e60559def816ec821972478): limited spectral width has a sharp resolution cost, separately from boundary marks. Here degree equals the outsider height, exactly for arbitrarily high primitive rows.
- Peer [Euclid S110 zero-barrier shelf escape](https://github.com/eliottcassidy2000/each-problem/commit/8aafb9b82471d577364935c98a657f807a3ff507): a formal nonincreasing plateau does not itself find a physical escape; the endpoint reflection Q is the exact move that crosses our Fourier shelf. This is an analytic, not tournament-arc, construction.

Scope: raw fixed-degree Toeplitz completeness in HYP-2974 is false even after the named and majority exits. A scaled or marked observer might succeed. Nonlinear multiplicity barriers are a different dual and are not refuted. General LRC14 remains open.
