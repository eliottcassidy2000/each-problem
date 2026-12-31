# S549: exact conditional clearance via private shift conductors

Source [HYP-2040/S549](https://github.com/eliottcassidy2000/math/commit/85654b894b7e935d23044afcf0c1a0a74fa40dd1) proposes a product of conditional clearances plus named dependency corrections. A literal private-shift register isolates when the scalar factor is genuinely exact, even for arbitrary affine phases.

Let A(v,θ)={t mod1: ||vt+θ||≥h}, 0<h<1/2. Let F be the intersection of remaining safe constraints with nonzero integer velocities w_1,...,w_s and arbitrary phases, and g=gcd(w_1,...,w_s)>0. F is invariant under t→t+1/g. For a velocity v define d=g/gcd(g,v), the number of distinct phase images over a g-copy orbit. Averaging the indicator of A(v,θ) over these translates gives exactly
 |F∩A(v,θ)| = ∫_F [# safe points among d equally spaced phases beginning vt+θ]/d dt.
This follows by translation invariance of Haar measure and F, with each of the d phases repeated equally often. The strict bad arc has length 2h, so the count of its points is floor(2hd) or ceil(2hd) except on a finite set of t (irrelevant to measure). Therefore
 (1−ceil(2hd)/d)|F| ≤ |F∩A| ≤ (1−floor(2hd)/d)|F|.
When 2hd is an integer, equality gives |F∩A|=(1−2h)|F|, independently of all remaining phases and all their mutual dependencies. For closed endpoint existence one can retain strict counting separately; this identity is about Haar measure.

Iterate through any ordering v_1,...,v_k, removing the first speed at each step with the suffix gcd g_i=gcd(v_(i+1),...,v_k), d_i=g_i/gcd(g_i,v_i); the final singleton has clearance 1−2h exactly. Multiply the respective lower/upper factors. In particular if b is the denominator of 2h in lowest terms and b|d_i for every nonterminal step, the full joint safe measure is exactly (1−2h)^k, with arbitrary affine phases. This is a triangular conductor criterion, not an assumption of statistical independence.

At h=1/N, b=N/gcd(N,2). A simple family with exact factorization is v_i=b^(i−1)u_i, gcd(u_i,b)=1, which gives b|d_i. For N=14 this includes every ordered bank with distinct increasing 7-adic valuations, regardless of higher unit digits. For N=18 a sufficient pure 3-adic version requires gaps of at least two in the ordered valuations (because b=9); adjacent valuations generally do not suffice. More generally for b composite the gcd condition itself is the exact sufficient register, not a prime-power slogan.

When each d_i≥2 and h≤1/4, each lower factor is positive (at equality h=1/4 with d_i=2 the factor is 1/2). Thus the weaker private-conductor chain already proves a strict positive-measure witness. If the chain stalls at d_i=1, the lower factor is zero; nothing follows about the actual remaining joint safe measure. This is the explicit residual that needs a higher-order clearance/phase argument rather than the source's abstract backward-wedge analogy. It does not assert the criterion is necessary or prove LRC for arbitrary speed sets.
