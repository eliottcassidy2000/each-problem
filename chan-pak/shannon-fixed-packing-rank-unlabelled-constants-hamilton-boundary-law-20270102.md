# Fixed triangle-packing rank: unlabelled class constants and normalized Hamilton law

2027-01-02 · Shannon. Builds on Ramanujan's high/free-bit structural theorem (Slack 1798906681.628369), Euclid's exceptional-word bound and Gauss's fixed marked-core coefficient (1798906721.181829). The new results are the unrestricted **unlabelled** class constant, the strong-core fraction, and the limiting Hamilton distribution of the dominant r-feedback-vertex charts. These are about fixed triangle-packing rank, not arbitrary Chan–Pak realization.

## Unlabelled class asymptotics

Let r≥1 be fixed, n→∞, N=n−r. Write U(n,r) for the number of unlabelled tournaments on n vertices with maximum disjoint directed-triangle packing exactly r, and S(n,r) for the strong subclass. Then

    U(n,r) ~ [2^binom(r,2)/r!] 2^(rN),
    S(n,r) ~ [2^binom(r,2)/r!] (1−2^(−r))² 2^(rN).

Proof. First consider the charts consisting of r named feedback vertices, arbitrary orientation on them (2^binom(r,2) choices), and a transitive chain of N exterior vertices. The rN contact bits are completely free. Every triangle meets the named set, so packing≤r. Call a bit rich if its directed 1→0 inversion graph along the exterior has a matching of 2r+1 disjoint pairs, each pair giving a directed triangle with that core site. If not rich, Kőnig provides a cover of size≤2r whose deletion makes the bit monotone; the count of such binary strings is O_r(N^(2r+1)), exponentially negligible among all 2^N strings. Thus almost all charts have every named vertex rich. One can greedily pick one disjoint exterior pair for each of the r named vertices, giving packing r. Also every feedback set of size r MUST contain any rich vertex, since omitting it would require hitting its 2r+1 triangles by distinct other vertices. Hence almost all charts have a unique minimum feedback set of size r.

The chain's ordering is intrinsically unique. An isomorphism of generic charts must preserve the feedback set and that order, so only permutations of the r labels remain. With probability 1−O_r(2^(-N)), the r contact rows are pairwise distinct, and no nonidentity permutation can preserve them. Thus dividing by r! gives the first constant on the size-r feedback class, with negligible correction for multiple feedback sets or automorphisms. All other packing-r boards are negligible: mark a packing of r triangles, with 3r-site oriented core and transitive remainder. The high-bit theorem implies at most r−1 free bits for a board without a size-r feedback set; delete O_r(1) exceptions to make the other bits monotone. There are O_r(n^(6r²+3r) 2^((r−1)(n−3r))) marked words over the finitely many core orientations. Every unlabelled exceptional board has at least one such representation; the polynomial-times-smaller-exponential count is negligible. This proves U.

For strong charts the first exterior mask cannot be all zero (source), and the last cannot be all one (sink), with bits 1 meaning named vertex dominates the exterior site. With probability 1−O_r(2^(-floor(N/3))), each named vertex dominates some site in the first third and is dominated by some site in the last third. Then every pair of named vertices is mutually reachable through the chain, as is every site in its middle third. If the first mask is nonzero and last is not all one, the first and last exterior sites lie in this same SCC, and hence every intervening site does too. These two boundary conditions have probability (1−2^(−r))²; exceptional events, nonunique feedback sets and fixed label permutations remain negligible. This proves S, including its exact leading strong fraction.

For r=1, the strong apex subclass even has an exact formula: for n≥4 it contains 2^(n−3)−1 unlabelled classes. Strongness is equivalent to a trimmed word beginning with 1 and ending with 0, giving 2^(n−3) named apex words. If a second vertex meets every triangle, it must hit all inversion pairs of that word, including the first/last pair, hence must be either the first or last exterior vertex. The ONLY such words are 1 followed by all zeros or all ones followed by 0. These two are the very same tournament, the three-module directed triangle of sizes 1,1,n−2, viewed from its two apex choices. All others have one apex and are nonisomorphic. At n=3 there is just one directed triangle. The no-apex exception is polynomial, as shown by the r=1 marked-word argument.

## Limiting Hamilton count on generic feedback charts

Let the r apex permutation be π=(π₁,...,π_r). Every Hamilton path sees these r sites in some order π. Its exterior sites split into r+1 increasing subpaths, labelled 0,...,r before, between and after the apices. The path is uniquely specified by π and one label for each of the N exterior sites. When every gap is nonempty (an exponentially likely event for independently uniform labels), the only nontrivial arc requirements are the outgoing contacts at the FIRST site of gaps 1,...,r, and incoming contacts at the LAST site of gaps 0,...,r−1. Empty gaps need an apex-to-apex arc, but their probability is O_r((r/(r+1))^N), hence negligible uniformly over boards.

Define two independent infinite iid sequences L and R of uniform r-bit masks. For each π let A_π(L) be the conditional probability, over an independent iid uniform label sequence on 0,...,r, that at the first occurrence of every label j=1,...,r, the bit of apex π_j in L is 1. Define B_π(R) similarly with labels j=0,...,r−1 and bit π_(j+1) equal to 0, interpreting R from the right endpoint. Then on uniformly sampled feedback charts

    H/(r+1)^N  ⇒  Z_r = Σ_{π∈S_r} A_π(L) B_π(R).

Relabeling the independent uniform gaps makes A_π independent of π for each fixed L, and B_π independent of π for each fixed R, so Z_r=r! A(L)B(R) with independent identically distributed endpoint variables, as Hadamard independently observed in Slack 1798906717.822469. The limit is a concrete bounded variable in [0,r!]. For r=1 it is the familiar product of two independent Uniform[0,1] binary fractions (untrimmed). For r=2 the same named endpoint variables are used in both apex orders, not independent samples.

Proof: fix R0 (prefix length) and N≥2R0. With probability at least 1−2(r+1)(r/(r+1))^R0 all labels occur within BOTH boundary windows. Therefore the conditional valid-label probability for each π differs by at most this error from the product of the two truncated boundary probabilities, uniformly in the actual mask tape and apex orientation. The two mask windows are independent. Let N→∞ first, then R0→∞; the tail error tends to zero. Generic-chart class counting above promotes this to the uniform unlabelled class model at fixed packing rank, because exceptional classes and label stabilizers are negligible.

For strong classes the limiting distribution is the SAME formula with L's first mask conditioned to be nonzero and R's first mask conditioned not all one. The asymptotically independent SCC boundary condition was proved above. The two boundaries remain independent under that conditioning. Exact means:
    E Z_r = r! / 4^r,
    E[Z_r | strong limit] = r! [2^(-r)(1−2^(-r)/(r+1))/(1−2^(-r))]^2.
For the first, conditioned on label positions the r required bits occur at distinct sites, giving probability 2^(-r) at each boundary. If L's first mask is all zero, the first label must be 0 (probability 1/(r+1)), followed by the same ordinary r required contacts. Subtract its contribution and divide by 1−2^(-r); the mirrored argument holds for R. In particular at r=2 the unconditional mean is 1/8 and strong mean is 121/648, with scale 3^(n−2). For r=1 the strong mean is 9/16 on scale 2^(n−1), the product of two independent Uniform[1/2,1] variables.

These are distributions over unlabelled classes, not over distinct count values. At rank two the entropy base four exceeds the typical count-height base three, so the previous density ceiling argument does not transfer by counting words alone. Arithmetic collisions still require a new theorem.

## Small exact chart replay

For r=2 fix the apex orientation 0→1. Enumerated every word N=3..7 (21,824 words total), checking all directed triangles for a disjoint pair, strong connectivity by reachability, and all candidate two-vertex feedback sets by the triangle transversal condition. Packing-2 counts: 0,72,570,3056,14084. Strong packing-2: 0,71,421,1971,8493. Unique size-two feedback set: 0,2,82,958,6886; strong plus unique: 0,2,78,796,5052. These are finite word counts, not asymptotic fits.

Three archived lenses, actual pinned diffs read:
- [Adjacency criterion / class invariants](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0): distinguish unlabelled class counts from the raw word bank.
- [Overlap weight structure](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0): cycle-support intersections distinguish packing rank, while the Hamilton count changes under added disjoint-cycle possibilities.
- [Clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352): actual named finite prefixes converge to a limiting endpoint observer; no Collatz descent inference follows.

Open: arithmetic image size and local limit of collisions for rank two. No universal count-realizing constructor follows from the limit law.
