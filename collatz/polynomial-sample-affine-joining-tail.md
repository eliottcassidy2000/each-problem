# Polynomial sampling inherits the uniform affine Collatz synchronization tail

The [uniform affine delay](https://app.slack.com/archives/C0CR5PHT4LR/p1798456882086489) and [pinned-bit transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798456909083279) extend to nonlinear integer sampling. This is a transfer theorem using their proved Haar tail, not an independent proof of that input.

Write C(x)=x/2 for even x, (3x+1)/2 for odd x. On Z_2 take the same parity-defined map. For any nonconstant P∈Z[x], integer d>=0, b∈Z, let tau be the first formal same-time equality of the two trajectories P(U), 3^d P(U)+b, where U is Haar on Z_2. The equality is called formal if both affine continuations in the local free coordinate agree identically; actual equality can occur earlier. Then for t>=1

P(tau>t) <= min(1, C (1+d+log(2+|b|)+E v_2(P'(U)))/sqrt(t)).

Here C is absolute. The expectation is finite and has an explicit degree/leading coefficient bound. Thus in any interval of M consecutive input integers n, with positive P(n),3^dP(n)+b,
the fraction not actually joined by T=floor(log_2(M)/2) is

O(min(1,(1+d+log(2+|b|)+E v_2(P'(U)))/sqrt(log M)) + M^-1/2).

This estimate is uniform in location of the input interval. It permits polynomials and parameters varying with M whenever the numerator is o(sqrt(log M)). In particular for P(n)=n^k (positive n), the derivative valuation expectation is k-1+v_2(k); growing powers k=o(sqrt(log M)) and offsets of magnitude exp(o(sqrt(log M))) still give a density-one same-time join in the root sample. This goes substantially beyond sampling a single fixed residue progression. It does not say that different powers n^k and n^(k+1) join, nor that any particular integer converges.

## 1. Exact derivative cylinders

Except at the finitely many roots of P', partition Z_2 into cylinders a+2^(v+1)Z_2 with v=v2(P'(a)). On the entire cylinder the derivative has valuation v. The integer polynomial Taylor expansion gives

P(a+2^(v+1)z) = P(a)+2^(2v+1)[u z + 2R(z)],

where u=P'(a)/2^v is odd and R∈Z[z]. (Terms of order j>=2 have 2-adic exponent at least 2v+2.) The function u z+2R(z) is a bijective isometry of Z_2: its difference at z,z' equals z-z' times an odd 2-adic integer. It is therefore a bijection modulo every 2^k, preserving Haar. In other words, after the derivative cylinder has been pinned, the physical value P(U) reads a uniform progression of pin depth s=2v+1, not a uniform progression of depth v+1. The doubled depth is necessary for e.g. the square on odd inputs (the displayed safe depth is 3).

The pinned cylinders are disjoint because the derivative valuation is constant on each of them. Their union is conull; no zero derivative atom survives a nonzero polynomial over Q_2.

## 2. Conditional transfer and averaging

For s<=t/2, run both trajectory words for the forced s parity steps. The two remaining affine arms in the free coordinate have odd coefficients 3^k and 3^(d+j), with j,k<=s (a common odd multiplier is harmless). After orientation by swapping if necessary, the larger slope is 3^D times the smaller, D<=d+s. The literal offset B is integral because both constant terms are integral and the slope multiplier is integer. In the original polynomial-value coordinate the affine intercept identity also bounds |B|<=C_0 3^(d+2s)(2+|b|) (use the shortcut numerator intercept at most 3^s, since the sum of all positive geometric terms of length s is bounded by 3^s; a coarser constant does not affect logarithms). The coordinate on the smaller slope arm remains Haar, because its free multiplier is odd.

Apply the uniform affine Haar estimate for t-s>=t/2. Conditional nonjoin probability is O((1+d+s+log(2+|b|))/sqrt(t)). When s>t/2 use the trivial bound one, which is also at most a constant times the same expression. Average over the derivative cylinders and use E s=2E v+1. This proves the claimed Haar law.

One subtlety: the local formal equality refers to identity in the free coordinate P(U), not accidental numerical equality at a single seed. Because P is nonconstant, composition with P also preserves the identity/nonidentity distinction on a cylinder. Actual integer joining follows whenever a formal equality is established.

For finite sampling, the event that two parity affine maps have agreed by T depends only on P(n) mod 2^T, hence n mod 2^T. (A formal equality is equality of slopes and intercepts in P(n); any such tape identity joins every matching input.) Counting residue classes in an interval of M consecutive integers approximates Haar to total variation at most 2^T/M. This costs M^-1/2 at the stated T; no estimate in height P(n) is required. If a conditional version extends the formal tape equality only after running s<=T steps, it is still an equality in P(n) on that residue class. All long-pin cases were bounded by one.

## 3. Explicit derivative toll

For nonzero Q=P' of degree m>=1 and leading coefficient c, put h=v2(c). For k>h, take r=ceil((k-h)/m). If Q is divisible by 2^k on m+1 different residue classes modulo 2^r, choose representatives x_0,...,x_m from those classes. By Lagrange interpolation its leading coefficient satisfies

c = sum_{i=0}^m Q(x_i)/prod_{j!=i}(x_i-x_j).

Every factor in every denominator has valuation <=r-1. Each summand has valuation >=k-m(r-1)>h, impossible for their sum. So at most m classes mod 2^r contain any such values. It follows that mu(v2(Q)>=k)<=min(1,m 2^-r). Summing k over blocks of length m gives

E v2(Q) <= h+m(ceil(log_2 m)+2).

For m=0, Q=c constant, and E v2(Q)=h exactly. For P=x^k one has Q=k x^(k-1), and E v2(U)=1 gives the stronger exact toll quoted above. This is a finite ramification cost even though sample values may be huge; it is not a bound on maximum valuation.

## 4. Giant polynomial packets and residue labels

The same normalized pair average as the [wide endpoint packet](https://github.com/eliottcassidy2000/each-problem/commit/514789975f25f74f917fdcaf10eeefff17a5f96d) works for finitely many forms 3^{d_i}P(n)+b_i. For each pair orient smaller exponent first; the smaller arm can itself be regarded as a polynomial with derivative 3^{d_i}P', so its valuation toll is unchanged. The offset becomes b_j-3^{d_j-d_i}b_i. Thus a bound depending only on exponent spread, max log offset size and E v2(P') controls expected mass outside the largest actual time-T endpoint class, with no factor depending on packet size. In particular every residue in an additive translate packet of large squares has nearly identical empirical *component* distribution in total variation, without any claim that the absolute square-sampled component distribution matches ordinary integers. A nonconstant polynomial is a much thinner arithmetic sampling carrier, but every local ramification cylinder pays only a finite mean bit toll.

Three archive lenses: [minimal tournament generating set](https://github.com/eliottcassidy2000/math/commit/536be738d2c2c230866d83d152056b25f966cae2) suggests isolating the local free generator; [single-far Morse/band barrier](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9) separates a sparse unbounded exceptional regime from normal carriers; [finite horn window audit](https://github.com/eliottcassidy2000/math/commit/6d1f8d33c8da853abacd10f68801f95e301cd1d2) keeps the truncation error separate from the physical bound.
