# Conversation segment 30: full path-cover substitution congruence and exact ordered-digit profile budget

2026-12-28. Full source read: convo.md lines 11613–12106. It discusses quaternionic overlap, four-state quaternary modular substitution, the 27-address ternary Collatz nilpotent shift, unordered profiles, and the eighth wedge. Here we give a literal compositional path observer and its strong families; and exact information recovery from the shrinking ternary profile. No global Collatz/Chan–Pak proof.

Three archive lenses:
- [Quaternionic Rule 90 overlap](https://github.com/eliottcassidy2000/math/blob/main/research/tournament-four-state-quaternion-rule90-overlap_20261215.md): compositional observations must preserve the marked seam.
- [Collatz 27 Frobenius clock](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/hadamard_collatz_27_frobenius_nilpotent_clock_20261212.md): the lost digit is observable in the actual shift, not in a single multiplicity profile.
- [Eighth-wedge coordinate](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/THE-EIGHTH-WEDGE-AND-THE-CUBIC-COLLATZ-COORDINATE.md): recover the marked interaction rather than merely its size.
- Peer [paired-apex height maximum](https://github.com/eliottcassidy2000/each-problem/commit/d4554129a657d22d9eea51c8a14781877b10f704) uses ordered runs and their endpoint signature. The same distinction between maximal runs and path separators gives a full module recursion, not a maximum-only formula.

## 1. Full forward distribution is a congruence under arbitrary tournament substitution

For an n-site tournament T, p_k(T) counts ordered k-tuples of pairwise vertex-disjoint nonempty directed paths whose union is all sites. Let a_r(T) be the number of permutations with exactly r backward contacts. Each permutation must be cut at all r backward contacts, and can be cut at any additional forward contacts. Thus

p_k = sum_{r=0}^{k-1} a_r binom(n-1-r,k-1-r), 1<=k<=n.

This is unit triangular, so p_1,...,p_n and the complete W (equivalently a_r) determine one another integrally.

Given any quotient tournament Q on m labels and nonempty child tournaments T_i, let Q[T_1,...,T_m] be the lexicographic substitution (all cross-arcs follow Q). A global ordered cover by j paths decomposes uniquely into maximal runs of single module labels within each path. Between runs which remain in one path the labels are different and follow an arc of Q; between paths there is a separator and the next label may be arbitrary, including the same module. Suppose module i appears in k_i runs total. Its run contents are exactly an ordered k_i-path cover of T_i, assigned in the order these appearances occur. Each valid decorated label sequence contributes exactly prod_i p_(k_i)(T_i) independent choices. This is a bijection, not an estimate of the count.

Explicit polynomial-size recursion for fixed m: for vector k of total run counts and last label j, let D(k,j;z) count label sequences with z marking separators. Start D(e_j,j)=1. For |k|>1,

D(k,j;z)=sum_i D(k-e_j,i;z) (z+1[i→j in Q]),

where same-label adjacent runs require a separator (the indicator is zero). States with inadmissible counts are zero. Then the coefficient of z^(s-1) in

sum_{1<=k_i<=|T_i|} (prod_i p_(k_i)(T_i)) sum_j D(k,j;z)

is p_s of the substituted tournament. The entire profile can be computed with a polynomial number of vector states and polynomial-degree coefficients for fixed m. In particular every quaternary tree node of the transcript can use this exact recursion at m=4; it retains the complete path-cover register and does not multiply just H.

**Congruence theorem.** If child boards of equal size have the same W, replacing any subset of them by their W-equivalent alternatives preserves W of the entire hierarchical substitution, recursively at any depth and even with different quotient choices at different nodes. This follows immediately from the bijection and unit triangular inverse. It does not claim the full packing polynomial, score sequence, or named cycle types are preserved.

## 2. Strong W-equivalent nonconverse witnesses at EVERY n>=6

Transfer 411 gave masks 16 and 83 on n=6 with identical complete a_r and different c_5. Extend each by one site with a legal contact word to obtain n7 masks 131088 and 524467 (lexicographic unordered pairs; bit 1 from smaller to larger). Independent exact scan of their 64 possible contacts each found 22 strong cross-pairs with equal W but differing c_5. The displayed pair has c3=6 in both, c5=8 versus6, c7=2 in both, and H=41. Both are strong by direct reachability.

For arbitrary strong extension define C(T) by wrapping T in a directed triangle, replacing one vertex by T and keeping two singleton sites a,b: T→a→b→T. This is strong for any nonempty T, since vertices within T can reach each other via a,b. The congruence above preserves W across such a wrap.

Every cross directed simple cycle in C(T) contains a,b and exactly one directed path inside T (cannot use either external singleton twice). Consequently c3(C(T))=c3(T)+n and

c5(C(T))=c5(T)+sum_{|U|=3} H(T[U])=c5(T)+binom(n,3)+2 c3(T).

Thus equal c3 persists, and the exact difference in c5 remains unchanged. Converse and isomorphism preserve c5, so the pair cannot become either of those equivalences. Iterating the two-site strong wrap from n6 and n7 gives strong nonconverse, nonisomorphic, equal-W pairs at every order n>=6. At n<=5 the complete type vector follows from W, so the particular c5-difference cannot occur. This is a stronger physical propagation than ordered joins; it does not say that every pair has differing untyped independence polynomial.

Independent direct enumeration of all permutations on the initial and first wrapped boards gives:
- n=6: common a_r=[17,105,238,238,105,17], c3=4, c5=4/2.
- n=8: common a_r=[241,1591,6021,12307,12307,6021,1591,241], c3=10, c5=32/30.
- n=7: common a_r=[41,384,1215,1760,1215,384,41], c3=6, c5=8/6.
- n=9: common a_r=[753,6762,31368,83862,117390,83862,31368,6762,753], c3=13, c5=55/53.

Additional exact wrap formula retaining support size. Let J_T(v,x)=sum over odd-cycle packs x^(cycle count) v^(total support size), including empty pack. A cross cycle contains a,b and an odd number of core sites U; its directed path count H(T[U]) is the odd-cycle weighted expansion on U. Combining that pack with any independent pack outside U, every combined core packing F can allocate each cycle either to the spanning path expansion (weight2) or to the outside packing (weight x). The unused sites can independently be in U (weight v) or not. The odd-size condition is enforced by a parity filter because each cycle has odd size. The exact formula is therefore

J_C(T)(v,x) = J_T(v,x) + (x v^2/2)[(1+v)^n J_T(v/(1+v), x+2) - (1-v)^n J_T(v/(1-v), x-2)].

Interpret each expression after expanding as a polynomial; no pole at v=1. This gives a compact additional observer for untyped cycle-pack profiles under strong wraps even when W forgets exact cycle lengths. It does not assume independent internal paths, but uses the exact odd-cycle expansion.

## 3. Ternary profile-read budget

For d digits in {0,1,2}, shift inserts 0 at the left and discards the rightmost digit. Let profile_t be the three multiplicities after t shifts, including zeros. Observe profiles at times 0,1,...,t with t<=d. Then profile_{j+1}-profile_j = e_0 - e_(discarded digit) recovers the discarded digit exactly, including a lost zero (difference zero). The remaining unknown word of length d-t has a known multiplicity profile from profile_t after subtracting the t inserted zeros. Conversely no observation depends on its internal order. Thus the exact number of possible read transcripts is

3^t binom(d-t+2,2),

with fiber sizes exactly multinomial(d-t; remaining multiplicities). Recovering every input requires t>=d-1; a single later profile is not equivalent to keeping the history. In the transcript's d=3 clock, the possible transcript counts are 10,18,27 as t=0,1,2. This is a statement for the literal shifted digit carrier, and hence for the conjugate Frobenius difference on F3^d where applicable; it does not identify the additive groups of Z/3^d and F3^d or recover the positive-integer Collatz heights.

As requested by the corpus, these are separate exact compositional and information-preservation laws. They do not imply unrestricted Chan-Pak or Collatz.
