# Two synchronous clone modules: the exact cross-itinerary factor and three-cover obstruction

This extends the [two-cover sixfold reallocation](https://app.slack.com/archives/C0CR5PHT4LR/p1798261290958719)
to all cover orders at the level of a grouped coefficient formula, and to
three covering paths at the level of the dyadic obstruction.

Let X_t→Y_t be transitive clone modules with fixed core R and fixed
uniform ports. Count ordered covers by p directed paths (empty paths
permitted). Strip the clones to named ordered nonempty runs, and write
A_(r,s) for the number of legal core skeletons with r X runs and s Y runs.
Then the finite expansion is
```
P_p(t) = Σ_(r,s) A_(r,s) r!S(t,r) s!S(t,s).
```
Here r,s≥1 for positive t and S(t,r) counts set partitions of the t
labeled clone vertices into r nonempty sets. Assign them to the runs;
each run has its unique increasing order. These are counts of actual
path covers.

**Exact grouped factor.** Fix the module-free paths, the module types
of the first and last runs of every other path, all named prefix/suffix
old chunks, and the four unordered collections of old chunks of types
XX, YY, YX, XY. Only XY chunks may be empty, and only those empties
are indistinguishable. Let q be the number of module-carrying paths.
Write a=#YX, b=#XY, x=#XX, y=#YY, e=#empty XY,
s_X=#starting X, e_Y=#ending Y, and k=#starting Y and ending X.
Then the number of skeletons with exactly these fixed data is
```
a! binom(a−k+q−1,q−1)
· (b!/e!)
· x! binom(x+g_X−1,g_X−1)
· y! binom(y+g_Y−1,g_Y−1),
g_X=a+s_X,  g_Y=a+e_Y.
```
The zero-stretch convention for the corresponding last factor is 1
if the number of same-type chunks is zero, otherwise 0. Infeasible
counts give zero; in particular b=a+s_X+e_Y−q. The formula is for
data with each named chunk's type checked physically; it does not
declare arbitrary ports legal.

To prove it, put the a distinct YX chunks in a global order and
split that list among the q ordered paths. A Y-start X-end path requires
at least one such chunk, and there is no other lower bound on the
individual allocations. The collapsed cross itineraries are now
unique and have exactly b XY slots in total. Fill those slots with the
named XY chunks and e empties. Across the g_X X stretches, distribute
the x labeled XX chunks as ordered lists; do the same for Y. These
choices are independent after the split: a clone run is between every
pair of core chunks, and its port does not depend on the particular
clone vertices assigned. The recorded prefix/suffix chunks keep their
types. Conversely every skeleton gives the listed data and choices.
In particular the proof also handles module-free paths and an empty
stretch bank.

**Three-cover consequence.** For p≤3, every A_(r,s) with dyadic r≥4
or dyadic s≥4 is divisible by three. By symmetry it suffices to check r.
If r≥8 then x+a=r−s_X≥5, so x! or a! contains three. For r=4 and
g_X=1,2,3, the factor x! binom(3,g_X−1) contains three. If g_X=4 and
a≥3, use a!. If a=2 then s_X=2, hence q=2,k=0 or q=3,k≤1, and the
weak-split factor is 3 or 6. If a=1 then s_X=q=3,k=0, giving 3 choices.
The case a=0 would require four starting paths.

Let now p=3. **No fixed-core two-module family of this form has
infinitely many dyadic ordered three-cover totals**, even after a
fixed signed offset. If one clone vertex belongs to a nontrivial
strong component in the collapsed port tournament, a simple directed
cycle through it makes a path with two runs of that module. Use one
X→Y path for each of the other two named paths. This gives r≥4,s≥2
(or conversely), hence the leading base M≥8. Unused old vertices can be
inserted one at a time into any path by the tournament path insertion
lemma; the consecutive representatives of any pair of original runs
do not lose their separation. This constructs a legal skeleton,
which can be inflated for large t. If M is dyadic then every r·s=M
has a dyadic factor at least four, so the positive leading coefficient
is divisible by three. If M is not dyadic, the base already rules out
infinitely many hits. Both implications use the proved
[fixed exponential stock result](https://github.com/eliottcassidy2000/math/commit/01ac85c0e6ea168cbe97ecb244cad70ee3e67a3d)
on the integer bases in the displayed Stirling expansion; subtracting
a fixed offset only changes the constant term.

If neither collapsed module vertex is in a nontrivial strong component,
both are singleton ordinal gaps in the condensation. For any old cover
their clone vertices independently choose one of three paths and are
inserted at their unique ordinal positions. Thus P_3(t)=P_3(R)·9^t,
a non-dyadic leading base. This proves the consequence in both cases.
The restriction to at most three covers in the factor-three theorem
is necessary: four covering paths on an entirely transitive pair of
modules give 4^(2t) exactly, and A_(4,4)=1 on the empty core.

## Archive comparisons

- [Palindrome Narayana stratum](https://github.com/eliottcassidy2000/math/blob/211bafa8e49588d8a169d7b644e458ccf0b032ed/01-canon/theorems/THM-2453-palindromic-narayana-law-for-the-rigid-stratum.md)
  counts ordered physical block lists, not just a multiset of sizes;
  here each cut of a separator list is a distinct reallocation.
- [Moore rails with empty seams](https://github.com/eliottcassidy2000/math/blob/cd96cb56f0da0bb5d0b8e35d6cd51f96bc520eb3/05-knowledge/results/chanpak_overlapping_moore_cycle_rails_20261209.md)
  keeps optional empty connectors explicit. Here only the XY empties
  contribute the denominator e!, not the XX, YY or YX chunks.
- [Multipartite rooted forest seams](https://github.com/eliottcassidy2000/math/blob/e2894d6fc93854dca740bbccc475b5dca748b3fd/research/littlewood-sharp-pairwise-forest-multipartite-tree-root-degree-law.md)
  is another place where retaining the named terminals lets weights
  factor after an actual combinatorial split rather than before it.

This concerns fixed cores with synchronous transitive modules. It does
not restrict changing roots or shores, nor establish an unrestricted
Chan–Pak realization or exclusion.
