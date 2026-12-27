# A two-word factor selector for strong one-tie Hamilton counts

Every H for which 2H-1 is composite is the exact number of Hamilton paths of a strongly connected orientation of a complete graph with one edge missing. The construction has at most floor(log2(2H-1))+3 vertices given the two odd factors. This is a relaxed one-tie realization, not an ordinary tournament realization or a classification of the remaining H.

## Board and count

Put an ordered prefix P, two tied sites a,b, and an ordered suffix Q in this order. All indicated chain relations are forward except that a,b have no edge between them. Add one apex v. Orient b->v->a. Make the outgoing incidences from v to the prefix encode an integer x>=1 in ordinary binary, most significant bit first and with no leading zero. Make the incoming incidences from the suffix to v encode an integer J>=1 in reverse binary order: a suffix position j (zero-based in chain order) points to v if the 2^j bit of J is one. Use no trailing zero at the most significant end. Thus v reaches the first prefix vertex and the last suffix vertex reaches v; chain reachability gives strong connectivity, including both tied sites.

Remove v from a Hamilton word, leaving its before and after runs, both increasing. Since a,b are tied and consecutive in the chain, they must occupy different runs. The prefix subset after v is either nonempty, in which case its first site must be an outneighbor of v, or empty. There are exactly x valid nonempty subsets, by the leading binary encoding. Independently, the suffix subset before v is any nonempty subset whose last site points to v, with exactly J choices by the reverse-digit encoding. An empty suffix subset is also permitted if the tied terminal before v is b, but not if it is a.

For a nonempty prefix subset after v, the total tail choices are J+(J+1)=2J+1. When that prefix subset is empty, the first site after v is its tied terminal, so that terminal must be a. This leaves J+1 choices. Hence
    H=(2J+1)x+J+1,
    2H-1=(2J+1)(2x+1).
Every composite odd 2H-1 can be split into two factors at least three, giving J,x>=1. For a positive integer x the number of binary digits is <=log2(2x+1); the same applies to J. This proves the size bound.

For comparison, with both ties pointing to v the formula is 2(J+1)x, and with v pointing to both ties it is 2J(x+1). The one-way asymmetric contacts are exactly what give the shifted product. No assertion is made that completing the tie preserves the value: the two completions create extra Hamilton words in general.
