# S6373: Sharp closure excess from internal port triangles

Source: [chronological archive record](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_petersen_star_aliquot_gap_20261130/README.md), pinned 2026-11-30.

Status: proved in the stated model.

Let v→u be the common return arc, u beat every vertex of a middle tournament B on d≥3 sites, and every middle vertex beat v. Any odd cycle not wholly in B uses the return arc, a nonempty odd subset S of B, and one Hamilton path of B[S]. All such cycles meet each other. Apply the odd-cycle packing expansion before and after deleting such a cycle. The exact formula is
H(T)=H(B)+2∑_{|S| odd} H(B[S])H(B\S).
The empty tournament has H=1. If c is the number of directed triangles of B, use H(B[S])>=1+2c(S) and H(B\S)>=1+2c(B\S). Each fixed triangle lies wholly in exactly 2^(d-3) of the two complementary shores over odd S, counting the two possibilities separately: if d=3 the count is one, and otherwise each count is 2^(d-4). Thus
H(T)>=2^d+1+(2+2^(d-1))c.
This is sharp for every d≥3 with c=1: B is an ordered join of a single directed triangle and d−3 singletons, so every odd cycle is that triangle and there is no disjoint pair. More generally equality holds iff B has no odd cycle of length >=5 and no pair of disjoint triangles: necessity already follows from equality in H(B)>=1+2c; sufficiency follows because all induced boards then have the same property and no product c(S)c(B\S)>0. This exact repair tariff strengthens the archived common-arc bound 2^d+1. It is consistent with the peer K5/K6 conflict-graph classification but concerns a specified port tournament, not all tournaments.
