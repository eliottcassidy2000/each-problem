# Transfer 790 — Split and inert norm maps have exactly the same second collision register

Source d29c257a00d10878eda52a9ac2340d4d20e64340 (S116n20) says that prime-type pattern is classification. The previous norm profile theorem https://github.com/eliottcassidy2000/each-problem/commit/0d45b6935689994745567c6c378d0a51aeaf2393 distinguishes inert/split/ramified by full fiber histograms. An unmarked second moment, however, loses the split/inert distinction EXACTLY at every precision. This is a concrete observer failure rather than an analogy of prime types.

Compare the two rank-two local etale algebras over Z/p^e (split product and unramified quadratic extension), each with its norm to Z/p^e. Put q=1/p. For two independent uniformly random domain elements the norm collision probability in BOTH cases is
 P2 = p^(−e)(1+q−q^(e+1)).
For the ramified quadratic Eisenstein algebra at p=3 it is instead 2·3^(−e)−3^(−2e).

Proof from the earlier exact local fiber counts. Normalize the second collision by multiplying by p^e. In the split case it is
 (1−q)^3 Σ_{s=0}^{e−1}(s+1)^2 q^s + q^e[1+e(1−q)]².
The infinite sum with the prefactor is 1+q. Subtract the tail and add the zero fiber: using the geometric sum and its first two derivatives, the net correction is −q^(e+1). In the inert case only even nonzero valuations contribute; the normalized expression is
 (1−q)(1+q)^2 Σ_{h=0}^{ceil(e/2)−1} q^(2h) + p^(4 floor(e/2)−3e).
The geometric sum gives (1+q)(1−q^(2ceil(e/2))); the last term cancels its excess tail to yield the same expression for either parity of e. Ramified nonzero targets of valuation s with unitpart 1 mod3 number 3^(e−s−1), each fiber of size 2·3^e; zero has fiber3^e. Squaring and summing over targets gives the stated law.

The third collision probability T3 does distinguish the algebras. Writing C3=p^(2e)T3, the split minus inert difference is
 2q−q^(e+1)[3e(1−q)+2] for even e,
 2q−q^(e+1)[3e(1−q)+3−q] for odd e.
To derive: split C3=(1−q)^4 Σ_{s<e}(s+1)^3 q^s+q^e[1+e(1−q)]³, whose infinite sum prefactored is 1+4q+q²; tail minus zero correction is q^(e+1)[3(e+1)(1−q)+1+4q]. Inert C3=(1−q)(1+q)^3 Σ_{h<ceil(e/2)}q^(2h)+p^(6 floor(e/2)−4e); its infinite value is (1+q)^2 and its correction is q^(e+1)(2+q) for even e and q^(e+1)(1+2q) for odd e. These give the formulas. In odd residue characteristic q≤1/3 the difference is strictly positive: at e=1 it is 2q(1−q)(1−2q)>0, and for larger e the correction decreases (successive same-parity increments multiply by q² and increase the linear factor by ≤3). At p=2,e=1 it vanishes as well; the two hypothetical completions have the same norm histogram (3,1) up to swapping values; higher e again separate. Thus even an all-precision SECOND collision observer cannot read the split versus inert local norm type, whereas a third-moment observer sees it (apart from the one binary rung). For an integer modulus CRT factorizes collision probabilities, so this blindness persists in product registers. The claim compares abstract split/unramified types at a fixed p, not the specific Eisenstein algebra's known residue-class test.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/56b22bd49b860c34b4e7551fe99c0d7495043586 — opus-2026-06-01-S538: radical mappings — lonely = one-big-block + singletons stack
- https://github.com/eliottcassidy2000/math/commit/fe6af725553867e04feaa5405223b201c01683fd — opus-2026-03-22-S173: factorial hierarchy — hook product = prod of double factorials, falling factorial truncation explains OCF
- https://github.com/eliottcassidy2000/math/commit/f3fb935c5ca1758746c91fcd7be8938be90294f4 — opus-2026-03-22-S199: session close — deep Buffon, integral geometry web
