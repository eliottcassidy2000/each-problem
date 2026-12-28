# S92u — the genuine quotient isoperimetry and dyadic Cayley transport

**Proved scoped results, with corrections to the analogy.** [Archived S92u](https://github.com/eliottcassidy2000/math/commit/76f7dc37a58552ec1576a4f987c2b6b216ba73af) conflates the simple isomorphism-class graph with the orbit-weighted quotient of the labeled cube, and a rational change of coordinates with mixed-characteristic perfectoid tilting. Here are exact replacements.

## 1. A logarithmic conductance fence

Let n>=3, M=binom(n,2), P be one uniformly chosen physical arc flip, pushed onto tournament isomorphism classes with probability pi([T])=n!/(|Aut T|2^M). Let h_n=min_{0<pi(S)<=1/2} Q(S,S^c)/pi(S), Q the stationary transition flow. Then for absolute c>0 and n sufficiently large,

    c log(M)/M <= h_n <= binom(ceil(2 log_2(n)+2),2)/M.

In particular this is not a constant-conductance expander family; the upper bound is O(log^2(n)/n^2), strictly smaller in scale than the archived O(1/n) Cheeger upper estimate. The simple unweighted metagraph is a separate problem.

For a class set S pull its indicator f back to the labeled cube. Every edge influence I_e=Pr(f(T)!=f(T^e)) agrees, since vertex relabeling is transitive on unordered pairs and commutes with the corresponding flip (even when the coordinate sign reverses). Also I_e=2 pi(S) Q(S,S^c)/(M pi(S)) summed over coordinates, i.e. sum_e I_e = 2 M Q(S,S^c). Kahn–Kalai–Linial's [Theorem 3.1](https://eiche.theoinf.tu-ilmenau.de/person/md-doku/Artikel/the-influence-of-variables.pdf#page=5) gives max_e I_e >= c_0 pi(S) log M/M. Equal influences imply h(S)=I_e/(2 pi(S)), proving the first bound. This application uses the full invariant indicator, not only its spectral degree-two projection.

For the upper bound take k=ceil(2 log_2(n)+2)<=n and S the property of containing a transitive k-subtournament. There is positive probability (the transitive board is one witness). By the union bound, pi(S)<=(n)_k 2^(-binom(k,2))<=2^(-k/2)<=1/2. In each T∈S choose any one witness. Flipping outside its binom(k,2) contacts preserves membership. Thus P(T,S^c)<=binom(k,2)/M uniformly, giving the claimed upper bound. It need not be a balanced cut. This is a concrete invariant-certificate construction, rather than importing arbitrary labeled Hamming balls to the quotient.

## 2. The transitive center assertion fails at every n>=5

In the simple metagraph, the transitive class has degree binom(n-1,2). Reversing an adjacent arc just changes the transitive ordering. Reversing an arc of length d>=2 creates one nontrivial SCC, exactly the consecutive block of length d+1 (the backward edge and two forward segments give mutual reachability); all outside vertices are ordered singleton SCCs. Therefore distinct pairs (block length, number of preceding singleton SCCs) are distinct neighbors, and each occurs. Sum n-l+1 over l=3..n.

For odd n>=5 the cyclic interval tournament has an n-cycle automorphism. Its edge orbits have size n, because an odd-order translation cannot swap the endpoints and no nonidentity cyclic translation fixes either vertex. Hence its simple degree is at most (n-1)/2. For even n>=6 take a source singleton followed by a cyclic interval (n-1)-tournament: the internal arcs have (n-2)/2 orbits and external arcs one, giving degree at most n/2. Both bounds are strictly below the transitive degree. So the singleton isoperimetric center assertion already fails for all n>=5; Harper's theorem for a labeled cube does not survive as a claim about the number of neighboring isomorphism classes.

Exact n=5 replay: representative masks in lexicographic pair-bit order (bit 1 directs i→j for i<j) [0,2,4,5,8,9,10,11,12,40,41,76]. Simple transitive degree 6 versus degree 2 at mask76; class masses [120,40,120,40,120,120,120,40,120,40,120,24]. All 4094 nonempty proper class subsets yield weighted quotient minimum conductance 1360/(480*10)=17/60, attained by class-bitmask 175. Its mass is 480/1024. This is different from an unweighted simple-graph conductance. Full 12x12 physical flip multiplicity array:
```json
[[4,1,1,1,1,1,0,1,0,0,0,0],[3,1,3,0,0,0,3,0,0,0,0,0],[1,1,3,1,1,0,1,0,1,0,1,0],[3,0,3,0,0,3,0,0,0,1,0,0],[1,0,1,0,2,1,2,0,2,1,0,0],[1,0,0,1,1,3,1,1,1,0,1,0],[0,1,1,0,2,1,0,1,1,0,3,0],[3,0,0,0,0,3,3,1,0,0,0,0],[0,0,1,0,2,1,1,0,2,0,2,1],[0,0,0,1,3,0,0,0,0,0,6,0],[0,0,1,0,0,1,3,0,2,2,0,1],[0,0,0,0,0,0,0,0,5,0,5,0]]
```
Every row sums to M; weighted reciprocity holds with the stated orbit masses. Enumerate subsets of these 12 rows, compare sum_{i∈S,j∉S} size_i w_ij/(10 sum_{i∈S}size_i) only when mass<=512.

## 3. The dyadic Cayley chart really needs one extra bit

For F(x,y)=(x+y)/(1+xy), on pZ/p^kZ the exact formal-group homomorphism q=(1+x)/(1-x) maps to 1+pZ/p^kZ for odd p. For p=2 it instead gives a bijective group map

    2Z/2^k Z  -->  1+4Z/2^(k+1) Z.

Indeed q(x)-q(y)=2(x-y)/[(1-x)(1-y)] and the denominators are odd; the output precision must rise one bit, and the two levels have equal cardinality 2^(k-1). The inverse is (q-1)/(q+1), with the division by 2 paid by that extra bit. With no extra bit the map identifies x and x+2^(k-1) for k>=2. This exactly prices the marked dyadic loss (rather than claiming 2 disappears).

For p odd and x∈pZ_p, or p=2 and x∈2Z_2, valuation of [m]_F(x) is v_p(x)+v_p(m) for x≠0,m≥1: the Cayley map turns [m] into the mth power, and the usual lifting-the-exponent identity applies to q≡1 mod p (or q≡1 mod4). In the dyadic case, v2(q(x)-1)=1+v2(x) cancels on both sides. Thus all principal finite-level groups are cyclic with the same valuation translation law; ordinary odd-prime height one and infinite formal height in characteristic two do not imply loss of dyadic finite-level information. Indeed in characteristic two the coordinate x/(1+x) linearizes F to the additive formal law. This is an integral formal-group coordinate fact, not a perfectoid tilting equivalence, and no claim about absolute shtukas or LRC follows.

## 4. Bridges and novelty

[Honeycomb isoperimetric lens HYP-9022](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/hypotheses/HYP-9022-metagraph-isoperimetric-dimension.md) explicitly leaves asymptotic simple-graph expansion open; the orbit-weighted cut now has the two logarithmic bounds. [Dyadic endpoint debt reflection](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/rapidity-supersingular-two-and-n16-adelic-product-s19.md) identifies a real dyadic obstruction but does not account for the exact one-bit Cayley lift. [S1 metagraph contact census](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/metagraph_isoperimetric_dimension_opus_S1.py) retains the simple graph; here we keep its multiplicity-weighted lift distinct. [Kaczynski's actual merge tariff](https://github.com/eliottcassidy2000/each-problem/commit/9900df8693298ae0b41ee39888e9bc90428902ae) is parallel in requiring physical multiplicity rather than quotient incidence, whereas Lagrange's full-trace parity correction cautions against truncating an indicator before evaluating its actual boundary. None of these analogies resolves a separate general conjecture.
