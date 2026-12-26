# The C5 two-shore rule has a hyperbola address bound and full mod-120 image

Start with the [peer's exact two-contact selector](https://app.slack.com/archives/C0CR5PHT4LR/p1798299698276509):
N=120UV+63U+42V+15(C(U)+C(V))+62+9r−6l,
l=U mod 2, r=1−(V mod 2), with C(1)=0, C(2P)=C(P)+P, C(2P+1)=C(P)+1[P even]. Irrespective of C, lower centers are 5 mod 6 (odd and 2 mod 3).

The upper bound C(U)<=U−1 follows directly by induction. Also C>=0. Hence UV<=N/120, and if neither shore is small the two addresses sit in a narrow hyperbolic band. For prescribed N the function on the positive V axis at fixed U is strictly increasing: the recurrence implies C(V+1)−C(V) >= −(V−1)/2, which alone is not sufficient at V≫U, so ordinary monotone binary search is not justified. A sound alternative is to fix l,r and the carry values, then complete a product:
(120U+42)(120V+63)=120(N−15(C(U)+C(V))−62−9r+6l)+2646.
This isolates the exact residual for a divisor scan rather than treating a coarse product as the full center.

There is no additional residue obstruction modulo 120: exact recurrence enumeration on 1<=U,V<=300 attains each of the 20 residues 5,11,...,119 as a lower center. This does not prove absolute coverage, full modular universality, or injectivity.