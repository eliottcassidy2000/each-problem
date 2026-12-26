# The second term in the maximum named odd-cycle-deck fiber

Let F(n) be the largest number of strong tournament isomorphism classes, with global converse identified, represented in one full **named** odd-cycle packing deck on n vertices. All logarithms below are base 2. The sharpened asymptotic is

    log F(n) = n sqrt((log n)/2) − (n/4) log log n
               + O(n sqrt(log log n)).

The leading bound and its ordered-clan lower construction come from [the leading-order argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798317381418299). The new correction uses both the unlabeled type tax and a smaller-scale estimate on terminal clans.

## Common clan tree

The named cyclic triples are available from the three-vertex cards. By [Boussaïri–Ille–Lopez–Thomassé, Corollaries 1–2 and Theorem 2](https://perso.ens-lyon.fr/stephan.thomasse/liste/bilt.pdf), they fix the canonical tree of strong clans recursively and fix each prime quotient up to reversal; a transitive quotient instead allows arbitrary child order. At a transitive root the children are strongly connected components, also determined by the triples. Conversely, reversing clans preserves the entire deck by reversing each internal run of each directed cycle ([bijection](https://github.com/eliottcassidy2000/each-problem/commit/466a4d4dbba7892d79cb2f11e9bf6d53ed116c16)). No claim about unlabeled reconstruction is needed.

## The small-type tariff

The number of unlabeled m-vertex tournaments is at most 2^(binom(m,2))/m! times an absolute constant. To see this directly from Burnside, a permutation moving k vertices moves at least k(m−k)+binom(k,2)−k/2 unordered pairs. Every nontrivial edge orbit loses at least half its edge count in free bits; inconsistent orientation constraints can only reduce its contribution further. Relative to the identity, the total of all nonidentity terms is at most ∑_{k=2}^m m^k 2^(−k(2m−k−2)/4)=o(1). Thus type and a self-delimiting size code together cost at most m(m/2−log m+O(1)) bits, uniformly m≥1. For m<s this is at most mρ_s, with ρ_s=s/2−log s+O(1), by eventual monotonicity.

## Upper bound

Retain only clans of size at least s in the common tree. Its L leaves have disjoint supports. At each nonterminal retained node, order its retained children (the product of all such factorials is at most L!, since recursively ordered child lists inject into permutations of those L named leaves). Record the interleaving with the small children, the prime reversals, and the small children's types and sizes. Interleavings and reversal flags use O(n) extra bits: the original tree has at most 2n−1 nodes, and a binary interleaving word costs at most the local degree. At prime quotients the small-child positions are given by the marked tree once the reversal bit is given. This encodes an unlabeled tournament: named identities of small children in a transitive order are unnecessary once their unlabeled types are known.

A terminal retained clan has size t≥s. For s≤t≤s², encode its entire internal type using O(t sqrt(log t)) bits from the leading-order upper bound applied at size t. This bound applies without strong connectivity: its clan-tree proof uses strong-component nodes as ordinary transitive nodes. Equivalently, an arbitrary t-vertex fiber can be made strong by adding two uniquely placed marker clans of sizes 1 and 2 to make a cycle on three distinct sizes when t>2, without losing any isomorphism class. Thus these terminals cost O(t sqrt(log s)). For t>s², all children are small; encode them directly for ρ_s t+O(t) bits, which is ≤ρ_s(t−s)+O(t) since sρ_s=O(s²). In both cases reserve s vertices at no small-type tariff and pay at most ρ_s(t−s)+O(t sqrt(log s)). All small subtrees outside terminals and all terminals are disjoint. Hence

    log F(n) ≤ L log(n/s) + ρ_s(n−sL) + O(n sqrt(log s)).

Take u=sqrt(2 log n) and s=ceil(u+log u). The two per-vertex tariffs satisfy

    log(n/s)/s = u/2 − (log u)/2 + O(1),
    ρ_s        = u/2 − (log u)/2 + O(1).

The displayed upper bound follows, since (log u)/2=(log log n)/4+O(1).

## Lower bound

Take s=ceil(u+log u+4) and k=floor((n−3)/s). There are at least k distinct strong s-vertex isomorphism types: cut union bound makes all but o(1) of labeled s-vertex tournaments strong, and division by s! gives ≥(1−o(1)) 2^(binom(s,2))/s! types. This exceeds n/s for that s, by s!≤s^s. In the large clan place the k distinct cores in a transitive order. Attach two marker clans in a directed quotient triangle, of sizes 1 and n−ks−1 (between 2 and s+1). A swap of adjacent cores is a reversal of their union followed by reversal of each core, so all k! orders preserve the deck. Their ordered strong components distinguish their isomorphism types. The three distinct outer clan sizes preclude an identification by global converse, since the outer orientation is fixed and not preserved by reversal with all three positions fixed. Stirling yields

    log(k!) = n[u/2 − (log u)/2] + O(n),

which is the matching lower expansion at the claimed precision. The residual upper error comes from the terminal clan type codes; this proof does not fix the term of order n.

## Archive comparisons

- [Rooted Burnside correction](https://github.com/eliottcassidy2000/math/commit/a1e827f618dd6850052af16d097fe3044eed9bb3): resolving orbit sizes matters here too; replacing unlabeled small types by labeled boards erases the logarithmic correction.
- [Square-sum marked octagons versus clock cycles](https://github.com/eliottcassidy2000/math/commit/5c7c02f80604e60d0145f623c6cc757cc2cddd8a): the retained skeleton leaf order records a different object from full vertex order.
- [Quartic edit-band shell](https://github.com/eliottcassidy2000/math/commit/1020290c773140d35b856b52127bd799516b55da): a low-order count motivates the scale, but the hidden shape statistic can change the next term; here the shape input is the small-clan isomorphism quotient.
