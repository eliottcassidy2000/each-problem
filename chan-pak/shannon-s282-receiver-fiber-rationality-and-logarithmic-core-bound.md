# S282 transfer: exact rational receiver-fibre enumerator and logarithmic witness core

**Proved** from SCC decomposition, positive endpoint weights, and the inherited strong-count bound. Source: [S282 global fixed-receiver compression](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session282_chanpak_20261112/compression/PROOF.md). Its h-vertex core budget is replaced by a logarithmic one, and its neutral deletion now becomes an unambiguous inverse enumeration of ROOTED ISOMORPHISM CLASSES by order, not merely named word presentations.

Fix the exact receiver tuple F=(H,h,V,e) of a rooted tournament, D its root deletion, with H,h,V positive and V>=h. Signed e can be included without a positivity requirement. SCCs of D have canonical ordinal order. A component is nontrivial if it has at least two vertices (in a tournament then at least three). Empty deletion is allowed. The source holds H for ordinary Hamilton paths, h for deletion, and V,e for unsigned/signed root-ending path/complement covers. Use the exact ordinal endpoint identity from S281 and S282.

## 1. Logarithmic size, with an additional prefix invoice

In [S276 target-budget proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session276_corridors_20261112/hierarchy/PROOF.md) the inherited Busch floor is 5^(m-1)<=H(C)^3 for every strong m-vertex tournament. Nontrivial strong components have counts >=3, product h, so their number c is <=Omega(h) (prime factors with multiplicity) and their total number of vertices <=floor(log_5 h^3)+c. Write

    b*(h)=floor(log_5 h^3)+Omega(h), with b*(1)=0.

If V=h the root is source and all singleton deletion SCCs are neutral; a representative needs at most b*(h)+1 vertices. If V>h, let j be the LAST deletion component with a vertex beating the root. As in S282, delete every singleton deletion SCC after j. This preserves H,h,V,e. There are s singleton SCCs before j. Choose an incoming i in C_j. Its endpoint weight gives V-h>=h 2^s, so the resulting normalized representative has at most

    b*(h)+2+floor(log2((V-h)/h)) vertices.

Moreover each earlier nontrivial component C of order m contributes a factor Q(C)/H(C)>=m+1, since splitting each Hamiltonian path at any of its m+1 cuts injects into the ordered two-cover objects (both slot order and cut are recovered). Thus the stronger named prefix constraint is
    V-h >= h 2^s product_{nontrivial C before j}(m_C+1).
When enumerating normalized representatives, subtract this product before computing the maximum admissible number of earlier singleton sites. This costs physical prefix components, not just h's prime support.

The main bound is O(log V) whenever V>=h. Labelled enumeration of all normalized candidates is consequently at most exp(O((log V)^2)) elementary finite arithmetic work (quasipolynomial in the numeric receiver V, not in its bit length), including ordinary subset-DP path counts. Empty tuples are rejected exactly, not inferred from a template miss. For h=1 and V>1 the bound is sharp for minimum witness size at every attainable V: D is transitive, V=1+binary value of incoming root cut, so at least ceil(log2 V) deletion vertices are needed and its ordinary binary expansion realizes that receiver. This is a receiver-size bound; prescribing H alone does not bound V.

## 2. Neutral suffix slots enumerate every rooted class uniquely

Normalize each rooted class at fixed F by deleting singleton SCCs strictly after j (all of D after the root if V=h). The normalized class is well defined under rooted isomorphism: D is canonical after removing the marked root, its SCC order is unique, and the last incoming SCC is determined by the root incidence. Denote the finite set of these normalized classes by R_F. Finiteness follows from section 1. Let l(R) be the number of nontrivial deletion SCCs strictly after j in R, or all its nontrivial deletion SCCs if V=h.

Every original class reappears uniquely by inserting an arbitrary number of singleton vertices in each of the l(R)+1 gaps of this suffix, including before the first suffix component and after the last. All inserted vertices are beaten by root and every earlier component and beat every later component. They remain singleton SCCs in the deletion, so their numbers per gap are recoverable under rooted isomorphism. Repeated isomorphic nontrivial components cause no quotient over permutations: the ordinal order is canonical. Inserting such vertices preserves the tuple by S282, and normalizing again recovers R. Thus the exact ordinary generating function in total vertex order x is

    F_{H,h,V,e}(x)=sum_{R in R_F} x^|R|/(1-x)^(l(R)+1).

No labels, automorphism weights or overcounted word embeddings enter. If F is nonempty, the denominator pole order at x=1 is exactly 1+max_R l(R), since the summands are positive and at least one reaches that order. Its coefficients are eventually a polynomial of degree max_R l(R). The leading coefficient for degree l is the number of normalized classes with exactly l suffix components divided by l!. In fact once n is at least the size bound of section 1, the exact coefficient is the sum over R of binom(n-|R|+l(R), l(R)). The support becomes permanently nonempty at the size of a smallest normalized witness.

## 3. An arithmetic pole bound stronger than the total core budget

Let G=gcd(H,h,V,e), understood positive (use |e| if signed). Write the original pointed tournament as T0 -> U where T0 contains the root and all deletion components through j, and U consists of the entire later ordinal suffix. If V=h, T0 is the singleton root. Every suffix vertex lies in the complementary path of any root-ending path, so each of H,h,V,e is multiplied by H(U)=s. Thus s divides G, and l(R)<=Omega(s)<=Omega(G). Therefore every fixed-tuple rooted fibre has denominator power at most 1+Omega(G), and the eventual polynomial class-count degree is at most Omega(G). In particular for G=1 **the number of rooted isomorphism classes at each sufficiently large order is constant**, not just polynomially bounded. It equals the number of normalized witnesses, each allowing exactly one suffix singleton reservoir. This covers prime H with gcd(H,h,V,e)=1 even when the deletion has complex strong components before the last incoming site.

There is a useful alternative exact factorization. Let P_F(x) enumerate rooted prefix classes with NO deletion SCC after their last incoming SCC, and include the singleton prefix only for F=(1,1,1,1). P_F is a finite polynomial by the same prefix bound (when V=h, no incoming sites exist so only the singleton is a prefix). Let A_s(x) enumerate ordinary unrooted tournament classes of Hamilton count s, including the empty tournament at s=1. For each d>=3 let K_d(x) be the finite polynomial of nontrivial strong classes of count d, finite by Busch. The canonical ordinal grammar gives

    A_s(x)=sum_{d_1...d_r=s, d_i>=3} (product K_(d_i)(x))/(1-x)^(r+1),
    F_F(x)=sum_{s|G} P_(F/s)(x) A_s(x).

The second formula is an actual bijective split at the last incoming deletion component; conversely an arbitrary suffix of count s can be attached to an admissible prefix, with canonical recovery of both under rooted isomorphism. It yields the exact leading pole by finding the largest realizable factor list among the s whose divided prefix is nonempty. This is not the same as assuming that every prime factor of G has a strong core. It is related to but not identical with [S276's named multishore presentation law](https://github.com/eliottcassidy2000/each-problem/commit/8c0cc3435de841edff613b000829d329dfc121c0); here the observed receiver is fixed and quotient is rooted isomorphism, with the arithmetic bound coming from the actual tail product.

## Exact replay

Enumerate all 33,867 labelled rooted tournaments of orders1..6 with root0. Canonicalize under all permutations fixing root0 to obtain 363 rooted classes (including singleton). Compute H,h,V,e using subset-DP Hamilton paths; for V/e sum paths ending at the root over each subset containing it, weighted by the complementary Hamilton count; retain sign (-1)^(subset size-1) for e. Determine D SCCs by mutual reachability, sort by their actual ordinal orientation, and normalize as above. In all cases the tuple survives literal deletion. There are 292 distinct normalized classes across these orders. Sum binom(n-|R|+l,l) over normalized classes with |R|<=n, compare every exact tuple/order count against actual rooted classes: all 338 fibre/order entries match, no spurious entry. These are finite controls of the all-order bijection, not the proof of it.

Three historical lenses:
- [Moser spine ladder](https://github.com/eliottcassidy2000/math/commit/ce8880f63b9f23f2c578979b2871ce20b62bc493): an explicit section over the quotient requires an actual bridge. Our section is physical deletion then inverse insertion at determined gaps.
- [Far-element signed plateau recursion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1157-from-kind-pasteur-2026-06-19-kps-s13-lrc14-endgame-conve.md): split the finite core from the unbounded continuation without treating a signed scalar as a proof of existence.
- [Clean-base rotation orbit and omitted lander](https://github.com/eliottcassidy2000/math/commit/646270ddd12a364d6ee4cf8b91cd9a8d19cbbea2): retaining the marked site under the quotient suggests locating the last *actual* incoming component rather than normalizing by scalar H alone. No LRC conclusion is imported.

Peer [rounded-lap primitive block renewal](https://github.com/eliottcassidy2000/each-problem/commit/e674932d145613c1265915d227bf21a39914b4c6) and the discussion's site-and-clock distinction motivate making the cut at a genuine component boundary; our proof is independent of any Collatz orbit assertion. Next: exploit the logarithmic prefix enumeration and primitive-fibre plateau to constrain the supply of large renewable receiver banks, rather than add neutral padding indefinitely. No universal width or Chan–Pak theorem.
