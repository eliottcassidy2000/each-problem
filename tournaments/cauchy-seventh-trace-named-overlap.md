# Seventh trace: exact triangle–quadrangle named repeat correction

Companion to [Transfer 209–211](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61). For any tournament let c7 count directed simple 7-cycles up to cyclic rotation; let o_(3,4,r) count pairs (directed triangle, directed quadrangle) with exactly r shared vertices (r=1,2,3). Then

    tr(A⁷) − 7c7 = 7(o_(3,4,1)+o_(3,4,2)+o_(3,4,3)).

This is a three-entry named overlap bank, with coefficient 7 on each entry, including maximal overlap. More strongly each repeated-support size 7−r contributes exactly 7 o_(3,4,r). No independence or regularity assumption.

Proof: any non-simple directed cyclic walk of length7 has at least one repeated vertex. No vertex appears three times because the three nonempty cyclic gaps would each have length at least3 in a tournament, hence require length≥9. Every repeated vertex occurs twice, with cyclic gaps 3 and4 (each ≥3). Cutting there yields one directed triangle and one directed quadrangle, both simple since a repeated vertex within a closed walk of length≤4 is impossible. Their common vertices are precisely the repeated vertices of the original word. Conversely concatenate a triangle and quadrangle at a distinguished common vertex, starting with the triangle, to obtain one cyclic 7-walk with a distinguished repeated vertex. These operations are inverse: the 3-step subwalk identifies the occurrence to cut at, so there is no factor two ambiguity. For each r, the cyclic words with r repeated vertices counted with one distinguished repeat are counted by r·o_(3,4,r); dividing both counts by r proves the cyclic-word law. Since 7 is prime and no loops, each cyclic word has 7 distinct rotations, proving the trace. This is an actual named incidence argument before forgetting the root.

This has an exact squarefree marked version: give vertex i variable x_i, let X=diag(x_i). In tr((XA)^7), each cyclic walk has monomial ∏_(i in support) x_i ·∏_(i repeated) x_i. The same distinguished-cut bijection shows

    tr((XA)^7) = 7 Σ_(C simple length7) x_C
                  +7 Σ_(triangle T,quadrangle Q intersecting) x_T x_Q,

as a polynomial over Z (the monomial repeats agree for every cut). Hence named overlap bank recovers not just the total repeat loss but its entire vertex monomial profile. Reducing x_i²=0 kills the extra term exactly; setting x_i=1 cannot recover it.

Roots: [literal incidence audit](https://github.com/eliottcassidy2000/math/blob/fa05c03cf1e6c0aaa48b15679fa46c150c64d5d4/07-reflections/what-survives-the-audit.md), [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), [named excess packing compiler](https://github.com/eliottcassidy2000/each-problem/commit/da8ff969be48efbc3878fc32052d465a5ff481bf). The peer's [squarefree determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151) likewise imposes no-repeat before specializing. At length8 additional decomposition types 3+5 and 4+4 can mix within a repeated word; one should not extrapolate the same unweighted overlap sum without a new multiplicity analysis. No Hamilton extremality claim.
