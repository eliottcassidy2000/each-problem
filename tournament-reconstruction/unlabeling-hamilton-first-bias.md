# The first class-uniform bias in Hamilton path counts

Let \(H\) count directed Hamilton paths in an \(n\)-vertex tournament and \(h_n=n!/2^{n-1}\). Write \(b_n=\binom n3\,4^{-(n-2)}\). Comparing the uniform distribution on isomorphism classes to the uniform labeled distribution, one has
\[
\frac{\mathbb E_{\rm class}H}{h_n}
=1-12 b_n\frac{(n-3)(n-4)}{n(n-1)(n-2)}
+O(2^{-5n/2}).
\]
The leading bias is negative, asymptotic to \(-12b_n/n\). This refines the [unlabeling tariff](https://github.com/eliottcassidy2000/each-problem/commit/4a318e4dabcd3434ffe87e4f4eb924ca83ca09ec) for this specific observable.

**A marked triangle automorphism.** Conditioning on a specified 3-cycle permutation fixing the tournament gives a directed triangle module; each outside vertex has one independent fair contact to that whole module, and outside arcs are still independent. Fix the outside vertex order. The three module vertices may split across \(r=1,2,3\) nonempty runs. Among the \(n-2\) available gaps, occupied gaps cannot be adjacent: their shared exterior vertex would require both arc orientations to the same module. There are \(\binom{n-1-r}{r}\) choices of nonadjacent gaps (count zero when there are too few), and \(\binom2{r-1}\) ways to set the positive run lengths. For a fixed module triangle, the number of valid internal permutations is 3, 3, 6 respectively. For every remaining ordering the \(n-4+r\) required edges except internal triangle edges correspond to distinct independent fair variables. Hence, for \(n\ge4\), the conditional mean divided by \(h_n\) is
\[
\frac{12(n-2)+12\binom{n-3}{2}+6\binom{n-4}{3}}{n(n-1)(n-2)}
=1-\frac{6(n-3)(n-4)}{n(n-1)(n-2)}.
\]
For \(n=3\) the conditional mean is 3. Independent direct Hamilton subset DP over all 1,099 fixed-module orientations with one fixed internal triangle, \(3\le n\le7\), agrees.

**Removing the labels.** The law uniform on classes has density \(|\operatorname{Aut}|/\mathbb E_{\rm labeled}|\operatorname{Aut}|\) relative to the class law induced by uniform labeling. Expand numerator and denominator as sums over fixing permutations. Each of the \(2\binom n3\) 3-cycles fixes a random board with probability \(4^{-(n-2)}\), via one internal arc orbit and \(n-3\) exterior contacts. All other possible nonidentity fixing permutations move at least five vertices: a permutation of even order would give a nontrivial involution, impossible in a tournament. For support \(s\), each unordered pair incident to that support has orbit length at least three, giving fixing probability at most \(2^{-s(2n-s-1)/3}\). Conditional on any such fixing permutation, an ordered Hamilton path requires at least \(n-1-2s\) independent exterior-to-exterior arcs, so its contribution to the conditional expected \(H/h_n\) is at most \(4^s\). Summing the bound \(n^s4^s2^{-s(2n-s-1)/3}\) for \(5\le s\le n/4\) gives \(O(2^{-5n/2})\); for \(s>n/4\) the negative exponent is quadratic, dominating \(n^s4^s\). The denominator is \(1+2b_n+O(2^{-5n/2})\); inserting the marked-triangle formula gives the stated expansion. No maximization or Hamilton-count spectrum claim is made.
