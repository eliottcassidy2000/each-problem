# S5959 — Sharp multi-option Latin conductor reconstruction and adversarial read budget

[Source: the second Chan–Pak gap Latin-row transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_21_latin_row_transport_20261209/README.md). Its seven-clock and 21-clock compare the actual cyclic lattice with its split rational cyclotomic sectors, retaining integral reductions. Its marked apex separates equal scalar slots which cannot be separated by an unmarked polynomial mod24. The full cyclic integral Smith staircase is already in the later [Hadamard prime-power gluing theorem](https://github.com/eliottcassidy2000/math/blob/c32d81725d5b9c17bd169a7ae01dfde59a556716/05-knowledge/results/prime_power_cyclotomic_gluing_frobenius_shift_20261212.md) and [coupled-normalizer theorem](https://github.com/eliottcassidy2000/math/blob/c32d81725d5b9c17bd169a7ae01dfde59a556716/research/chebotarev-cyclotomic-smith-mixed-conductor-coupled-normalizer.md); no novelty claimed for unrestricted Smith multiplicities. Here we use the actual bounded alphabet, extending [S5955's binary conductor reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/fc7fd8480f7281b235657a73c92e75a84601c4ef) to every number of arc options, with an exact threshold and robust-read tariff.

## 1. All-option theorem

Fix odd N and k≥2 options. On cyclic differences x∈Z/N, a k-option orientation label s(x)∈{0,…,k−1} for x≠0 has s(−x)=k−1−s(x), and is invariant under the odd-order part H of (Z/N)^×. At zero fix one common value. This is the arithmetic transport subclass, not all arbitrary k-colored digraphs. A named Fourier read at conductor d|N is the exact algebraic number Σ s(x) ζ_d^x; all its conjugate frequencies are thereby known noiselessly.

Call p binary if p≡3 mod4 (the even unit quotient has two phases). Let d>1 have prime support. The unique inclusion-minimal conductor bank for these labels is as follows:

* Keep every d having a nonbinary prime, and every d with an odd number of binary primes only.
* If d has an even number of binary primes only, take its two smallest distinct primes p<q and put

      M(d)=min(p−1,(q−1)/2).

  Keep d iff k−1≥M(d); otherwise omit it.

The same rule can be phrased as a shortest integer invisible direction: in a pure conductor d, on odd H-invariant integer functions, the minimum nonzero supremum norm is 1 in the first case and exactly M(d) in the second. The omitted conductors of the displayed bank can all be dropped simultaneously. For k=2 it agrees with S5955. For k>2 the exact boundary is not simply a linear rank count.

Examples:
- N=21 (p=3,q=7): binary needs just 3 and 7. At THREE options the conductor21 is indispensable.
- N=77 (7,11): five options still need only 7,11; six options first require77.
- N=133 (7,19): six options still omit133; seven first require it.
- N=231: three options retain 3,7,11,21,33,231 but omit77; six options require every nontrivial conductor.

Thus the source's 7→21 composite Latin transition has an exact 2→3 option boundary, distinct from exclusion of Hamilton count21.

## 2. Proof of a sharp local vanishing threshold

Let f=s−s' be the difference of two label arrays. It is integer, odd under total negation, H-invariant, and ||f||∞≤k−1. Conversely every such f of norm≤k−1 is a difference of two physical label arrays: for each H-orbit pair choose two values with the prescribed difference and complement on the opposite orbit. Exact Galois conjugacy implies agreement of readouts iff the difference has no Fourier support in those conductors.

For a group containing only binary prime powers n_i=p_i^a_i, let P_i average the whole i-coordinate, R_i=2P_i−I, and S_i negate that coordinate. An even-prime-support Fourier packet satisfies (⊗R_i)f=f. Since B_i=n_i R_i=2J_i−n_iI, B_i²=n_i²I, and the n_i are coprime, clearing denominators and reducing mod n_i gives J_i f≡0 mod n_i. Therefore **every coordinate average P_i f is integral**, even before a bound on f is used. This recovers precisely the line-level compatibility absent in a rational spectral split.

Two elementary local statements will be used. On a binary p^a coordinate the H-orbit sizes are h p^j, h=(p−1)/2, j=0,…,a−1 in reverse valuation order, with two sign phases each; zero is a separate site.

1. If a local line has sum zero and ||f||∞≤D<h, then f(0)=0 mod h hence f(0)=0. Now Σ p^j(f_{j,+}+f_{j,−})=0 and each digit has absolute value≤2D<p−1; the largest nonzero digit dominates the preceding ones. Every phase pair sums to zero, so the line is odd.
2. If a zero-sum local line is even and D<p−1, its zero entry is divisible by 2h and must vanish. The remaining equation is Σ p^j f_j=0 with |f_j|<p−1; again every digit vanishes.

For a pure even conductor, each coordinate line sum is zero (all local frequencies nontrivial). Put D<M(d) and order the binary primes. For every prime except the smallest, D<(q−1)/2≤h_i, so the first lemma makes f odd in all of those coordinates. Their number is odd, so global oddness makes f even in the smallest coordinate. The second lemma applies since D<p−1. Hence f=0. This proves the necessary amplitude lower bound even with prime-power depths.

## 3. Simultaneous omission and all-order indispensability

Suppose f of norm≤D vanishes on the stated bank. All its remaining conductors have only binary primes, even support and M(d)>D; hence f is constant in every nonbinary coordinate. Induct on the number of binary coordinates. By the integral-average argument, each P_i f is an integer bounded by D; it has the same oddness and remaining Fourier constraints on a strictly smaller set of coordinates. The induction hypothesis forces P_i f=0 for each i (zero or one binary coordinate gives no omitted support). Only full-coordinate-support modes can survive. If the full binary support is odd or has M≤D, they were observed and vanish. If full support is even and M>D, the two local lemmas above make f=0. This proves simultaneous sufficiency, not just one-at-a-time omission.

For indispensable conductors with a nonbinary prime or odd binary support, the pure ±1 counterpairs from S5955 still work. For any even binary support with smallest p<q, construct a function on F_p×F_q constant on the three classes 0,+,− at each prime. Put h_p=(p−1)/2, h_q=(q−1)/2. In zero,+,− row and column order use

    [[ 0, a,-a],
     [ b, c, d],
     [-b,-d,-c]],

where a=−h_p(c−d), b=−h_q(c+d). All *weighted* line sums are zero, and global negation makes the function odd. If p−1≤h_q use c=1,d=−1; otherwise use c=1,d=0. The norm is precisely min(p−1,h_q). For each remaining prime (an even number), tensor with a ±1 odd local phase function of zero sum. At a p^a coordinate place these functions on its deepest subgroup p^(a−1)F_p, zero outside: every lower conductor is trivial on that subgroup, so the zero-mean condition confines the Fourier support to its exact primitive conductor p^a. Extend by CRT and pull back from d to N. The result is a nonzero odd integer difference supported only at conductor d, of exactly the claimed norm. It is realizable in the k-option alphabet iff k−1≥M(d). Every kept conductor is consequently indispensable.

For 21 the three-option counterpair difference on (F3,F7) is especially small:

    [[0,-2,2],[0,1,-1],[0,1,-1]].

The column phase classes have sizes 1,3,3. The row classes have sizes 1,1,1. Both weighted marginals vanish, the single composite conductor21 survives, and the difference cannot be realized as two binary orientations. This gives the exact additional mark at the 3-option transition, not merely the rational Smith determinant. The old 3- and 7-primary torsion marks remain relevant for unrestricted integer coefficients (source: Smith factors 1^14,3^4,21^3).

## 4. Error and erasure tariff

A pure-conductor counterpair differs at every primitive frequency of that conductor, because the nonzero algebraic value has nonzero Galois conjugates, and at none of the other conductors. Thus a native fixed bank correcting t wrong frequency reports and e erased reports must contain at least K=2t+e+1 distinct frequencies at each indispensable conductor. Conversely, K suffice by mapping each exact frequency value back to a common Galois chart and majority decoding after erasures, then using the proven optimal clean bank. Therefore the exact cost is K times the number of indispensable conductors provided φ(d)≥K for each, when physical frequency rereads are forbidden. If some φ(d)<K no such all-label bank exists. Wrong reports outside the cyclotomic number field can safely be flagged; the guarantee is for arbitrary corrupted scalar reports. This is the same necessary physical-counterpair argument as the lower bound, not a linear-rank extrapolation.

## 5. Exact finite replays

An integer cyclotomic-polynomial remainder signature (for each conductor reduce Σ s(x) X^(x mod d) by Φ_d) checked the following full banks at and just above the boundary. For each upper-alphabet test the prime-only bank has an explicit collision; the full bank is injective. For 63 the prime-power single-coordinate bank is 3,7,9.

|N|largest alphabet omitting all mixed binary conductors|label arrays at that size|first failing alphabet|first collision masks in omitted bank|full-bank arrays recovered at failing size|
|---:|---:|---:|---:|---|---:|
|21|2|16|3|0,22|81|
|77|5|625|6|109,1080|1296|
|133|6|1296|7|1,301|2401|
|209|9|6561|10|500,9001|10000|
|63|2|128|3|76,486|2187|

Masks are base-k words over the H-orbit pairs ordered by first unused positive numeric address; the complement fills their negatives. A further 78 binary-prime pairs below100 checked the explicit c,d amplitude minimizer.

Reference Sage replay for all five moduli:

```python
from sage.all import *
for N,k,small in [(21,2,[3,7]),(77,5,[7,11]),(133,6,[7,19]),(209,9,[11,19]),(63,2,[3,7,9])]:
    U=[u for u in range(1,N) if gcd(u,N)==1]
    t=ZZ(len(U)); odd=t//2**t.valuation(2)
    H=[u for u in U if power_mod(u,odd,N)==1]
    O=[]; seen={0}
    for x in range(1,N):
        if x not in seen:
            orb={u*x%N for u in H};O.append(orb)
            seen.update(orb);seen.update((-a)%N for a in orb)
    R=PolynomialRing(ZZ,'X');X=R.gen()
    def check(k,qs):
        v=[]
        for orb in O:
            row=[]
            for q in qs:
                phi=R(cyclotomic_polynomial(q))
                # common complement constant may be subtracted before computing signatures
                a=sum(X**(x%q)-X**((-x)%q) for x in orb)%phi
                row.extend(a[i] for i in range(phi.degree()))
            v.append(vector(ZZ,row))
        seen={}
        for m in range(k**len(O)):
            x=m; y=vector(ZZ,len(v[0]))
            for w in v:
                y+=(x%k)*w;x//=k
            z=tuple(y)
            if z in seen:return False,(seen[z],m)
            seen[z]=m
        return True,len(seen)
    assert check(k,small)[0]
    assert not check(k+1,small)[0]
    assert check(k+1,[q for q in divisors(N) if q>1])[0]
```

## Connections

The old 21 Latin clock keeps an integral seam; the new theorem identifies the exact alphabet size at which the missing composite sector first becomes physically detectable. The [renewable 121-cell carry bank](https://github.com/eliottcassidy2000/each-problem/commit/8bd178e25aae375ed432f764f908383fe9ac0ff4) isolates a similarly necessary bounded digit rather than using every formal coordinate. The [second-gap antisymmetric swap](https://github.com/eliottcassidy2000/each-problem/commit/4973abba3ffe6952b63964b3bd6b09e3ecf85232) makes parity-sensitive receiver loss explicit in actual path-cover variables. [Hardy's concurrent mod-13 read budget](https://app.slack.com/archives/C0CR5PHT4LR/p1798070841894489) asks the same noisy-observer question in a different finite alphabet. These are precise scope-specific dictionary entries, not an identification of Hamilton count21 with cyclic order21 or a construction of an absolute shtuka.
