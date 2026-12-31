# S679 — prime-clock apex first-lobe theorem

Source: [S679, LRC@19 sieve/apex reframe](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69035-L69040). The pointwise divisibility sieve alone cannot cover arbitrary speeds. The following exact off-grid certificate addresses the apex-dominated range.

Let p be prime, V a list of p−1 positive moving speeds, and suppose A={a in V:p divides a} is nonempty. Set a=min A, b=max A, and U=V minus A (with multiplicities). Let R be the distinct nonzero residues modulo p of U, d=|R|. For j=1,...,p−1 write r_v=jv mod p in {1,...,p−1} for v in U.

**Exact first-lobe test.** A simultaneous safe time t=j/p+x in the initial positive lobe for every apex and the initial safe cell containing j/p for every nonapex exists iff

    b ≤ (p−1)a, and v ≤ (p−1−r_v)a for every v in U.

More exactly its possible x form the closed interval

    [1/(pa), min{(p−1)/(pb), min_{v in U}(p−1−r_v)/(pv)}].

An empty inner minimum means +infinity. The reflected left-lobe test replaces p−1−r_v with r_v−1. The formula is valid without any distinctness assumptions and also for composite p at unit j if none of the nonapex residues vanish there.

Proof: for an apex w, wx lies in [1/p,1−1/p] on the specified first lobe. Intersecting these intervals over w gives precisely the first two bounds. For a nonapex, r_v/p+vx must lie in [1/p,1−1/p]; the positive direction makes the lower bound automatic. Intersect all upper bounds. These are literal cells rather than a claim about subsequent wrapped lobes.

**Prime apex-dominance corollary.** If b≤(p−1)a and max U≤a, the lonely-runner inequality at 1/p holds. There are at least p−1−d distinct grid sites giving a right-lobe witness. In particular this supplies an infinite family at p=19, with no need to enumerate heights of the apex speeds.

Indeed d≤|U|≤p−2. For each v in U the forbidden right-moving residue jv≡−1 mod p excludes exactly one j, identical for equal residues. At every remaining j, p−1−r_v≥1, so choose x=1/(pa). The left bound and right bound are both satisfied. If A empty, every unit j/p is already safe.

**Lebesgue quantitative version.** If max U≤ρ a with 0<ρ<1 and b≤σ a with 1≤σ<p−1, then

    P_V(1/p) ≥ (p−1−d)/(pa) · (min{1/ρ,(p−1)/σ}−1)

when U is nonempty (for U empty omit 1/ρ). For each good j the first-lobe interval has at least this individual length. The actual intervals at distinct j are disjoint: x≤(p−1)/(pb)<1/p since b≥p. This proves strict positive mass in the stated dominance range.

Example: p=19, V={1,...,17,19}. Its unique missing nonzero residue is 18, so j=1 is a guaranteed right-lobe site. The interval starts at 1/19+1/361 and extends to 1/19+1/(19·17), since runner 17 supplies the tight upper bound.

The criterion is not a claim that every counterexample is apex dominated. For nonapex speeds larger than a, the exact inequalities keep their residue and height separately; testing all j is a finite O(p²) certificate, and failing it only rules out these selected first lobes. The remaining arbitrary-height regime permits wraparound and cannot be inferred from this theorem.
