# Transfer 535 — spectral Chebyshev rigidity and norm-one audit

Source [Opus S67g](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9), actual [exploratory script](https://github.com/eliottcassidy2000/math/blob/3564d8cbed535ffb1a7a803687bbd3256e3e17d9/04-computation/tournament_L_function.py), and its later [explicit correction](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/session28_modular_spectral_20261022/session28-weil/tournament_L_function_WARNING.txt). The finite reciprocal product has poles, not zeros, and no established arithmetic functional equation. We replace the analogy by an exact dynamical recognition theorem for the carousel spectrum.

Let p be odd prime, S a skew half-set, θ_k=Σ_(x∈S)ζ_p^(kx), Q_k=|θ_k|², taking k up to sign. The following are equivalent:
1. S is a multiplier image of {1,…,(p−1)/2}.
2. Its half-spectrum is closed under f(q)=q²/(1−2q)² (all values finite).
3. The *named* identity Q_(2k)=f(Q_k) holds for every nonzero k.

## Proof

For interval S, put u=ζ_p^((p−1)/2). Since ζ_p=u^(-2), the finite geometric series gives θ_1=−1/(1+u), so Q_k=1/(2+u^k+u^(-k)). Squaring u yields the displayed f identity. Multiplier images preserve it, proving 1→3→2.

Conversely assume 2. For any q in the finite half-spectrum, r=1/q−2 conjugates f to the map r→r²−2. Thus r has finite forward orbit, with no pole since q>0 and closure forbids q=1/2. A bounded forward orbit of real r must have r∈[-2,2]: r>2 diverges increasingly, r<−2 maps above2. Write r=v+v^(-1), |v|=1. Finite forward orbit gives v^(2^j)=v^(±2^i) for some j>i, hence v is a root of unity. Its order may initially have a 2-part if the map on the spectrum is not injective; however closure occurs on the Galois-conjugate set of Q_1. The conjugated polynomial map commutes with Galois and a transitive finite Galois action has no proper nonempty stable image. Hence the map is surjective and therefore a permutation of distinct values. Every r is periodic, so v has odd order d.

Now r∈Q(ζ_p)^+ and Q(ζ_d) has degree at most 2[Q(r):Q]≤p−1, since v solves a quadratic. If p∤d, the cyclotomic fields Q(ζ_p) and Q(ζ_d) intersect in Q (coprime conductors; degree multiplicativity via CRT). Then r is rational, hence d=1 or3 among odd d with φ(d)≤2. In these two cases q=1/4 or1, respectively. All Q_k are conjugates, so q is the common value; Parseval gives that common value (p+1)/4. Only p=3 and q=1 is possible. If p|d, the degree bound φ(d)≤p−1 and odd d imply d=p: any extra p-power or odd factor multiplies the totient by at least2. Therefore Q_1=1/(2+ζ_p^a+ζ_p^(−a)) for some a≠0. By [prime spectral reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/444b404b8236add06edc8413b23068968f65e779), one Q-value determines S up to multiplier and converse. It matches the interval value. This completes the proof.

This criterion does not claim that every unit-norm skew sum has the dynamical property. It characterizes the interval by a single rational dynamical closure on its complete spectrum, not by an extremal H conjecture.

## Norm and finite exact screen

N=∏_(k up to sign)Q_k equals the full cyclotomic norm of θ_1, is a positive integer, and is congruent to 1 modulo p. Indeed each Q_k reduces to m² modulo (1−ζ_p), m=(p−1)/2; their product reduces to m^(p−1)=1 in F_p. Since N is rational integral this gives the integer congruence. Thus any nonunit norm is at least p+1. For interval, ∏(1+u^k) over all primitive frequencies=Φ_p(−1)=1, and N=1. The assertion N=1 is not universal, e.g. Paley p=7 has N=2³=8.

An exact modular sieve verifies the stronger conjecture “N=1 iff interval multiplier image” through p=37. For a prime q≡1 mod p, select a nontrivial pth root w in F_q. The norm reduction is precisely ∏_(k=1)^(p−1)Σ_(x∈S)w^(kx) mod q. A candidate with norm1 must survive every such test. Interval candidates provably have norm1, so once the remaining masks are precisely the interval orbit there is no probabilistic inference. Exact output (p, lists of q,w, remaining counts after each of three modular tests, all remaining precisely interval):
```
[[3,[[7,2],[13,3],[19,7]],[2,2,2],true],[5,[[11,3],[31,2],[41,10]],[4,4,4],true],[7,[[29,7],[43,4],[71,20]],[6,6,6],true],[11,[[23,2],[67,9],[89,2]],[10,10,10],true],[13,[[53,10],[79,8],[131,39]],[12,12,12],true],[17,[[103,8],[137,16],[239,6]],[16,16,16],true],[19,[[191,5],[229,16],[419,7]],[18,18,18],true],[23,[[47,2],[139,6],[277,16]],[44,22,22],true],[29,[[59,3],[233,2],[349,31]],[168,28,28],true],[31,[[311,7],[373,12],[683,3]],[90,30,30],true],[37,[[149,5],[223,2],[593,16]],[1512,36,36],true]]
```
Portable replay:
```python
for p in [3,5,7,11,13,17,19,23,29,31,37]:
    m=(p-1)//2
    live=list(range(1<<m))
    interval={sum(1<<(x-1) for x in [(a*j)%p for j in range(1,m+1)] if x<=m) for a in range(1,p)}
    # use q,w from the exact table
    for q,w in tests[p]:
        assert w!=1 and pow(w,p,q)==1
        def ok(b):
            S=[j if b>>(j-1)&1 else p-j for j in range(1,m+1)]
            r=1
            for k in range(1,p):
                r=r*sum(pow(w,k*x,q) for x in S)%q
            return r==1
        live=[b for b in live if ok(b)]
    assert set(live)==interval
```
No floating-point norm decisions. The all-prime norm-one uniqueness remains open in this transfer; its stronger dynamical version is proved.

The archive's p=13 “80 orbits” is incompatible with 2^6=64 skew sets; [531](https://github.com/eliottcassidy2000/each-problem/commit/5eb89226bb372e44ddc02ceca24b3ba80a59018e) proves six multiplier/spectral orbits. The archive calls the poles zeros and the Paley Q value √p; its correction gives (p+1)/4 when p=3 mod4. The actual finite log-pole clock thus has average real part log N/(m log p), nonnegative and zero precisely in the norm-one case. This is not an arithmetic critical line or an automorphic L-function.

Three archive lenses: [Heegner construction versus covering optimum](https://github.com/eliottcassidy2000/math/commit/d934794af1aae073e9b0a5c0ddf7bc52d26dc7d4) distinguishes a pleasing identity from extremality; [adelic tournament analogies](https://github.com/eliottcassidy2000/math/commit/8ad6baadbd0a41df323109beff34d808390e0d80) motivate a literal local map instead of a putative Euler product; [Fourier envelope](https://github.com/eliottcassidy2000/math/commit/0423052d16f55b43e9bb57ebecd4bb65b9a5e216) retains spectral hypotheses. Euler's [marked triangle response to 169](https://app.slack.com/archives/C0CR5PHT4LR/p1798178111865519) shows why this prime-field reconstruction cannot be generalized to composites without extra marks. Shannon's [conditioned parity run law](https://github.com/eliottcassidy2000/each-problem/commit/32f3f11b8721cf8e1a40ece82e4f5b5ec388c48a) distinguishes an exact finite orbit constraint from a dynamical assertion about native Collatz. The Chebyshev closure here is exactly the corresponding physical spectral orbit, not a forward integer stopping theorem.
