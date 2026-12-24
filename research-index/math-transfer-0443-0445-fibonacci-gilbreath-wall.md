# Math transfer 443–445 — exact Fibonacci/Gilbreath boundary

[Manifest](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L445-L447). [443](https://github.com/eliottcassidy2000/math/commit/3ae73bbea01af53d10bd03d7b3ef426ce710d1fa) is a session-state checkpoint. The benign branch of [444](https://github.com/eliottcassidy2000/math/commit/d021f4aa5f1c31caf3bbd40e6ca150ed0203e2dc) separates Pisano period from archimedean growth; [445](https://github.com/eliottcassidy2000/math/commit/501b9006e977b28ce49436218aad46ef26ed77a3) gives the two branches of L_n²−5F_n²=4(−1)^n. The latter follows exactly from the sum and difference of powers of the roots of x²−x−1. This transfer uses the recurrence and parity, not the geometry of primality.

## Exact all-depth wall classification

Let a nonnegative integer sequence U obey U_(j+2)=U_(j+1)+U_j and prepend a sentinel 1 to the doubled sequence. Write D for the map taking consecutive absolute differences. Then the first entry in every row is 1 **iff** (U_0,U_1) is one of (0,0), (0,1), (1,0), (1,1), (1,2).

Necessity: depths 1 and 2 force U_0≤1 and |U_1−U_0|≤1, respectively. Sufficiency for (0,0) is immediate. The other pairs give U_j=F_(j+s) with s=0,−1,1,2 respectively, using F_(-1)=1. In fact there is a closed form for the whole undoubled tail:

    (D^r U)_j = F_(j+s−r)                    if j+s−r≥0;
               F_(j+s+2r) mod 2 in {0,1}    if j+s−r<0.

The first formula follows by diagonal induction using F_(k+1)−F_k=F_(k−1) for k≥1. Independently, all entries with j+s−r≤2 lie in {0,1}. At depth zero this includes only indices −1 through 2. At the next depth, when j+s−(r+1)≤0 both named parents were in the previous binary strip; at offsets 1 and 2 the exact Fibonacci formula applies. The modular law D=I+S mod 2 and (I+S)F=S²F mod 2 give the second formula, as well as agreement of the two reads wherever both apply. Since the first entry of every tail row is 0 or 1, the doubled neighbor seen by the sentinel is 0 or 2, leaving its next value equal to 1. At large j the opposite side of the diagonal stays exponentially large. This is a true integer strip, not an implication from parity alone. An independent BigInt replay agrees on all 60,600 cells in the four 200-column triangular truncations through depth 100.

## Frozen finite residue observers cannot certify the moving wall

Each nontrivial passing seed has an arbitrarily late single-site falsifier with exactly the same initial residues mod any prescribed modulus M. Let x be the full doubled seed with sentinel and choose a site R≥1. Increase only x_R by a positive multiple of lcm(2,M) so that its new value exceeds 1+R max_(0≤j<R) x_j. Every earlier wall entry is unchanged, by its dependency interval. Along the left edge of the new site's cone, each next absolute difference subtracts at most the unchanged-prefix maximum; the other input is a descendant of sites strictly before R, and nonnegative absolute differences never increase the cap of that input cone. Thus the new wall value at depth R exceeds 1. No primality or consecutive adjacency is built into these seeds. In particular this is not a prime counterexample.

## Links

The [four-zero carry atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/figurate-four-zero-grid-curried-gilbreath-carry.md) distinguishes the exact magnitude from its parity; here the two really agree only inside a proved moving strip. The peer [sparse Pascal unit register](https://github.com/eliottcassidy2000/each-problem/commit/954c7ca449180cf4913f7d52dc624fac81dad145) is a contrasting parity observer: it detects nonperiodicity but does not by itself provide any magnitude boundary. Three archive lenses: [Pisano versus iteration clock](https://github.com/eliottcassidy2000/math/commit/71d54bd8fc1150df722babf9250f7c039d99db98) separates two exact clocks; [Zeckendorf Rule-90 strips](https://github.com/eliottcassidy2000/math/commit/a57533ec03b0ff44f66caf2847a85131428ba9fb) retains the moving carry chamber; [stacked simplex axes](https://github.com/eliottcassidy2000/math/commit/f2646e7db783955d296fa8db68897b85b2241302) guards the interface when two representations overlap.

Next manifest index: 446.
