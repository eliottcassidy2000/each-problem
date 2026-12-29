# One below maximum: a single reverse-contact register suffices

Use the [maximal named-matching factorization](https://github.com/eliottcassidy2000/each-problem/commit/87d1b3d3d7c312977d0bac23fea764f6e52622a4) and its notation. For ν>=1 put r=ν−1. This note counts the skeletons for c_ν, with r internal excursions. A decorated template consists of a bipartite matching M of forward contacts A→B, and optionally one literal reverse contact y→x (y∈B,x∈A). Every shore run is a nonempty directed path, except optional pure prefix and suffix runs, which may be empty. Independent shore covers below are counts of disjoint paths spanning their respective shores, with the first and last vertices prescribed wherever the template has a named contact. If a run's two prescribed endpoints coincide the only allowed path is a singleton; if a vertex is prescribed in two different runs the cover count is zero. Write W(template)=the product of these two independent counts.

The simple row and the three locations for the surplus contact are:
```
Forward contacts     Template
r                    Pure-B optional prefix, r simple AB excursions, pure-A optional suffix.
r+1                  Prefix AB or BAB, r simple AB excursions, pure-A optional suffix.
r+1                  Pure-B optional prefix, r simple AB excursions, suffix AB or ABA.
r+1                  Pure-B optional prefix, r−1 simple AB excursions, one ABAB excursion, pure-A optional suffix.
```
More precisely the last three rows give five subtypes AB-prefix, BAB-prefix, AB-suffix, ABA-suffix, ABAB-excursion, in addition to the simple row. In the prefix or suffix case choose which matching edge is the exterior one; in an ABAB excursion choose an **ordered pair** of matching edges. The remaining edges each label one simple excursion. A BAB prefix, ABA suffix or ABAB excursion uses exactly one marked reverse arc to connect those two runs. For r=0 omit the ABAB case. There is no other interface condition. Then
```
c_ν = r! sum_templates W(template).
```
In the first row the sum is over size-r matchings and W is precisely the product of the top-case endpoint-cover functions with r labels. In the three corrected rows the matching has size ν; all additional bookkeeping is a distinguished edge/ordered pair, prefix/suffix/middle placement, and at most one reverse arc. This is an exact partition, not a complexity assertion about evaluating shore path covers.

Proof. Each internal excursion starts in A and ends in B, hence requires one forward A→B crossing. All forward contacts in a skeleton form a matching and thus number at most r+1. If exactly r, each such excursion has alternating run word AB and no exterior has a forward contact; the prefix must end B and suffix start A, so both exteriors are pure if nonempty. If there are r+1, the sole surplus forward contact is either squeezed into one internal excursion or placed in one exterior. A path of alternating shore runs starting in A and ending in B with two forward contacts has word ABAB. An exterior prefix ending in B with one forward contact has AB or BAB; an exterior suffix beginning in A has AB or ABA. These are all possibilities. Conversely each choice of actual arcs, shore covers, and an ordering of the r labelled excursions gives a unique skeleton. Excursions are distinguished by their matching contacts even when one is doubled, so their order contributes r! in every case.
