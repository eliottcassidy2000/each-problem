# Signed Hamilton path sum: exact first two-adic digit at every odd order

**Status:** all-order theorem from the established odd-cycle-pack master polynomial. The signed evaluation problem of archived [kind-pasteur S26](https://github.com/eliottcassidy2000/math/commit/b23ed2620442d67661a1754d555d942e3530ebe3) is refined here. This does not solve unrestricted Chan–Pak.

Let S be the skew sign matrix of a tournament T, with entries ±1, and define D(T)=sum over all vertex permutations of the product of the n−1 successive S entries. Thus D=2^{n−1}W(0). By path reversal D=0 if n even. Assume n=2m−1 odd. Let a directed odd-cycle pack P consist of c disjoint directed cycles, with total vertex count L, defect d=L−c (even). Write h=d/2. The empty pack has c=L=h=0. The [master EGF and recurrence](https://github.com/eliottcassidy2000/each-problem/commit/85429f067c2165d99164c14bbcf7fd17ea985712), evaluated at r=0, give the exact signed sum
D(T)=sum_P 2^L (-1)^{m-h-1} T_{m-h},
where T_j are the positive tangent numbers from tan(z)=sum T_j z^{2j−1}/(2j−1)!.
Indeed the pack contribution to W is 2^c F_{n-d}(0), and F_{2q-1}(0)=(-1)^{q−1}T_q/2^{2q−2}. This is the same tangent revival identified by [THM-1875](https://github.com/eliottcassidy2000/math/blob/697e8e214e9541b372c79178c46ca30d21e59675/01-canon/theorems/THM-1875-transitive-skew-char-is-the-binomial-reflection-tangent-revival.md).

**Valuation lemma.** v2(T_j)=2j−2−v2(j). The Bernoulli formula
T_j=(-1)^{j-1} 2^{2j}(2^{2j}−1) B_{2j}/(2j)
follows from the exponential series for cotangent and tan(z)=cot(z)−2cot(2z). For completeness v2(B_{2j})=−1 follows directly by induction in the Bernoulli recurrence: multiply sum_{i=0}^{2j} binom(2j+1,i) B_i=0 by 2, use B1=−1/2, all odd B_i beyond B1 zero, and inductively 2B_{2i} odd in Z_2. The sum of previous positive even binomial indices is even, since the sum of all even binomial indices is 2^{2j} and the two endpoints 0 and 2j are each odd. The coefficient of 2B_{2j} is odd, so 2B_{2j} is an odd 2-adic integer. Substitution yields the lemma.

The valuation of a single pack summand is exactly
v2= n−1+c−v2(m−h).

## Mersenne orders

If m=2^k, the empty term has valuation n−1−k, and every nonempty pack has m−h<2^k and c>=1. Thus every nonempty term has valuation at least n+1−k. Consequently
v2(D(T))=n−1−k, and D(T) / 2^{n−1−k} ≡ (-1)^{m-1} T_m / 2^{2m-2-k} (mod 4).
In particular W(0) never vanishes at n=2^a−1, and v2(D)=n−a. This includes the archived order 7 observation and proves it at all Mersenne sizes. Order 1 has D=1 by convention.

## Every other odd order

Write 2^k<m<2^{k+1}. Every nonempty pack has valuation at least n−k; equality requires c=1 and m−h=2^k, i.e. a single directed cycle of length ell=2(m−2^k)+1. The empty pack has valuation at least n−k, with equality precisely if m=3*2^{k−1}. All equality summands divided by 2^{n−k} are odd, so
 D(T)/2^{n−k} ≡ c_ell(T) + [m=3*2^{k−1}] (mod 2).
This exactly characterizes whether the universal divisibility bound is sharp. At order 5 the first bit is 1+c3 mod 2, recovering the first cancellation side; this alone does not prove exact vanishing. At order 9 the first bit is c3; at order 11 it is 1+c5, and at order 13 it is c7. Higher valuations require actual joint pack information.

## Three different historical lenses

- [S26](https://github.com/eliottcassidy2000/math/commit/b23ed2620442d67661a1754d555d942e3530ebe3) combines signed evaluation, symmetry and the golden/silver spectral question. The theorem above turns the order-7 observation into an arithmetic obstruction independent of shape.
- The [silver-pole self-converse carousel atlas](https://github.com/eliottcassidy2000/math/blob/697e8e214e9541b372c79178c46ca30d21e59675/research/nemenyi-crypto021-self-converse-silver-pole.md) separates even and odd asymptotic branches; here the 2-adic leading branch is selected by the next lower power of two, not by ordinary parity alone.
- [Affine-plane nonagon selector](https://github.com/eliottcassidy2000/math/blob/697e8e214e9541b372c79178c46ca30d21e59675/05-knowledge/results/fermat_gilbreath_nonagon_affine_selector_switching_20261212.md) has 43 independent triangle readouts, and reversal changes a signed product. This helps distinguish the leading single-cycle parity read from the genuinely joint packs that enter higher digits. It does not imply the same rank or a Gilbreath bound.

Next test: determine the next 2-adic digit by separating the single-cycle, two-cycle and baseline contributions on the boundary m between consecutive powers of two.
