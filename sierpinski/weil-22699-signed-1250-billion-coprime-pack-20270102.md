# New exact signed center for k=22699: billion-term coprime progression

Let N=22699+2^1250. A search of signed exponents h=1001,...,2000 for k=22699,24737,67607 (small-prime prefilter through 100000, followed by exact base-2 Fermat tests) found exactly one surviving signed center: k=22699,h=1250. It also passes the Fermat tests at 3,5,7,11,13,17. No assertion of primality is made or needed.

Exact certificates:
- 2^(N−1) mod N = 1.
- Complete prime-power smooth part of N−1 through B=1,000,000,000 is 2·181=362. The segmented integer sieve checked all 50,847,534 primes through B (5,761,455 through 10^8, 45,086,079 beyond that). Only 2 and 181 divide, exponent one each.
- gcd(N,2^362−1)=1, exact.
- (N−1)/362 = 53553271867172242414583119277487748413739109768242553644783302721745525253542304255172442756656640599499367125796889977804326294084298063770080153031147691070931235592736252072998828597642520177476310909801311025363540684133091349067045537191151195158062044208546003566233742678714224588446117566532721927436162415105358224231947540088072820658584834738867032700371186082081.
- The first prime above B is L=1,000,000,007: trial division identifies earlier composite witnesses 7,2,23,2,3,2, respectively, and certifies L.

For every prime p|N, ord_p(2)|N−1 by the exact Fermat residue, but ord_p(2) does not divide 362 by the gcd. Thus every such order has a prime axis >B. This gives the exact new signed-anchor gate without requiring N prime.

## Huge progression compiler

Let M=(product of the primes ≤B)^[1252(L−1)]. Then the L positive-indexed terms

  22699·2^(iM−1250)+1,  i=1,...,L

are pairwise coprime. For a common prime p at gap d<L, its doubling order t divides dM; all axes of d are ≤B because L is the first prime above B, so t is B-smooth. Moreover k2^(iM)≡−2^1250 mod p, and raising to d gives k^d≡(−2^1250)^d because t|dM. This literal nonzero difference has modulus bound |D|≤2^(1250d+1), so t<p≤|D|<2^[1252(L−1)]. Every prime-power exponent of t is absorbed by M. Then t|M and p|N, contradicting the smooth gate.

This supplies a compressed arithmetic-progression certificate of 1000000007 pairwise-coprime positive terms. Any finite prime covering of 22699 needs at least that many distinct primes. It does NOT give a positive prime witness or prove least Sierpiński number.

## Reproducible primary check

Use exact integer modular exponentiation/gcd. To recover the complete smooth part, set R=N−1 and S=1. Sieve all primes ≤floor(sqrt(B)) normally. For each segment [lo,hi) of at most 2,000,000 integers starting at 2, set its byte array to zero; for each base prime p with p²<hi, mark multiples starting max(p²,ceil(lo/p)p). At each unmarked integer q (prime), repeatedly divide R by q while divisible, and multiply S by q. Finish with S=362, R as given, and prime count 50,847,534; verify modular equalities above. No giant progression integer is formed. All scans exact; primality testing of N is not part of the proof.

The method extends the collaborators' already verified signed AP compiler and billion-scale 55459 order anchors to a second multiplier. Relevant past mechanisms: [valuation saturation](https://github.com/eliottcassidy2000/math/commit/4556f033eba7a6165976f7b6b45c49a26d3e5eb8), [separate marked orders](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). A future independent signed center could be combined with the peer's distinct-axis digit/overlap argument.
