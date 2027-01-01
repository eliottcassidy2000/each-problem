# Sharp all-order minimum Hamilton count at fixed cyclic support size

Chronological transfer 889: [opus S41](https://github.com/eliottcassidy2000/math/commit/1cbd7b0731f3598615830442c1876c9d50195928), actual session and revised THM079. Its cycle-rich minimum 25 for n=8 can be extended to every physical support size with a closed equality classification. Use Arthur H. Busch, [A Note on the Number of Hamiltonian Paths in Strong Tournaments, EJC 13 (2006), N3, Corollary 1](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf), actual four-page primary source read. This is a deduction from his established theorem, not a claim to discover the strong minimum itself.

Let c be the number of vertices belonging to at least one directed cycle in T. A vertex is cyclic iff it lies in a nonsingleton SCC, equivalently in some directed triangle: in a strong block, an arc from its outshore to its inshore must exist. The possible c are 0 or c>=3, with c<=n. Define h(c) as the minimum H among all tournaments with exactly c cyclic vertices, ignoring acyclic spectators.

**Exact minimum.** h(0)=1, h(5)=9. For c>=3 with c not 5, write c=3k+b with b=0,1,2:
- b=0: h(c)=3^k;
- b=1: h(c)=5*3^(k-1);
- b=2 (k>=2): h(c)=25*3^(k-2).

For c>=6 (also c3,4) equality holds iff the nontrivial SCCs consist of a=k-b cyclic triples and b strong four-cards. Every remaining vertex is a singleton SCC. The ordered positions of these components are arbitrary. This gives a sharp growth base 3^(1/3) in total cyclic support, slower than 5^(1/3) in one strong component.

## Proof
All SCCs are ordered, so H is the product of their internal path counts. Busch's exact minimum for a strong s-card is m(3a)=3*5^(a-1), m(3a+1)=5^a and m(3a+2)=9*5^(a-1), s>=3. Thus minimize a product of m(s_i) over compositions of c into parts >=3. Each factor is attained by a strong tournament, so this is an exact discrete optimization, not just a lower bound.

For s>=6 replace the part s by 3 and s-3. The product falls by a strict factor 5/3, since m(s)=5m(s-3). Hence every minimizing composition has parts 3,4,5. Whenever there is a size5 part with another part, strict replacements eliminate the size5: (5,3)->(4,4) lowers 27 to25; (5,4)->(3,3,3) lowers45 to27; (5,5)->(3,3,4) lowers81 to45. The unique exception is c=5. Finally (4,4,4)->(3,3,3,3) lowers125 to81. The residue of c mod3 now dictates the unique counts a,b. Conversely every such composition with strong minimal blocks attains the product. This proves the formula and equality classification.

For c>=6, the minimum equality class is stable under adding arbitrary singleton spectators in the ordered SCC chain; no singleton belongs to an odd cycle. In particular for all c>=9, H>=27, closing the archive's cycle-rich all-height bound directly. At c8 the minimum25 occurs on exactly two strong four-blocks, explaining the archive's 40,320 order-eight labeled minimizers without doing its 268-million-board census.

## Exact labeled equality count
On n named vertices with cyclic support size c>=3, c!=5, let a,b be the above counts and s=n-c. There are two cyclic orientations on a labeled triple and 24 strong tournaments on four named vertices (unique isomorphism type, trivial automorphism group). Divide by factorials within the ordered SCC positions and multiply by the number of ways to order component sizes:
count = n! / 3^a * (a+b+s)!/(a! b! s!).
For c=0 the count is n! (transitive). For c=5 there are 240 strong labeled five-cards with H=9, verified by all 1024 orientations and exact path DP; hence count = 2 n! (s+1). At c8,n8 the formula gives 40320. At c9,n9 it gives 13440. These counts are about exactly c cyclic vertices, not only no-source/no-sink.

Independent BigInt dynamic programming over every part size 3..n for n<=300 agreed in 43,958 comparisons with the closed formula. The finite checks are illustrations; the strict replacement proof and the classical strong minimum give the full result.

## Bridges
The [prior seven-card cutoff](https://github.com/eliottcassidy2000/proven-conjectures/commit/728006135830432482aaa956aa443641b5764b43) requires only positivity and a checked small table; Busch and the exact composition optimization sharpen it. Compare [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [physical disjoint-pair onset](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81), and [finite-height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The peer's uniform rooted seam strictness concerns equality in strong split injections; here the SCC factorization is exact, and cycle-support size permits independent components. These are different equality mechanisms. The prime Hamilton atom existence problem remains open.
