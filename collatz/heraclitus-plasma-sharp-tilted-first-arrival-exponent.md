# Sharp tilted height exponent for strict first-arrival supply, with prescribed-prefix ceiling

24 Dec 2026. [Plasma first_arrivals_uniform.tex L1–420](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/first_arrivals_uniform.tex#L1-L420) read. T4 uses T^(H-b)x>2^(b/16)y. We derive the sharp admissible tilt for unrestricted and small-modulus supply by varying the guard slope, and a sharp geometric obstruction for any proof uniform over the prescribed-prefix class. We do not assert the full large fixed-prime modulus comparison for the new guard before inspecting that proof.

Set θ=log_2 3, γ=1−θ/2. Maintain the T4 central hypotheses, N=H−θn, 2^j q<=2^((1−ε)N), |H−2n|,|2i−j|<=A√n, and ζ in the same range. For an exponent α>0 replace the strict inequality in T4 by T^(H-b)x>2^(α b)y.

**Unrestricted:** for j=0,q=1, every fixed α<γ is admissible with c>0 and effective-in-principle threshold depending also on α. No α>=γ can hold uniformly in the stated central window and offset interval.

**Prescribed prefix / small modulus:** set
```
α_ε = 1 − θ/[2−(1−ε)γ].
```
For every fixed α<α_ε, the same strict supply conclusion holds with an adjusted positive small-modulus constant δ_(α,ε), i.e. when Q=3^i q<=2^(δ_(α,ε) N_L). Even for q=1, no α>=α_ε can hold uniformly over all permitted j and parity words in the full T4 size window. This upper obstruction is independent of whether one can establish the large-modulus count for the new guard.

## 1. Flexible guard and the normalized count

Pick fixed slope ρ with 1/2<ρ<(1−α)/θ; write μ=1−ρθ>α. This is possible for α<γ and hence also for α<α_ε. Set guard G_l(ρ,D) to k_b<=ρb+D for every suffix b. Choose fixed large D so Hoeffding and a union bound
```
P(G_l^c) <= exp(−4(ρ−1/2)D)/(exp(2(ρ−1/2)^2)−1) <1/2
```
uniformly. Offset cap M=3^D ∑_(b>=1)2^(−μ b)<∞ follows directly from source. All the guarded-count proof from inverse_words carries to this slope: choose a fixed prefix fraction m0=(1−ρθ)/4>0, suffix fraction p0=1−m0, and restoration suffix p0'=(p0+ρθ)/2. Both suffix fractions exceed ρθ. At any fixed extra digit count b=1, the T1 high-digit window eventually includes the typical prefix count, at every prescribed fixed exponent. The source suffix counting bound M+3^(k+1)2^(-p) and restoration bound with p' remain O(1) since p0,p0'>ρθ; the discarded guard violation is exponentially small because ρ>1/2 and p0−p0'>0. For a typical h prefix, count h>=m/3 gives first norm error O_B(l^-B) per count, with fair gap weighting <=1 as before. Summing the counts and then all k yields superpolynomial defect norms. The convolution argument of [guarded backward expansion](https://github.com/eliottcassidy2000/each-problem/commit/881afd602238bee3ebd6311e9101d9a9fe49a017) therefore gives a bounded β_ρ(y)>=0 and the uniform central local count β_ρ(y)p_l(k)+o(l^-1/2). As in the source, averaged guard mass >1/2 and uniform summable errors yield one unit residue class r_β modulo 3^mβ with β_ρ>=1/4. The proof and constants remain effective in principle given T1's effective finite bounds; we have not computed the period or threshold numerically.

For small Q, repeat the exact source reduction: sample from the offset interval of length (M+1)2^N'+O(1). Choose t=floor(c_ρ l), where 0<c_ρ<min(γ/4,(ρ−1/2)/(4ρ)). Central count k-1<= (1/2+(ρ−1/2)/4)l for large l, so any suffix longer than l−t automatically satisfies the guard, since ρ(l−t)>that count. Hence Z_t determines the full endpoint/count/guard test. Also log D'≈γl>=t; take δ_(α,ε) sufficiently small that δ_(α,ε) N_L≤epsilon_*(4)t, e.g. ≤epsilon_*(4)c_ρ/4 once l=L−O(√n) using N_L<=L. The T1 residue comparison gives the same normalized guarded count even in the prescribed class, with O(l^-4+Q2^-N') error. This justifies the new small-modulus sufficient range independently of the uninspected large-modulus proof.

## 2. All height inequalities

Choose predecessor gap g=log_2(1/ζ)+O_(ρ,D,α)(1) in the unit class exactly as Plasma. Enlarge the constant so y'>M+1, 2^(-g)(1+3M)<ζ/4, and
```
(15/16)·2^((1−α)g)>3^(D+1).
```
The source's available-length, count and starting-interval argument is unchanged: g=O(√n), central l and k-1, linear modulus slack, x strictly between (y−ζ)2^N and y2^N. The supply count is Ω(ζ2^N/(2^j q√n)).

For 1<=b<g the earlier site is 2^b y>2^(αb)y because α<1. For g<=b<=L=H−j the guard and one terminal odd step give exactly
```
T^(H-b)x/(2^(αb)y)
 >= (15/16)·2^((1−α)g)/3^(D+1) · 2^((μ−α)(b−g)) >1.
```
For j=0 this is the entire path. For L<b<=H, u_b<=U_H(x)<ζ and k_b<=k+min(b−L,i). As proved in the source, b/(k+min(b−L,i)) has minimum (L+i)/n. The actual budget gives the sharper limit
```
(L+i)/n >= 2−(1−ε)γ−O(n^(-1/2)),
```
since j<=(1−ε)N=2(1−ε)γn+O(√n) and i=j/2+O(√n). Hence if α<α_ε the exponent 1−α−θ n/(L+i) is bounded below by a positive constant, and T^(H-b)x/(2^(αb)y)>=(3/4)2^((1−α−θ n/(L+i))b)>1 for large n. This proves strict supply with the claimed tilt.

## 3. Sharp obstructions, not just the bounds of this proof

For j=0 and H=2n, start upper bound x<y2^(H−θn)=y2^(γH) contradicts the strict inequality at b=H whenever α>=γ. Thus γ is the largest possible uniform tilt supremum, not an arbitrary numerical cutoff.

For prescribed prefix take q=1, H=2n−floor(A√n/2) with any fixed A>0, and j the largest even integer with j<=(1−ε)N. Set i=j/2 and prescribe the parity word 0^i1^i (i even departures followed by i odd departures), a valid residue class by parity bijection. It satisfies every T4 balance and size constraint. At b=L+i=H−j+i the suffix includes all n odd departures, because the last i prefix letters are all ones. Any putative path has
```
T^(H-b)x = 2^(b−θ n)(y−u_b) < y 2^(b−θ n)
```
since n>0 gives positive offset. But
```
b/n = 2−(1−ε)γ−(1+ε)A/(4√n)+O(1/n)
       < 2−(1−ε)γ
```
for sufficiently large n. Therefore 1−θ n/b<α_ε, so the strict inequality cannot hold for α>=α_ε, even if a path with those endpoint/count data exists. The adversarial prefix uses exactly the allowed balanced total but orders all odd departures against the earlier-height constraint. This rules out strengthening the entire uniform statement to a larger tilt; it is not a counterexample to Collatz.

For ε→0 the prescribed-prefix ceiling tends to γ/(2−γ)≈0.1158, substantially above the archive's 1/16. For unrestricted starts γ≈0.2075. The distinction is dictated by the physical named prefix, not by the modular residue condition.

## Connections

[S20bc completion-weighted path count](https://github.com/eliottcassidy2000/each-problem/commit/c5a3ffe151aa3e278e373c0ff8acd72ee7442e63) keeps named order rather than scalar counts; the adversarial all-even/all-odd prefix shows why that matters here. [The improved radix-five digit iteration](https://github.com/eliottcassidy2000/each-problem/commit/c954c678beb7297c14bcd5adfdd20e2aa8d92086) supplies the arbitrary-precision extra digit step. [Erdős 142 return receipts](https://github.com/eliottcassidy2000/each-problem/commit/1b9bdc1c163ff246f3908654b1636bac0fe36450) illustrate that valid duration/count data can hide physical ordering; Lagrange's [first-entrance reciprocal budget](https://github.com/eliottcassidy2000/math/commit/3f572902f297be29fd259f3bbd94e48bfdaee0ea) keeps the named entrance boundary. No inference from backward supply to all positive forward orbits.
