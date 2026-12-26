# The first Farey quadruple window, with exact overlap lengths

Let \(s\ge1\) and \(M>4s\) be integers. Draw the closed circular arc of radius \(\eta/q\) at every reduced fraction with denominator \(q\le M\), with \(\eta=1/(M-s)\). There is no fivefold overlap. Up to integral translation and reflection after lifting around an overlap point, the fourfold overlaps are in one-to-one correspondence with
\[
1\le a\le s,\qquad M-s-a\le c\le M-2a,\qquad (a,c)=1.
\]
For a pair \((a,c)\), choose endpoint vectors \(U=(a,A)\) and \(V=(c,C)\) of oriented determinant one. The four centers are represented by \(U,V,V+U,V+2U\). Their overlap length is \(2[\eta(c+a)-1]/[c(c+2a)]\). Thus the first fourfold contact is at \(1/(M-1)\), unique up to translation and reflection, and there is no fivefold contact at or below \(1/(M-\lfloor(M-1)/4\rfloor)\). These are statements about primitive center arcs, not unrestricted runner coverage.

## Proof
A set of arcs with common point has a single nearby linear lift, since \(\eta\le1/4\). For outer denominators \(a,c\) and determinant \(w\), overlap implies \(a+c\ge w(M-s)\), so \(w\le2\). Any interior denominator \(b\), with positive consecutive determinants \(u,v\), satisfies \(bw=cu+av\); see the [first triple seam](https://github.com/eliottcassidy2000/each-problem/commit/33d64acb391c5beb20c4b81c0d42267cdf685a77).

If \(w=2\), both outer denominators are at least \(M-2s\). If \(u+v\ge3\), then \(cu+av\ge (2M-2s)+(M-2s)>2M\), impossible. Thus \(u=v=1\), and there is at most one interior fraction. With four or more centers we must have \(w=1\). Reflect so \(a\le c\). Every interior vector is a positive integral combination of \(U,V\), since they are a unimodular basis. Having a second interior fraction forces \(a+c+a\le M\), hence \(a\le s\), and \(c\ge M-2s>M/2\). So every interior has the form \(V+kU\). The determinant of \(V\) and \(V+kU\) has magnitude \(k\); overlap forces \(k\le2\), since \(3(M-s)>2M\). Exactly two interiors then means \(k=1,2\). Existence with the denominator cap and the outer-pair condition are exactly the inequalities in the statement. Conversely the determinant-two pair \(V,V+2U\) requires precisely the same threshold \(1/(c+a)\) as \(U,V\); all other pairs require no more. Intervals have a common point by pairwise intersection. Determinant one fixes \((A,C)\) up to simultaneous integral translation.

For the length, place \(U\) at coordinate zero. The three other centers are \(1/[a(c+ka)]\), \(k=0,1,2\). Their maximal left end is at \(k=0\), and minimal right end at \(k=2\). At or above \(1/(c+a)\) these are also the extremes after including the \(U\) arc. Subtraction gives the stated formula. The first threshold follows by taking \(s=1\) and checking the required equality for the unique pair \(a=1,c=M-2\).

## Replay
An exact rational sweep checked all 288 pairs \(5\le M\le50,\ 1\le s<M/4\). For each coprime center \(u/q\), sort event fractions \([u(M-s)\pm1]/[q(M-s)]\) by integer cross multiplication, with starts preceding ends. Include neighboring lifts at the circular seam. The maximum multiplicity is four in every chart, and the distinct \((a,c)\) from active quadruples equal the coprime count above. The closed-arc convention records a point contact as a genuine overlap.
