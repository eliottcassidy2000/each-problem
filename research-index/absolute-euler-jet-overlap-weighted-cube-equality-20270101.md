# Equality classification for overlapping Euler-jet power aliases

This upgrades [Nemenyi's exact weighted hitting-set threshold](https://app.slack.com/archives/C0CR5PHT4LR/p1798807622486209) and [Heraclitus's independent derivation](https://app.slack.com/archives/C0CR5PHT4LR/p1798807626189759) from threshold to equality classification. It uses the [coprime weighted slice equality](https://github.com/eliottcassidy2000/each-problem/commit/ac902bda27dd60fb6bfc3946e83e071616a3f5ba). Same finite semisimple Euler-jet hypothesis, no claimed geometric realization.

Let a_i>1 be finitely many power degrees, and choose H hitting every supp(a_i) that minimizes the product W(H)=prod_(p in H)(2p). Since distinct sets of primes cannot have the same product W(H) (unique factorization gives the odd primes, and then the 2-adic exponent decides membership of 2), the minimizing H is unique. Write P=prod_(p in H)p. The first collision dimension is W(H)/2. We show the unordered distinct histograms at that dimension are UNIQUE, namely the opposite parity weighted cube supported at denominators e_J=prod_(p in J)p with multiplicity P/e_J for J⊆H.

Proof: let x_e=e(c_e-c'_e) be the weighted discrepancy. The difference-basis argument in Nemenyi's proof supplies an inclusion-minimal active prime set H' such that projection (marginalization) to H' gives a nonzero array with zero line sums in every H' coordinate. It retains divisibility of each cell by its represented integer. The weighted slice lower bound is W(H'), so at the first global dimension equality forces H'=H, and its marginal equality case is the unique parity cube on each coordinate {0,1} of H. Marginalization cannot increase l1, and both sides have identical absolute mass at equality. Thus every original fiber above a given marginal cell has its uniform marginal sign, with no hidden cancellations. There is no common extra branch mass at the first dimension.

For a cube cell J⊆H the marginal weight magnitude is P, distributed among original denominators e_J s, where all prime factors of s are outside H. Every such weight is a multiple of e_J s, so s<=P/e_J. We prove by descending induction on |J| that every s=1.

At J=H the quotient bound is 1, so it holds. Suppose the claim is already true above all cells containing more H primes than J, and let K=H\J (nonempty). Consider any read a_i for which H∩supp(a_i) is a nonempty subset of K. With respect to the H coordinates, the output fiber of cell J then comprises exactly J and cells J∪I, I⊆H∩supp(a_i) nonempty. All those other cells have no spectator factor by induction. Their powered outputs consequently have no outside-H primes. Because all weights in cell J have one sign, every original denominator e_J s over J must also map to an output free of spectator primes in that read; otherwise it would contribute a nonzero uncancelled mass. Thus s divides a_i for every read not hit by J.

If s>1 choose a prime q|s, q outside H. Then J∪{q} meets all read supports: J meets its original reads and q meets every other. Minimality of H yields

    (2q) prod_(p in J)(2p) >= prod_(p in H)(2p),
    q >= 2^(|K|-1) prod_(p in K)p.

If |K|>=2 this contradicts q<=s<=P/e_J=prod_(p in K)p. If |K|=1 it says q>=p for the unique p in K, and equality is impossible because q is outside H. This again contradicts q<=p. Hence no spectator factors occur. Induction finishes, and each marginal weight P is an actual weighted cell with c multiplicity P/e_J. This proves uniqueness up to swapping the signs.

The first-rank census for ordinary unweighted Frobenius spectra can contain bundled axes and large readback fibers. The weighted Euler histogram is much more rigid: the unique weighted minimum hitting set selects the entire signed cube and excludes extra prime coordinates by a replacement-cost argument. This result assumes the full-root multiplicity model and nonnegative integral branch counts. It does not constrain scalar Frobenius spectra of arbitrary operators.
