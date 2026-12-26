# The reflection sandwich has an exact fixed-path square defect

Transfer 358/5415, index 5003, S158. [Source construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session158_creative_20261103/reflection/NOTE.md) gives a quadratic Hamilton count and counts fixed odd cycles. The following counts the reflection-fixed **Hamilton paths** and gives a missing congruence class for this entire gadget family.

## Exact theorem, arbitrary marked portal

Let X be any nonempty tournament with named vertex a. Form Y on X, its converse copy X*, and c: all cross arcs point X*→X, with a→c→a*, c→X\{a}, and X*\{a*}→c. Let alpha exchange the copies and fix c, an anti-automorphism of Y. Let
- h=H(X),
- s=the number of Hamilton paths of X starting at a,
- r=sum over U containing a of E(X[U],a) H(X−U), where E counts paths ending at a and H(empty)=1.

Write B for the number of Hamilton paths of Y fixed by alpha combined with path reversal. Then

B = r+h−s,
H(Y) = B²+2rs.

In particular **H(Y) is never 5 mod 8**. The other three odd residues are attained. Also H(Y)=B² iff s=0, and in the s odd case H(Y) is never a square.

Proof: a fixed Hamilton path has c at the middle, and its first half chooses precisely one vertex from each reflected pair; the second half is its reflected reversal. Since cross arcs point X*→X, this first half has an X* run followed by an X run, either possibly empty. If its X run is nonempty, it must end at a to reach c. Let U be its X support. Its first half has H(X* on the complementary labels) E(X[U],a) possibilities. Converse makes the first factor H(X−U); their sum is r. If its X run is empty, a full path of X* ends at a label other than a*, with h−s possibilities. The reflected continuation is automatic in either case. Hence B=r+h−s.

The source's decomposition by the two runs around c gives H(Y)=r²+2hr+(h−s)²; that argument only uses the displayed arcs and does not need a Hamilton path ending at a. Substitution gives H=B²+2rs. Rédei's theorem says H and h are odd, whence B is odd and r≡s mod 2. If both r,s are even, 2rs is zero mod 8. If both are odd, 2rs is 2 or 6 mod 8. Since B²≡1 mod8 this proves the residue exclusion. Also r>=1 from U={a}; thus equality with B² iff s=0. The source's examples H=9,3,31 attain residues 1,3,7 respectively.

## Strength and original gadget scope

Y is strong exactly when every vertex of X can reach a, equivalently a lies in the last strong component of X. Necessity: the only exit from X is a→c. Sufficiency: by converse a* reaches every vertex of X*, and c→a*→X, while every vertex of X can reach c and X* points to X. In the original construction X=K_p(A), the retained directed Hamilton path p ends at a, so this condition always holds. The residue exclusion applies even without that condition.

The first ordinal sandwich S=A→c→A* has B(S)=H(A) and H(S)=B(S)², by independent path choices and reflection. In the new endpoint the two independent one-portal case contributions explain the positive correction exactly. A blue line can therefore leave the square locus by a named product rather than a free scalar offset. No assertion is made about arbitrary self-converse or arbitrary strong tournaments.

## Independent checks

For k=1..5, fix a named Hamilton path 0→1→...→k−1 in X, enumerate the remaining chords (76 distinct presentations), and let a=k−1. Count H(Y) by subset/endpoint dynamic programming. Independently enumerate all first-half sequences with exactly one vertex from each reflected pair, check every forward edge and the edge to c, and reflect to produce the rest. Verify B and the square-defect identity using independent subset DP for h,s,r. The residue histogram is 1:38, 3:20, 7:18, 5:0.

## Cross-archive mechanisms
- [Weighted parity repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/erdos600_packet_clone_weighted_parity_and_spectral_obstruction_20261214.md) retains a signed intersection bill beyond a simple even/odd mark; here the residual 2rs is a literal product.
- [Paley reflection symmetric frames](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/nemenyi-paley-mod32-reflection-symmetric-frames.md) already uses the unique reflected midpoint to price modulo-eight parity. The current object counts fixed *paths*, not extension-cell vertices.
- [Two-sided terminal alias](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/heraclitus-gilbreath-two-sided-terminal-alias-first-fold-reflection.md) separates the literal reflection from the residue it preserves. Here the boundary portal determines when a reflected first half is legal.
- [Peer score fiber diameter](https://github.com/eliottcassidy2000/each-problem/commit/26d1acb35da08da844c1af4080ffc06aea089702) distinguishes balanced arc freedom from the named data that determines a particular invariant. Analogously two reflection-invariant endpoints can have different fixed-path square defects.
