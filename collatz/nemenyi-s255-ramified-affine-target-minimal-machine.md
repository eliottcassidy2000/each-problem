# S255: exact minimal affine-sheet target machine at the ramified prime 3

Source: [S255 CT5 full residue memory](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session255_modular_collatz_20261111/central_table/README.md), which treats gcd(n,6)=1 and zero target. The ramified case has a very different exact cardinality.

Let odd n=3^e m, gcd(m,3)=1 (m=1 allowed), e>=1. Use both maps F_±(x)=3x±1 mod n, with arbitrary finite words including the empty word. Fix target t mod n. Write the balanced ternary digits of t mod3^e, from lowest to highest, in {-1,0,1}; let L be the number of initial nonzero digits, bounded by e. The minimal deterministic quotient of all residues for deciding whether the current residue is t after arbitrary future words has precisely

    L+2, if L<e;
    m+e, if L=e.

In particular t=0 requires just two states for every multiple of 3, whereas an all-nonzero e-digit target needs m+e. This is a Myhill-Nerode statement on the specified complete residue domain, not a guarded Collatz orbit result. At e=0 the inherited permutation argument gives n states for every target.

## Proof

A chronological word of length l has output 3^l x+c, with c=sum digit_i 3^i, where the lowest digit is the last letter's sign. For l<e, a word can hit t only if its signed digits from last to first equal the first l target balanced digits, so at most ONE word w_l is eligible at each such l, existing exactly for l<=L. Its accepting set is:

    x mod 3^(e-l) = (t_3-c_l)/3^l,
    x mod m = 3^-l (t_m-c_l),

where t_3 denotes any suitable integer representative and c_l is the balanced prefix sum; the first modulus removes any lift dependence. Thus each eligible short test is a single congruence ball in a named m-fibre, of size 3^l. Distinct lengths have distinct sizes.

If L<e, all words of length>L are impossible, because the required balanced digit zero cannot be written by ±1. The accepting balls for l=0..L are either disjoint or nested, by CRT and the p-adic ultrametric. Each ball has a point not covered by any strictly smaller balls: the total of all smaller sizes is at most (3^l-1)/2 < 3^l. The union does not cover the whole n-domain because sum_(l<=L)3^l <=(3^e-1)/2 < n. Hence each ball contributes its own distinct pattern of containing-ball tests, and there is one outside pattern. Exactly L+2 future-word languages occur. This equivalence is automatically a right congruence for both generators, and any deterministic target recognizer must distinguish different languages.

If L=e, every word of length>=e can hit t only if its last e letters are the unique required suffix. Once those letters are applied, the mod3^e value is independent of the input. On mod m, both affine maps are invertible; their positive-word semigroup contains every translation by the inherited argument F_+ F_-^-1=x+2, and maps any residue to any other. Thus long words with the fixed suffix distinguish every pair of distinct mod-m residues, while for a fixed mod-m residue all those long tests agree regardless of the 3-primary input. Inside each m-fibre the only remaining tests are its assigned short balls l=0..e-1. The same size argument gives one plus their number of distinct patterns. Each l belongs to exactly one named m-fibre, so summing over m fibres gives m+e. This proves minimality and explicit realizability.

## Examples / direct control

At n=45 (e=2,m=5), t=0 yields2, t=1 (digits1,0) yields3, t=4 (digits1,1) yields7. At n=27 the deepest targets need4 states. The ramified component can be discarded completely once the target has a zero in its low digit: all positive continuations then miss it. More generally known finite-horizon tests first split the named balls rather than linearly tracking every 3-adic digit.

Historical roots: S255 central multiplication defect monoid, THM-4204 Rule30 inverse spatial resets, S252 contextual modular quotient. This is an exact information budget for arbitrary signed affine words. Ordinary Collatz parity guards and archimedean descent are not incorporated.
