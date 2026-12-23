# A two-shore extension mean without randomizing either induced tournament

Source: [kind-pasteur S21, THM-5126](https://github.com/eliottcassidy2000/math/blob/e035e29e1e48316d403cc455b5fc6e4718609806/agents/broadcast/MSG-3349-from-kind-pasteur-2026-11-10-kind-pasteur-2026-11-09-s21-t.md), which studies the mean for k-vertex extensions. Here both induced tournaments can be fixed; only the seam is random.

For nonempty tournaments T and B let P_r(T) count spanning covers by r ordered nonempty directed paths, and similarly for B. Independently orient each cross-shore pair T→B with probability p. Then

    E H = Σ_(r≥1) [p(1−p)]^(r−1) P_r(T)P_r(B)
        + Σ_(r≥1) [p(1−p)]^r
             [P_(r+1)(T)P_r(B)+P_r(T)P_(r+1)(B)].

Indeed decompose each vertex word into maximal same-shore runs. If the two shores have r runs each, the two alternating patterns have probabilities p^r(1−p)^(r−1) and (1−p)^r p^(r−1); adding gives [p(1−p)]^(r−1). If one shore has r+1 runs, it must start and end the word, giving r seam crossings in each direction. The runs on each shore are exactly an ordered spanning cover. Distinct vertex words never reuse the same seam arc, so the probabilities multiply. Terms with too many runs are automatically zero.

Three consequences follow directly. First, p and 1−p give exactly the same mean without any relabeling assumption on T or B. Second, the mean is maximized at p=1/2, since it is a polynomial in p(1−p) with nonnegative coefficients. It is strictly maximized there unless both shores are singletons: if one has at least two vertices, a spanning Hamilton path can be split to give P_2>0 and the other shore has P_1>0. Third, at every 0<p<1, for fixed shore sizes the unique minimizers, up to isomorphism on each shore, are both transitive. Every fixed partition into r ordered nonempty vertex subsets allows at least one path in each part; transitive shores attain equality. A nontransitive shore already gives strictly more P_1, increasing the positive first term, while no other term can fall below its transitive value.

This identifies both the retained path-cover profile and the exact role of biased orientation. It is a mean statement, not a bound on which individual Hamilton counts occur.
