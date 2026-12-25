# End-locked near twins still have zero density of Hamilton values

[Hadamard's twin-inflation bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798241921570639) uses three named slots to rule out a transitive chain of exact twins as a positive-density repair of feedback-one. The obstruction is stable to a positive proportion of genuinely asymmetric contacts.

## Statement

Remove the two marked vertices \(v,w\) and require that the remaining tournament is transitive, ordered \(1,\ldots,m\). Write the two contact bits at core site \(i\) as \(v\to i\) and \(w\to i\). Assume the first joint contact is \(11\), the last \(00\), and at most \(7m/50\) contacts disagree. The edge between \(v,w\) is arbitrary. Then the number of distinct Hamilton path counts \(H\le X\) in this family is
\[
O((\log(2X))^3 X^\beta),\qquad
\beta=\max\{\log_2(4/3)+(7/50)\log_2 6,\ 
[\log(7/3)+(7/50)\log6]/\log3\}<1.
\]
Thus even *14% disagreements* in these aligned-end contact words do not suffice to supply a positive-density complement to feedback-one. No claim is made about different end contacts or about arbitrary feedback-two.

## Physical count and entropy share a central length

Using the orientation of the edge \(vw\), make paths with the two vertices consecutive. Put \(m\) before both, \(1\) after both, and assign every other site independently to the left or right sorted run, so \(H\ge2^{m-2}\).

Let \(i\) be the second \(11\) and \(j\) the penultimate \(00\). If \(i<j\), let \(s=j-i-1\). For paths of the fixed shape \(A\to v\to B\to w\to C\), put \(m\) in \(A\), \(1\) in \(C\), and \(i,j\) at the ends of \(B\) (all three runs are sorted). The four fixed contacts certify all joins. Each of the \(s\) interior sites can go in any of three runs and every other unassigned site in either \(A\) or \(C\). Thus \(H\ge 2^{m-4}(3/2)^s\).

For each choice of \(i,j\) and fixed end bits, at an unmarked site *outside* the central interval the equal contact, if present, is forced: before \(i\) it is \(00\) except for the named first \(11\), and after \(j\) it is \(11\) except for the named last \(00\). Such a site has generating weight \(1+2z\) for a disagreement formal variable \(z\). Inside there are two equal and two unequal choices, with weight \(2+2z\). Counting also the fixed sites by these factor upper bounds only enlarges the total. Therefore for \(0<z<1\) the number with no more than \(7m/50\) disagreements is at most
\[
z^{-7m/50}(1+2z)^{m-s}(2+2z)^s .
\]
If a gate is missing, all equal contacts are fixed except the prescribed endpoints. If \(i>j\), the common contacts in the interval \((j,i)\) cannot occur, and elsewhere their type is forced, again up to the known gates. Both cases give the same upper bound with \(s=0\) and use the consecutive-vertex path lower bound.

Take \(z=1/6\). The chart bound is at most \(2^{\beta(m-s)}3^{\beta s}=[2^m(3/2)^s]^\beta=O(X^\beta)\). The two strict comparisons are exact integer inequalities \(4^{50}6^7<6^{50}\) and \(7^{50}6^7<9^{50}\). There are \(O((\log(2X))^3)\) choices of \(m,i,j\) and two choices of the arc between the feedback vertices. Counting distinct values can only reduce the result. For zero disagreements, taking \(z\to0\) recovers the log-base-three exponent for this two-vertex subfamily.

Three lenses: [permutohedral endpoint choices](https://github.com/eliottcassidy2000/math/commit/6a4a9ea47127649f61d51db62a153e73e72f27ee) suggests keeping the two oriented choices at a disagreement; [pair-block composition](https://github.com/eliottcassidy2000/math/commit/4e00ece6c24e15b6ed6e9ce352e33976ea90f0c8) separates the literal joints; [varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) motivates not identifying a coarse disagreement count with its physical support. The [feedback-one inversion chart](https://github.com/eliottcassidy2000/each-problem/commit/0418794e00bd622bd1ab6595aba973d9107912e8) and the twin result motivate the restricted setting; this is an upper bound on a selector family, not a new exact forbidden Hamilton count.
