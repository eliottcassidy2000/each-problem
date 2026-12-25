# Qualification: the four-core allocation excludes the no-repeat branches

The [four-core allocation](https://github.com/eliottcassidy2000/each-problem/commit/7acd0326cfc19d5bddbe84b522dcb2c9791b2b72) has a scope correction. Its computed exclusions for \((4,3,2)\) and \((4,2,2,2)\) are valid **when each pair of menus jointly fails on at most one cut**. The opening unqualified exclusion is too strong. The [joint-failure bank](https://github.com/eliottcassidy2000/each-problem/commit/0e6738c666d01bb36cf8d0df923f2a137df39b70) forbids multiplicity two but allows three and four. This is distinct from the earlier \((4,4)\) exclusion, where two nonsingleton cuts cannot give three joint failures.

Here is the exact residual structure for the two affected profiles. There is at most one repeatedly failing pair. For \((4,3,2)\) it has to occur in all three nonsingleton cuts, so it lies in the primary four-cut \(U\). For \((4,2,2,2)\), a repeated pair uses at least two of the three secondary cuts, each of which contains only two menus. Hence two different repeated pairs are impossible. If the repeated pair is not wholly in \(U\), all three secondary cuts have exactly this same menu pair. Removing one outside menu from that pair gives seven mutually clean outside menus (remove its outside member if it meets \(U\)). This puts the four-core in the seven-chart bank and excludes the first six charts using the six-clean test. In chart seven all four \(U\) supports are the six L sites. If both repeated menus are outside \(U\), each has just one R site since it is F0 against every \(U\) member. Their union then has size at most eight, whereas F3 requires nine. If exactly one belongs to \(U\), the other menu has F3 against that member and F0 against each other \(U\) member, impossible for identical supports. Thus the only repeat branches left have their repeated pair inside \(U\).

For those branches orient the primary shores so that each \(U\) menu has at least two L edges. To justify this, remove the single repeat edge from the F1 graph of \(U\); it remains connected. On every F1 edge, the sum of the two L edge counts is \(0,1,5\) or \(6\), so an L count at most one cannot be paired with a count at least two. No two menus with L count two can be joined by F1. The repeated pair must therefore be the only two menus with L count two: if it had at most one R edge in total, an F3 or F4 union would exceed the available support sizes on L after allocating the possible R component, as is seen directly from the component bank below. The other two menus are pure L. The repeat pair's R edges and its L union have exactly the following component shapes:
\[
\begin{array}{c|c|c}
F & R & L\\\hline
3 &(2,2)&(5)\\
3 &(3)&(3,3)\\
4 &(3)&(5)\\
4 &(3)&(4,2)\\
4 &(2,2)&(4,2).
\end{array}
\]
This table is obtained by removing the named R component partition from the F3/F4 bank and retaining those residual partitions with at most six L sites and four distinct L edges. For example an R singleton edge leaves at least seven required L sites at either F3 or F4. When R has two adjacent edges it uses exactly three sites; two disjoint edges use four sites.

Thus the checked no-repeat allocation is reusable, and the remaining four-menu work reduces to one kind of four-core with two mixed fragments and the five component rows above, not the previous seven charts. The two concentrated no-four profiles also remain. There is no unconditional Erdős #151 implication.
