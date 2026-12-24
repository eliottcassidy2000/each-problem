# The 21-cell CRT slice can carry the Paley arcs, but only with named step labels

[Archive source](https://github.com/eliottcassidy2000/math/commit/a757bfbbfd7762b3a52615bde414203d767aeb23).

The odd residues modulo 42 have independent coordinates (r,u) modulo 3 and 7. There is a literal Paley arc dictionary: send (r,u) to u→u+2^r modulo 7, for r=0,1,2. Translation of u and doubling of both endpoints act on the chart by (r,u)→(r,u+a) and (r,u)→(r+1,2u), respectively. Thus translation and rotation of the step labels do not act as independent additions on the incidence graph: doubling acts on the translation coordinate as well.

Composable triples close exactly when their three steps sum to zero mod 7. With steps 1,2,4 the only possible unordered triple is {1,2,4}: the sum lies between 3 and 12, and only these distinct steps sum to 7. Up to cyclic rotation there are precisely two step orders; starting from each of seven vertices at the unique step-1 edge gives fourteen directed triangles. The translates of {1,2,4} and of its negative are the two disjoint seven-element families. A scalar read of a Hamilton count modulo 42 retains neither the endpoint names nor this incidence law. The construction gives an actual arc model for the seven-point Paley tournament, not for an arbitrary tournament on seven vertices.
