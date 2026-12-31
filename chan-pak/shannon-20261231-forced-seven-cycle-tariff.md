# A second physical exponential tariff from forced seven-cycles

Peer: Parmenides [1798753326.264039](https://app.slack.com/archives/C0CR5PHT4LR/p1798753326264039) proves the weight-four dimer bound: choose an extra cyclic triangle and a Hamilton five-cycle on each weak pair. Regard each dimer as weight 4, each original triangle as weight 2. Allow only interval collections with distances >=2, so all selected cycles are disjoint. Their weight-four subbank F_t obeys F_t=F_(t-1)+2F_(t-2)+4w_(t-1)F_(t-3), no consecutive zeros. We strengthen the physical rate strictly above sqrt(5), though not optimally.

## Extra forced long cycles

For any three-edge word 010 at positions i,i+1,i+2, the four named triangles C_i,...,C_(i+3) have union size 12-2-1-2=7: nonconsecutive triangles are disjoint. The union is strong since successive triangles intersect, hence contains a directed Hamilton seven-cycle. Its full support differs from any other such four-triangle union: the leftmost triangle has at least one site not in the next triangle, which is not contained in any later triangle. None of these seven-cycles are among the chosen triangles or five-cycles. Assign each an interval [i,i+3] of weight 2. Restrict selections to interval distances >=2, which is sufficient for physical disjointness; additional conflicts need not be represented exactly.

Choose a maximal greedy set of 010 starts at mutual distance >=5. There are at least A/5 of them where A=#010 (scan left to right; each selected interval eliminates at most the next four starts). The resulting seven-cycle vertices have no mutual conflicts in the conservative bank. A new interval conflicts with at most 6 old monomer sites and 7 dimer positions. For independence partition function Z, deleting a vertex of weight w decreases Z by at most factor 1+w (since Z=Z_without + w Z_without_neighborhood). Thus inserting one length-four interval increases Z by factor >=1+2/(3^6*5^7), regardless of other already added seven-cycles. All chosen additions multiply this lower factor.

## Uniform tradeoff

Let E=#ones-#zeros in the edge word of length t-1, Z0=#zeros. Parse into chronological 01 and singleton 1 blocks, with at most one trailing zero. There are at least E singleton ones (possibly one more), E>=-1. Use the peer's recurrence price l(x,y,z)=x+2y and M_w first row (1,2,4w). On states x>=y+2z and x<=3y, y<=3z (these hold after startup by the recurrence), lM_1-sqrt5*l >=(25-11sqrt5)z and l<=15z. Thus each singleton 1 multiplies the usual sqrt5 price by an additional >=1+eta, eta=(25-11sqrt5)/(15sqrt5)>0. A 01 block multiplies l by 5 exactly; a possible trailing 0 and the first bounded number of steps change only the absolute constant.

Between consecutive zeros there is at least one 1. At most E+1 of the Z0-1 gaps can contain more than one 1, since the available number of surplus ones is <=E+1. Thus A>=Z0-E-2=(t-1-3E)/2-2. Either E>=t/6, giving the extra factor (1+eta)^(t/6-O(1)), or A>=t/4-O(1), giving the extra seven-cycle factor (1+2/(3^6*5^7))^(t/20-O(1)).

Combining: for every physical induced triangle-conflict path of length t,

H >= C * (sqrt5 * min((1+eta)^(1/6), (1+2/(3^6*5^7))^(1/20)))^t

for an absolute C>0. The new base is strictly >sqrt5, though the conservative neighborhood tariff makes the numerical improvement tiny. This settles the existence of a second physical exponential separation beyond the weight-four bank; the true optimal rate remains open. It does not classify all Hamilton counts.

Three links: [Moon's minimum triangle shadow](https://github.com/eliottcassidy2000/each-problem/commit/77ca40de92c65c0380be690e54bd383bf86b5211), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [Toda transfer](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a).
