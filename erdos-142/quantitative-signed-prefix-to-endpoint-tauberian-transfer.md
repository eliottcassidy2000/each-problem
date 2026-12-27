# Erdős #142: a uniform local modulus and quantitative signed-mean transfer

Fix the [dossier's](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) d,B and p=2 or 3. Write r(N)=r₃(N), g(N)=log(N/r(N)), f(N)=g(N)+d log log N−B, E_p(N)=f(N^(p²))−f(N^p)^2/f(N), and M_p(N)=N^(−1)Σ_(n₀≤n≤N) E_p(n) with f positive for n≥n₀. All statements below concern actual interval maxima. They do not prove either signed mean vanishes.

The [earlier localization](./signed-prefix-localization-without-log-loss.md) estimates the average discrepancy between endpoint and prefix over dyadic shells. The result here has a different input and conclusion: if signed prefix means are small throughout a half-window, then the endpoint is small **at every scale** where that input is available. It also suffices to supply the input on any multiplicatively fine mesh.

## A progression-specific near-linear modulus

For integers 1≤H≤N/2 set L=floor(N/(2H)). A no-carry digit product of optimal alphabets of lengths H and L, with radix 2H, is AP-free and fits within length N: in an AP the least digit discrepancy has absolute value <2H and so is zero, followed by the high digit. Hence

    r(H)/r(N) ≤ 1/r(L).

Interval subadditivity also gives 0≤r(N)−r(N−H)≤r(H). Since r(N−H)≥r(N)/2, taking logs yields

    |g(N)−g(N−H)| ≤ 2H/N + 2/r(floor(N/(2H))).

The modulus can retain this literal r(L). For example, the [Behrend–Elkin growth bound](https://arxiv.org/abs/0801.4310), in its weak form r(L)≥cL exp(−C√log L), gives for h=H/N small

    |g(N)−g(N−H)| ≤ C h exp(C√log(2/h)).

For E_p, the same estimate applies to the three powered endpoint differences: ((N^q−(N−H)^q)/N^q)≤qh for q=1,p,p². The log-log correction is smoother. The quotients f(n^q)/f(n) are uniformly bounded for large n and fixed q: use a q-digit product of optimal alphabets for L=floor(n/2) at radix 2L≤n, and r(L)≥r(n)/3 by subadditivity. This gives g(n^q)≤qg(n)+q log 3; the fixed additive correction and log-log term do not change the ratio bound, as g(n)→∞ and d≥0. The map (x,y,z)↦z−y²/x has bounded gradient on the positive bounded-ratio cone, which is convex. Consequently

    |E_p(N)−E_p(N−H)| ≤ C h exp(C√log(2/h))

uniformly for 1≤H≤h₀N and sufficiently large N, with constants depending on the fixed p,d,B. The one-point increment can be smaller than this bound, but this estimate is uniform over all intervals and needs no regular-octave assumption.

## Quantitative Tauberian consequence

Let η_N=max_(floor(N/2)≤m≤N)|M_p(m)|. The last H terms of the prefix have signed mean exactly (N M_p(N)−(N−H)M_p(N−H))/H. Thus

    |E_p(N)| ≤ 2η_N N/H + C(H/N) exp(C√log(2N/H)).

For sufficiently small η_N>0 choose H comparable to N√η_N. If η_N≤N^(−2), isolate the last term (H=1), when the modulus error is actually zero and 2Nη_N≤2√η_N. If η_N=0, that last term is zero. In all cases with η_N small,

    |E_p(N)| ≤ C √η_N exp(C√log(2/η_N)),

with zero at η_N=0. In particular there is no exceptional-shell loss in this implication. The converse qualitative implication is Cesàro summation, so the signed prefix condition can equivalently be tested pointwise for the actual maxima. This is not a new equivalence for arbitrary scalar control sequences.

## A sparse mesh is enough, but gaps must shrink relatively

The same local modulus gives a global O(1+log(N/m)) difference bound for E_p(N) versus E_p(m) when m≥n₀, by taking fixed relative steps down from N. Integer rounding is harmless once all steps are at large sizes; a bounded initial interval alters only the constant. Averaging log(N/m) over integer m≤N is O(1). The finitely many omitted prefix terms after subtracting E_p(N) cost O(|E_p(N)|/N)=o(1), so |M_p(N)−E_p(N)| is uniformly bounded. Comparing means at N and N−H now cancels the large common term: the average on the last H terms differs from M_p(N−H) by O(1), and therefore

    |M_p(N)−M_p(N−H)| ≤ C H/N    for 1≤H≤h₀N.

Consequently if both means are proved to vanish on a mesh N_i with N_(i+1)/N_i→1, the endpoint and signed prefix criteria follow everywhere for the same d,B. This reduces the sampling requirement but offers no bound on either mean along a mesh. In particular it does not replace an actual estimate by a fit, a logarithmic-density statement, or a single fixed-ratio rail.

## Archive lenses

- [Centered-Beatty active packet strip](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L24831-L24843) separates repeated finite carries from a uniform infinite threshold. Here the no-carry inequality is uniform at every physical H, not just at chosen sample scales.
- [Congruence-marked metagraph moments](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L36462-L36474) keep the sampler before transferring a mean. The exact identity for the last H terms converts prefix data into physical near-endpoint data.
- [Residue, phase, and incidence](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60198-L60210) warns that persistence of a scalar is distinct from a quantitative map back to the physical record. The actual digit product provides that map here.
