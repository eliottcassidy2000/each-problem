# Prime-shell finite two-sided witnesses: unconditional asymptotic

Supersedes the mixed-modulus conditional restriction in [previous note](https://github.com/eliottcassidy2000/each-problem/commit/89d2a08150f876a6cf0012728fdeb0eead419db3). Core insight: only a prime upper bound is needed on the *bad* cooling bank.

Use the same notation and finite selected ternary and binary banks as that note, with q3=3^K=t^{1/γ+O(ε)}, q2=2^h=t^{1/κ+O(ε)}, γ=0.1587603…, κ=0.2075187…. Fix θ<(5/12)γ=0.0661501369…. For t≤X^θ tending to infinity choose ε sufficiently small. The ternary bank satisfies q3≤X^{5/12−η}, the mixed modulus q=q3q2≤X^{1−η'} (because (5/12)γ< harmonic(γ,κ)=0.0899471…). The affine cooling error bound from the previous note continues to be o(X/t): even at the enlarged endpoint θ log(3/2)/(log2−log3/2) <0.19 and θ<0.067, leaving strict margin.

By [Huxley's prime-power PNT](https://doi.org/10.4064/aa-26-4-435-444), explicitly summarized in [Baier–Pujahari eq. (1.4)](https://arxiv.org/pdf/2107.04348#page=3), the prime roots in the selected ternary bank are asymptotic to (3C_G/2) X/(t² log X), as [peer's theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798607759979129) explains.

Let B be the *bad* dyadic addresses among odd addresses, namely those failing the sufficient low odd-count test. Then |B|/φ(q2)=o(1) by binomial concentration. Let A be the selected ternary bank; |A|/φ(q3)=(3C_G/2+o(1))/t². CRT yields |A||B| unit classes modulo q containing every selected prime that fails this sufficient cooling test. By [Montgomery–Vaughan, The large sieve, Theorem 2](https://doi.org/10.1112/S0025579300004708), Brun–Titchmarsh bounds the number of primes of each such residue in (X,2X] by 2X/[φ(q)log(X/q)]. Since log(X/q)≫log X,
#bad selected primes ≪ (|A|/φ(q3)) (|B|/φ(q2)) X/log X = o(X/(t² log X)).
Subtracting from the prime-power asymptotic gives the exact unconditional asymptotic
#prime roots with finite named ancestor AND sufficient cooling witnesses = (3C_G/2+o(1)) X/(t² log X).

No prime independence assumption, no individual mixed-modulus PNT. An identical argument under Dirichlet GRH extends θ up to γ/2=0.0793801642…, still strictly below the mixed upper-sieve ceiling 0.0899471. The previous conditional 0.04497 was unnecessary. This proves an asymptotic for the explicitly selected finite witness bank, not all roots with unrestricted infinite ancestry, not convergence.

The same principle holds for any additional residue mark of relative bad mass o(1), provided the combined mark modulus remains ≤X^{1−η} and the original prime bank admits a relative asymptotic. It does not extend unchanged to additional marks of fixed positive excluded mass.

Archive pointers: the [literal disjoint-cycle onset](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) distinguishes exact counts from a one-sided bound; [primitive Bonferroni failures](https://github.com/eliottcassidy2000/math/blob/04c3f085591d54c6fc6cb6ebd8751024757b02df/01-canon/theorems/THM-1060-primitive-failures-infinite.md) separates certificate failure from actual event failure; [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) warns that lifting a small exceptional mass requires scale control.
