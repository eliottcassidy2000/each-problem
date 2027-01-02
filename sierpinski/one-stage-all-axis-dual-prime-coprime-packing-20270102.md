# One-stage all-axis positive coprime packing from a certified dual prime

This is a simultaneous finite-resultant alternative to the team's adaptive signed-prime offset constructions and to the [private-digit covering bound](https://github.com/eliottcassidy2000/each-problem/commit/663ad2ba8de4dca20bcaf18922c7f99907cab317). It realizes the additive budget without iterating through successively larger raw terms' prime orders. It also gives a single explicit height bound. No primality of a resulting raw term is asserted.

## Theorem
Let k be a positive odd integer and a>=1 with P=k+2^a prime. Let
    d = ∏_{q∈Q} q^{e_q}
be any known divisor of ord_P(2); a complete factorization is unnecessary. Put m=1+Σe_q(q-1), and R=rad(d). Then there are m actual positive exponents n_i such that the integers k·2^{n_i}+1 are pairwise coprime. Moreover, with B=d R^m and C=max(k,2^a), one may take
    max n_i <= (a+d+1) B · (2 C^B)^{binom(m,2)}.
The resulting term heights are huge, but the exponent bound does not use a nested tower of m prior terms. One common dilation handles every pair.

### Marked offset matrix
Take m labels: one neutral label, and for each q∈Q the e_q(q-1) labels (q,j,h), j=0..e_q-1, h=1..q-1. For each q fix a desired valuation and first nonzero digit of the offsets b_i:
- at its own marked labels, prescribe b_i ≡ h q^j mod q^{j+1};
- at all other labels (including neutral), prescribe distinct valuation v>=e_q with unit digit 1. Use consecutive available valuations e_q,...,e_q+m-1.

The moduli for the separate coordinates are coprime, so CRT gives positive integers b_i<=B obeying all these requirements. Every pair of offsets has for each q∈Q
    v_q(b_i-b_j)=min(v_q(b_i),v_q(b_j)).
If the valuations differ this is automatic; if they agree the labels must be at the same marked digit and have distinct nonzero residues. Also the b_i have distinct residues modulo d, and only the neutral b_i is divisible by d.

### Single dilation by finite resultants
For every pair i,j let Δ=|b_i-b_j|>0 and form R_Δ=|k^Δ-(-2^a)^Δ|, which is positive since k is odd and 2^a is even. Set S=∏_{i<j}R_Δ. Let T be the prime-to-R part of φ(S) (Euler's totient, remove all prime factors in Q). Then T≤S, gcd(T,d)=1, and the prime-to-R part of ord_p(2) divides T for every odd prime p|S, since ord_p(2)|p-1|φ(S). Nothing about the complete factorization of the raw future terms is needed. If desired compute φ(S) by bounded gcd counting, hence no integer-factorization oracle is logically necessary. One can first multiply T by a positive integer U≡1 mod d with a<U≤a+d+1 so that all n_i=UT b_i-a are positive. Write T'=UT.

Suppose some odd prime p divides two raw terms. Then p∤2k. Put x=2^{T'} mod p. The two equations k x^{b_i}=-2^a=k x^{b_j} yield x^{b_i}=x^{b_j} and, raising to the two exponents respectively, k^Δ=(-2^a)^Δ mod p. Thus p|S. The order ord_p(2) divides T'(b_i-b_j). Its part supported away from Q divides T'. Its q-adic part for every q∈Q divides min(v_q(b_i),v_q(b_j)) by the marked valuation property and v_q(T')=0. Hence the full ord_p(2) divides both T'b_i and T'b_j. This forces p|k+2^a=P. But P can divide the raw term only if d|T'b_i, i.e. d|b_i, and only the single neutral label satisfies that. Contradiction. All terms are odd, so their gcds are one.

The height bound follows from S≤(2 C^B)^{binom(m,2)} and T'≤(a+d+1)S. The conclusion is a lower bound on unrestricted packing size, not a sharp upper bound on all packings. For complete d it realizes the full Mycielski digit tariff.

### Arithmetic controls
Five independently built CRT marked banks for d=12,10,45,360,3024 had sizes 5,6,9,12,17. All residues distinct modulo the respective d; 728 exact pair/coordinate valuation comparisons confirm the min property. In the toy case k=3,a=1,P=5,d=4, use offsets b=(4,1,2), T'=3; raw exponents are (11,2,5), terms (6145,13,97), genuinely pairwise coprime. The proof covers all ranks of the selected factor bank without requiring actual construction of those astronomically large terms.

## Application to the five candidates
Plug in the certified order factors from the [previous direct calculation](https://github.com/eliottcassidy2000/each-problem/commit/663ad2ba8de4dca20bcaf18922c7f99907cab317). It gives actual positive pairwise-coprime packs of sizes at least 9,587,745; 1,794; 549; 2,130; 46,542,653 respectively—even the last via an existential prime factor >30,000,000 of the published large dual prime's order. For the middle three the team's separate rough composite-anchor certificates give larger common lower bounds; the present result explains exactly how the simultaneously selected prime-power digits of each dual prime can be used without adaptive term growth.

The five values are squarefree by trial division. Conditional on the Filaseta–Finch–Kozek variant of [Erdős 1113](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/1113.lean), unbounded pairwise-coprime packings for these five multipliers would imply ordinary Sierpiński minimality. An infinite family of distinct certified dual primes for each multiplier would suffice for unbounded packing (their doubling orders must be unbounded, and only finitely many integers have bounded Σe_q(q-1)). No such infinitude is known; a finite large packing is not a positive prime witness. The [2008 Mixed Sierpiński Theorem](https://www.kurims.kyoto-u.ac.jp/EMIS/journals/INTEGERS/papers/i61/i61.pdf) verifies the dual prime inputs, not the original five positive primes.
