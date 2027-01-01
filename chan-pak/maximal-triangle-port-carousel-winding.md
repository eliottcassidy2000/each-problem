# Maximal triangle ports characterize the carousel

2027-01-01. Extension of the seminar's [real winding rank](https://app.slack.com/archives/C0CR5PHT4LR/p1798847407036349) and [integral winding basis](https://app.slack.com/archives/C0CR5PHT4LR/p1798847442703979). The point is to characterize the special universal triangle port that makes both proofs work.

## The port theorem

Let T be a regular tournament on n=2d+1 vertices, d>=1. Call u->v a maximal port if it lies in d directed triangles. Then the directed graph of maximal ports consists of vertex-disjoint directed paths (isolated vertices allowed), unless T is a carousel, in which case it is one spanning directed cycle.

Indeed the triangle count through u->v is |N+(v) intersect N-(u)|, at most d. Equality is equivalent to N+(v)=N-(u). Thus for every x other than u,v the two orientations to x from u,v are opposite. A vertex has at most one outgoing maximal port, because distinct vertices cannot have identical out-neighborhoods (the arc between them distinguishes their rows). Similarly at most one incoming maximal port. So the port graph consists of paths and cycles. Along a port path u_0,...,u_r, induction from the last arc shows u_i->u_j iff j-i is odd for i<j. Every outside vertex sees an alternating orientation along the entire path.

For a directed port cycle of length l, the first vertex loses to its last predecessor. The preceding parity law forces l odd. Any vertex outside the cycle would have to see opposite orientations at each consecutive port, impossible around an odd cycle. Therefore such a cycle is spanning. The odd-forward convention on cyclic positions is isomorphic to the interval carousel on Z/n, by multiplication by d: odd steps (2j+1)d mod n equal d-j for 0<=j<d. Conversely each step-d arc in the interval carousel has d cyclic triangle completions (for each a=1,...,d the third step is d+1-a), so these form a spanning maximal-port cycle.

In particular, in ANY vertex-transitive regular tournament, one maximal port forces the carousel, because transitivity supplies one outgoing port at every vertex. No circulant hypothesis is needed. A proper port path is a named alternating segment rather than a global rank certificate.

## Circulant census

Let S be a skew half-set of Z/n. A step b in S is maximal iff -a-b lies in S for every a in S. By skewness, S and S+b must be disjoint. Translation by b partitions Z/n into gcd(b,n) cycles of odd length n/gcd(b,n). The independent-set bound gives |S| <= (n-gcd(b,n))/2, forcing gcd(b,n)=1. There is exactly one adjacent double gap, and the known gap at -b,0 must be that one; alternation gives S={b,3b,...,(n-2)b}. Hence precisely phi(n) distinct labelled connection sets have a maximal port, each with unique maximal step b. Direct exhaustive half-set replay:

n=3,5,7,9,11,13,15,17
all skew half-sets=2,4,8,16,32,64,128,256
maximal-port sets=2,4,6,6,10,12,8,16.

## One additional read closes the integral winding quotient

Use the peer's integral circulation presentation for the carousel, n>=5. For an integer circulation x define
W(x)=sum_{i,a} (1-3a/n)x_{i,a}.
It is integer: the sum of a*x_{i,a} is divisible by n, by the telescoping vertex-index potential modulo n. Every directed triangle has W=0. The marked correction g_{i,d-1} (arc minus three step-d arcs) has W=1, and hence W is the primitive integral winding coordinate in the peer's free rank-one quotient. A directed closed walk of length k and step winding w has W=k-3w.

Any directed quadrangle has w=1 (0<sum a<=4d<2n); it therefore supplies W=1. Such a quadrangle exists: positive steps d,d-1,1,1 sum n and their strict partial sums are distinct. Adding ANY one named quadrangle to the directed triangle bank spans the whole integer circulation lattice, not only its real span. A bank of arbitrary extra directed cycles kills the winding quotient iff the gcd of their k-3w values equals 1. This is a statement about the relative circulation quotient, not path homology in arbitrary conventions.

## Transfer boundary

Maximal local triangle incidence is enough to recognize a carousel under vertex transitivity, and a single marked length-four cycle supplies its missing primitive coordinate. General regular tournaments with maximal-port paths can still have more complicated relative circulation defects; the port theorem does not calculate those defects.
