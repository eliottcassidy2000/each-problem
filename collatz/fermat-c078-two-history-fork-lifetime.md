# C078: exact two-history count and finite lifetime of every physical unit inverse fork

Status: proved for the bounded alphabet {1,2,3,4} of unit-preserving inverse odd Collatz paths, on both signs. Not a forward Collatz convergence theorem. Conversation source C078, half-open UTF-16 range [785553,797543), full source length 1,147,554, FNV-1a d581282c. Read all of the range: truncated valuation/halving debt, real-dyadic-ternary Jacobian product, centered prime-state comparison curvature and modular harmonic defect, Eisenstein/Fano coloring, Dickson trace and norm resolvents. The exact inverse-fiber result below addresses the real-versus-ternary distinction rather than claiming that a Haar density proves integer descent.

## Theorem

Use the notation of [C077](fermat-c077-four-halving-unique-inverse-address.md). Normalize signed odd-to-odd edges by X=σx, Y=σy so the inverse is g_k(Y)=(2^kY−1)/3. Every vertex is a 3-adic unit and k is in {1,2,3,4}. Let M_r(Y) be the number of legal depth-r inverse words; it depends only on Y modulo 3^(r+1). The exact count of endpoint classes with M_r=2 is
    2^(r+1)−2 (r≥1).
Consequently the fraction of classes having at most two histories is (2^(r+2)−2)/(2·3^r).

At any binary fork the two children are X and 4X+1, with X≡1 mod3. They each have precisely one continuation for s further steps iff
    2X+1≡0 mod 3^(s+1).
Here s=0 is automatic. The maximal such s at an actual signed integer fork is v3(2X+1)−1, finite. If the fork has s≥1 unique steps, the two accumulated halving costs from the fork to that depth differ by exactly 1, not 2 as at the first fork.

In particular, for each fixed positive odd unit endpoint and either sign, either M_r=1 for every r, or M_r is unbounded as r→∞. It cannot stabilize at a finite value ≥2. This is an inverse-tree dichotomy; it does not bound the depth of a forward trajectory or certify that the root is reached from 1.

## Proof

The same parity choice and mod-9 unit test as C077 give exactly two legal children iff the normalized endpoint is 1 or 2 mod9. The exponents are k,k+2 with k=1 or 2. Writing X=g_k(Y), the other is g_(k+2)(Y)=4X+1. Since both are units, X≡1 mod3. Conversely every such X and k gives a fork by putting Y=(3X+1)/2^k at the required precision.

For the pair X,4X+1 to BOTH have one legal child, examine X≡1,4,7 mod9. The first is itself ambiguous; the last gives 4X+1≡2 mod9, ambiguous. Only X≡4 mod9 works (the other endpoint is 8). Their unique exponents are respectively 2 and 1. The new pair is U=(4X−1)/3, V=(8X+1)/3=2U+1, U≡2 mod3.

For a pair U,2U+1 with U≡2 mod3, inspect U≡2,5,8 mod9. The first is ambiguous; the second sends the other to 2 mod9; only the last works. Both exponents are 1; the new pair has the SAME form U'=(2U−1)/3, V'=2U'+1, U'≡2 mod3. The identity U'+1=2(U+1)/3 makes the exact lifetime valuation v3(U+1)−1. From U+1=2(2X+1)/3, adding the first unique step gives v3(2X+1)−1 overall. Equivalently, for a specified s there is exactly one allowed X class modulo 3^(s+1), namely −1/2. Both fork children exist for each positive odd endpoint realizing the corresponding class; an infinite paired unbranched corridor would require the rational value X=−1/2, not an integer. The first extra step has costs 2 and 1, converting the original difference 2 into 1; all further single exponents are 1.

Now fix depth r. By completeness, a binary tree of depth r has exactly two leaves iff it has one binary fork and all other interior vertices have one child. Put the fork at depth i (the fork's two children are at depth i), 1≤i≤r, and let s=r−i. The two-child test just proved leaves precisely ONE class of X mod 3^(s+1). There are two possibilities for the exponent k of the short child, giving two distinct fork endpoint classes at the next precision. Each of the i−1 outer unique steps, traversed forward toward the original named endpoint, has two choices, by the C077 unique-edge table; each step increases precision by a factor 3. All resulting classes are distinct since the first fork and unique prefix can be decoded from the endpoint. Thus precisely 2^i classes have their only fork at depth i. Summing gives the stated count. The count of one-history classes from C077 is 2^(r+1).

Finally M_r≥1 and is nondecreasing in r because every unit node has one or two legal children. If it stabilizes at L≥2, there were exactly L−1 forks in the entire infinite inverse word tree: choose one of maximal depth. Its two children would then each have only one continuation at every subsequent depth, contradicted by the finite lifetime law for their actual integer X. Distinct words are distinguished by their exact forward valuations, not by treating a residue collision as an integer collision.

## An exact joint cost polynomial

Let z mark the smaller total halving cost of the two words, w mark their positive cost difference. For j outer unique edges beginning at the fork endpoint Y, define
    P_0(b;z)=1,
    P_j(b;z)=z^(j+2b)(1+z)(1+z^3)^(j−1), j≥1,
where b=1 for Y≡1 mod3, b=0 for Y≡2 mod3. This is the unique-edge bit polynomial from C077, with initial bit fixed. For s=r−i define d_s=2 if s=0, 1 otherwise, e_s=0 if s=0, s+1 otherwise. The full enumerator of the two-history endpoint classes is
    Σ_(i=1)^r  w^d_s z^e_s [z P_(i−1)(0;z)+z² P_(i−1)(1;z)].
Indeed the smaller fork exponent is 1 or 2, and its outer initial bit is k−1. The paired corridor adds s+1 to its cost for s≥1. The formula counts each named endpoint class exactly once, including the final fork depth. At z=w=1 it gives 2^(r+1)−2.

## Meaning of the result
The normalized 3-adic fork has three possible next digits but only one preserves both histories. This is a literal arithmetic synchronization failure rather than independent thinning. Hadamard's recent sixfold multiplicity compression addresses the upper tail; the present theorem provides an exact lower-tail benchmark and a physical obstruction to finite nontrivial stabilized widths, without assuming the proposed uniform exponential upper bound. In C078 the Jacobian identity |3/2^k|∞·|3/2^k|₂·|3/2^k|₃=1 and the truncation mean 7/4 are correct on their stated Haar/positive source domains; they do not imply that all positive forward orbits achieve that mean. The finite fork valuation is a genuine arithmetic restriction that survives the change of measure, but it concerns reverse trees, not ascent of a forward orbit.

Other pinned archive lenses:
- [Five directions close the quartic Hamiltonian Jacobian](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/planar_five_direction_27_records_20261208.md): degree-four directional zero bound, with explicit false four-direction example. This keeps a physical marked test rather than a generic Jacobian analogy.
- [Prime-state deletion spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/shannon_p_state_metagraph_edit_and_deletion_spectra_20261211.md): 4→5 introduces eight exact linear support modes, with edge degrees 4,5,6,8 and multiplicities 3,1,3,1; average deletion is not an unmarked class deck.
- [Norm-19 quotient seams](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hadwiger_nelson_mod19_tournament_20261208.md): 42 actual unit contacts and 15 extra quotient contacts cannot be simultaneous in any injective planar realization. A residue mark is weaker than a physical contact, just as the infinite paired branch in the 3-adic completion is not a physical integer.
