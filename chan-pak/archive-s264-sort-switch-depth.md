# S264: exact 3-adic location test for rooted sorting switches

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session264_constructive_20261111/fusion/PROOF.md)

Take the archived two six-vertex fusion factors A,B. Their deletion count is h=9, deletion two-cover count Q=84, and the marked offsets (β,γ)=(U−h,V−h) are (43,32) for A, (41,34) for B. Let L,R be words in these factors of lengths l,r, and let Δ be H(L⋆A⋆B⋆R)−H(L⋆B⋆A⋆R)>0.

**Theorem.** If l≠r then v₃(Δ)=l+r+min(l,r). If l=r=s>0 then v₃(Δ)≥3s, with equality iff the first factor of L differs from the last factor of R. For l=r=0 the valuation is 1. Thus for any fixed word length greater than two an off-center swap and a central swap occupy disjoint valuation ranges. Among off-center swaps the valuation reads the distance to the closer end exactly.

**Proof.** In the source's fusion matrix, the (1,2) entry X(L)=U_L−h_L is Σ_(i=1)^l 9^(i−1) β_i 84^(l−i). Its first term has the unique smallest valuation l−1 for l>0. Dually Y(R)=V_R−h_R has its unique lowest-valuation term 84^(r−1)γ_r. The exact switch law gives Δ=150[9^(l+r)+9^r X(L)+9^l Y(R)]. Off center the nonempty longer flank produces the unique lowest valuation l+r+min(l,r)−1 in brackets, also when the shorter flank is empty. Add v₃(150)=1. At symmetry the two lowest-level digits are proportional to β_1+γ_r, which is 75 for identical outside labels, 77 or 73 for opposite labels. The 9^(2s) term cannot affect that first digit. For higher symmetric valuations, compute the exact one-dimensional carry:
  
  Δ/(150·3^(3s−1)) = 3^(s+1) + Σ_(i=1)^s 3^(i−1)28^(s−i)(β_i+γ_(s+1−i)).

Each summed digit is 73,75,77. Thus no rooted path recount is needed at any depth. These valuations depend on ordered outer marks, not the unmarked path-cover profile, mirroring the marked step-13 wheel ambiguity. The proof is confined to the two fixed fusion factors; it neither implies arbitrary target coverage nor distinguishes two swaps at mirror positions when their valuations agree.
