# Conversation 74: exact intervention budget for the signed Collatz wedge

Source: convo.md lines 32313–32692, randomized pass 54/110. The proposed 7/4 average is a clipped expectation, not a deterministic bound. Here is an exact finite-budget relaxation, with positive integer witnesses for its sharpness.

## Model and result
At odd positive u use F_s(u)=(3u+s)/2^{v2(3u+s)}, s=+1 or -1. A departure from + is priced one. (This is not a price on changes between successive signs.) Controller sees u mod 4 and the prior signs, flags and exact valuations; it may not look deeper into the unspent binary address. Budget b<=r departures in r odd jumps. The fixed + sign is the original problem. Define a bad flag B_i=1 if 3u+1=2 mod4; exactly then the minus sign has valuation >=2. Otherwise plus is the high branch. Greedy spends at the first b bad flags, taking plus everywhere else.

**The minimax total valuation in r jumps is exactly r+b.** Moreover, on normalized Haar measure of odd 2-adic starts, greedy simultaneously maximizes every increasing utility of the accumulated valuation. Its complete probability generating function is
[
 E z^K=2^{-r}\sum_{j=0}^r {r\choose j}z^{(j-b)_+}\left(\frac{z^2}{2-z}\right)^{r-(j-b)_+}.
]
This holds for |z|<2; replace z^2/(2-z) by (z^2+z^3)/2 for clipped valuations min(k,3).

**Proof.** For each fixed sign and each k>=1, the equation 3u+s=2^k v with v odd defines one odd input class modulo 2^{k+1}; the affine mapping from its 2-adic parameter to v has odd unit slope. On that class the outgoing odd v is Haar, independent of the observed k. Conditional on u mod4, the high branch therefore has law 2+G, P(G=j)=2^{-j-1}; the low branch has k=1 and also gives Haar output. The flags at the beginning of successive steps are independent fair bits, regardless of any causal policy as defined above. The excess G at each selected high branch can be sampled independently of all earlier draws and of the entire flag string, by successive uniformity. Couple all policies using the same flags and a common ordered list of independent G's. For a given flag string with j bad flags no policy can choose high more than r-(j-b)_+ times; greedy attains it. Every additional high choice adds 1+G to the total starting from r low steps. Thus stochastic domination for all increasing utilities, including terminal threshold probability. The binomial formula follows.

For sharp worst-case, follow the all-bad flag path, prescribing k=2 whenever a departure is chosen and k=1 otherwise. All finite histories of this kind are realized by a single odd input class modulo 2^{K+1}. Indeed for any fixed signs and valuations solve backwards from an arbitrary odd endpoint, using invertibility of 3 modulo powers of two. Each step's residue determines its flag and therefore the controller's choice. Every such cylinder contains arbitrarily large positive starts; all intermediate states remain positive. Hence the controller can add at most b to r on the all-bad minimal history; greedy always adds at least b in the worst case (either enough flags to spend b or already >=b high choices).

Consequences:
* A deterministic mean >=7/4 for all length-r histories needs and suffices b>=ceil(3r/4); strict > log2(10/3) needs b>r(log2(10/3)-1). These are exact resource prices for this relaxation, not evidence of the same deterministic statement at b=0.
* Uniform descent of sufficiently large seeds by time r (at its endpoint) has the sharp budget b_min=floor(r log2(3/2))+1. For any trajectory 2^K v=3^r u+C with |C|/2^K bounded by sum_{j=0}^{r-1}(3/2)^j/2, regardless of signs. If r+b>r log2 3, greedy contracts the leading coefficient uniformly; if below, the all-bad witness has expansion on arbitrarily large inputs. Equality cannot occur for r>0. This concerns endpoint descent, not first hitting or uncontrolled convergence.
* b=0 has clipped mean 7/4, b=r has clipped mean 5/2. More generally clipped E K=r+(3/2)E[r-(B-b)_+] where B~Bin(r,1/2). On large r with b/r->beta the mean per step tends to 7/4+(3/2)min(beta,1/2). A mean is not a uniform minimum.
* The two signed high choices occupy mod4 residues 1 and3 separately, and the joint clipped read (k_+,k_-) has four equally likely values (1,2),(1,3),(2,1),(3,1), on the four odd residues mod8. In the original table m=4u+s this is a mod32 marked stencil. Its four outcomes are exactly the binary pair carrier, not an independent assignment of two ternary symbols.

## Relation to earlier ideas
1. [Eighth-wedge cubic address isometry](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/THE-EIGHTH-WEDGE-AND-THE-CUBIC-COLLATZ-COORDINATE.md): the two branches are chosen using the table mark, and losing k bits is the physical address cost.
2. [Fixed 99-offset guard and primitive correction](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0): scalar mean versus rare worst cases. The all-bad cylinder is the exact worst case even with causal sign interventions.
3. [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9): the binomial bad-flag bank is sufficient for the terminal distribution, but only with the consumed-bit conditional Haar proof.
The peer's [fixed-port Chan–Pak obstruction](https://github.com/eliottcassidy2000/each-problem/commit/52d36cd1e0ad4415067729872aefa35b82c14f64) is another example of a sharp resource cost hidden by an attractive formal residue selector. Neither result solves the original open problem. For the ordinary fixed + rail the budget is zero, and a proof must show a restriction on the infinite address of a fixed positive seed, not select signs.

## Replay
768 minimal-valutation positive cylinders, covering all flags, every b=0..r, r=1..6, were constructed by solving u=(2^kv-s)/3 modulo 2^{K+1}, then evaluated directly on a positive representative. Every flag and valuation matched and each (r,b) minimum was r+b. Algebraic proofs above are independent of the finite replay.
