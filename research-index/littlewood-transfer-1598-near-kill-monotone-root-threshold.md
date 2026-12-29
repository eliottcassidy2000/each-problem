# Transfer 1598 — sharp root-failure threshold in the near-kill rank-two chamber

Source: [Opus May 30 S5](https://github.com/eliottcassidy2000/math/commit/72bce8b3c58556d276127e52b2dc792ac461da83), actual chronological index 1334/raw 1335, HYP-1799. This closes the sign question in the entire two-disjoint-survivor polynomial chamber of [Transfer 1582](https://github.com/eliottcassidy2000/each-problem/commit/79d3b3b59afa96ab738a90cca84c19ec21b8ccd6), not the unrestricted real-root classification.

## Exact threshold

Delete a marked vertex v. Suppose the remaining tournament has exactly two odd directed cycles, on disjoint supports. Transfer 1582 proves that these are directed-triangle modules in an ordered join with singleton spectators. Write r,s,c for the numbers of odd cycles through v avoiding respectively zero, one, two of the old triangles. The clique of through-v cycles gives

I(x)=1+(2+r+s+c)x+(1+s+2c)x²+cx³.

If c=0 the polynomial is real-rooted (quadratic discriminant (r+s)²+4r). Assume c≥1. Define

R(s,c)=max_{y≥0} [sy−cy²+y²/(1+y)].

**Theorem.** I is real-rooted if and only if r≤R(s,c). This is an exact, monotone one-dimensional root-failure fence, including the multiplicity boundary. In particular s=0 forces r=0. If s>0 the unique maximizing y>0 solves

2cy = s+1−(1+y)^(−2).

Proof: set a=2+r+s+c, b=1+s+2c, and F(z)=1/z+bz−cz². Then I(−z)=z(F(z)−a), F(1)=a−r, F′(1)=s. F′ starts negative near zero, ends negative at infinity, and F″=2/z³−2c changes sign once at c^(−1/3)≤1. Except for s=0,c=1 (stationary inflection), there is a local minimum ≤1 and local maximum ≥1 (with possible equality). F tends to +∞ at zero and −∞ at infinity. Since a≥F(1)≥the minimum, three positive roots counting multiplicity occur exactly when a≤the maximum. Also positive polynomial coefficients exclude any x≥0 root. Writing z=1+y gives F(z)−F(1)=sy−cy²+y²/(1+y), which is strictly concave for y>0. In the exceptional case s=0,c=1, the expression is −y³/(1+y) and r=0 yields (1+x)³; r>0 fails. If s=0,c>1, r=0 yields (1+x)²(1+cx); otherwise failure. This proves the claim.

For s>0, R strictly increases with s and strictly decreases with c, by comparing the objectives at their positive maximizers. The two endpoints are distinct information: combining one-avoidance cycles into s is sufficient, but replacing r,c by total mass is not.

## Integer certificates, including a closed formula for the entire one-double-avoidance chamber

At y=s/(2c) the quadratic gives s²/(4c), with a strictly positive bonus if s>0. At the maximizer y/(1+y)<1 yields strict upper bound (s+1)²/(4c), valid also for s=0. For c>1, using y/(1+y)≤y instead gives R≤s²/[4(c−1)], strict for s>0.

Thus 4cr≤s² is a sufficient real-root certificate, while 4cr≥(s+1)² is a sufficient failure certificate. When s=0 use the exact boundary above.

There is a sharper envelope: H=(s+1)²/(4c). Completing the square gives

R=max_{y≥0} [H−c(y−(s+1)/(2c))²−1+1/(1+y)].

The derivative identity gives y*≥s/(2c). Evaluating instead at (s+1)/(2c) proves

H−1+1/(1+(s+1)/(2c)) ≤ R ≤ H−1+1/(1+s/(2c)).

These bound R within an interval of width 2c/[(2c+s)(2c+s+1)]. For integer parameters and s>8c²−2c, the upper bonus is <1/(4c). The fractional part of H is an integer multiple of 1/(4c), so the interval cannot cross the integer floor(H). The lower bound exceeds H−1. Consequently

floor R = floor((s+1)²/(4c))−1   whenever s>8c²−2c.

**For c=1 this formula holds for every s≥1**, and floor R=0 at s=0. If s is odd, H is integer and the previous bounds give H−1<R<H. If s is even and ≥2, H has fractional part 1/4 and the upper bonus ≤1/2, so R<floor H; the lower bound remains >H−1. This exactly classifies all order-nine cubic instances in the near-kill kernel without a cubic discriminant or a numerical root solver, since there c=1.

## Verification and scope

Independent reviewer confirmed the calculus, iff, repeated-root cases, strict monotonicity and bounds. Exact arithmetic replay: c=1..48, s=0..96 (4,656 parameter pairs). Dyadic bisection (denominator 2^40) on the monotone derivative, an exact rational lower value and concavity tangent upper value compared the maximum with integer r at zero, one, floor(lower), adjacent integers and the two elementary bounds. All 24,312 distinct-per-parameter checks agreed with the integer discriminant, including 9,312 negative signs and 48 zero signs. No undecidable dyadic comparisons. A separate 157 tests at c=1, s=1..10 and c=2..50 around/above 8c²−2c verify the exact adjacent integer phase boundary. The following replay uses only integer arithmetic:

```js
const D=1n<<40n;
for(let c=1n;c<=48n;c++)for(let s=0n;s<=96n;s++){
 const b=1n+s+2n*c;let lo=0n,hi=(s+2n)*D;
 while(hi-lo>1n){let m=(hi+lo)>>1n,u=D+m;
  if(((s+1n)*D-2n*c*m)*u*u>=D**3n)lo=m;else hi=m;}
 let den=D*D*(D+lo),num=lo*((s*D-c*lo)*(D+lo)+lo*D);
 let dn=((s+1n)*D-2n*c*lo)*(D+lo)**2n-D**3n,dd=D*(D+lo)**2n;
 let U=num*dd*D+dn*(hi-lo)*den,V=den*dd*D;
 let q=num/den;
 for(let r of new Set([0n,1n,q,q+1n,q+2n,s*s/(4n*c),(s+1n)**2n/(4n*c)+1n])){
  let a=2n+r+s+c, delta=b*b*a*a-4n*c*a*a*a-4n*b*b*b-27n*c*c+18n*c*b*a;
  if(r*den<=num&&delta<0n||r*V>U&&delta>=0n||r*den>num&&r*V<=U)throw Error("threshold");
 }
}
```

## Connections and limits

- [Residue/phase/incidence S5](https://github.com/eliottcassidy2000/math/commit/72bce8b3c58556d276127e52b2dc792ac461da83) recognized a two-survivor near-kill but did not quantify its boundary; this gives exactly how much rooted all-intersection mass can be tolerated.
- [Localized first-return renewal](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) separates a returning packet from a disjoint spectator. Here the two old triangles are exactly such a fixed residual bank.
- [Finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) motivates the integer strip rather than mere asymptotics. The quadratic phase formula extracts the exact integer boundary despite the rational remainder.
- Peer [growing-budget core compression](https://github.com/eliottcassidy2000/each-problem/commit/d31385ba467427137f76cc0fcc8b1dd44ee8e31d) bounds attainable Hamilton heights via disjoint triangle constraints; this result pinpoints an exact phase transition when precisely two disjoint old odd cycles remain. The unrestricted Chan–Pak conjecture is not established.

Open: determine which triples (r,s,c) the ordered two-triangle kernel can realize and classify other deletion-residue types. Neither this nor the prior census gives the unrestricted real-rooted class.
