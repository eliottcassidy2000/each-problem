# Transfer 523/5413 — S71o: antipodal cube skeleton and sparse fractional repair

Pinned [S71o source](https://github.com/eliottcassidy2000/math/commit/9d31c1f01af809b73750454cd539ccdc322fa81d), category/Möbius sections. The source identifies the discrete tournament converse quotient with real projective space and calls endpoint counts odd. Both claims need a geometric distinction. We give a precise topological balance theorem for partially weighted tournaments, with a sharp universal cost.

## 1. The right antipodal carrier

Let m=binom(n,2), x_e in [-1,1] encode each unordered arc's expected skew sign. Vertices x_e in {-1,1} are literal tournaments. Converse is x -> -x. The discrete converse quotient is simply 2^(m-1) points, not RP^(m-1). The full cubical quotient has a fixed center and is contractible by radial scaling. It is the CUBICAL BOUNDARY of [-1,1]^m, homeomorphic via radial projection to S^(m-1), whose free antipodal quotient is RP^(m-1). Its tautological real line bundle is nontrivial for m>=2. This supplies a valid geometric realization, not an equivalence with a finite set.

If M_ij counts weighted Hamilton paths from i to j, then M_ij(-x)=M_ji(x) by path reversal. M alone does not transform by the sign representation; it splits into (M+M^T)/2 and (M-M^T)/2. Similarly starts alone are not odd; the named start minus end vector is odd. The scalar H is even. These extend continuously as multilinear polynomials: a path's weight is the product of its chosen arc probabilities (1±x_e)/2.

## 2. Sparse fractional balancing theorem

For every continuous odd map F:[-1,1]^m -> R^r with 0<=r<m, there is a zero on a cubical face of dimension <=r. Equivalently at most r coordinates need be fractional. This is sharp uniformly over such maps: F(x)=(x_1,...,x_r) requires r zero coordinates.

Proof (an explicit antipodal skeleton map, then Borsuk--Ulam). Pick m linear forms ell_i on R^(r+1) in general position, any r+1 independent (for example Vandermonde rows at m distinct real nodes). For u on S^r, no r+1 forms vanish simultaneously. Compactness and finitely many (r+1)-subsets give a uniform t>0 such that on every u at most r values satisfy |ell_i(u)|<t. Now define G_i(u)=clip(ell_i(u)/t,-1,1). G is continuous, odd and lands in the r-dimensional skeleton of the cube boundary. Its composite F(G(u)): S^r -> R^r is continuous odd; Borsuk--Ulam implies it vanishes at some u. For r=0 this simply evaluates the unique zero-dimensional target. No arbitrary sheaf or false finite-projective identification needed.

## 3. Applications to marked tournament observers

Let g_i(x)=sum_j(M_ij(x)-M_ji(x)). It is continuous odd and sum_i g_i=0. Apply the theorem with r=n-1 (n>=3). There is a weighted tournament with at most n-1 non-deterministic arcs for which ALL named starts equal their corresponding ends. Thus an endpoint flow-balanced point exists on an explicit low-dimensional face, not merely at the completely random center. At n=2 take its only arc at probability 1/2.

More generally, let s_i(x) be expected centered skew scores. They also sum to zero and are odd. Simultaneously prescribe g=0 and s=0 using r=2n-2, for n>=5 where r<m. This gives at most 2n-2 fractional arcs, all others deterministic. Add any further independent continuous odd read to charge one coordinate per added scalar dimension, provided r<m. Even reads such as H itself cannot be set by this argument. It says nothing about integer H coverage or existence of an integral balanced tournament at even order.

Independent finite check by rooted subset DP over all 33,866 literal boards of orders 2..6: the counts for simultaneous equality of every named start/end were 0,2,0,64,0 respectively. The n=5 count need not be the count of regular boards. These finite data do not prove an all-order obstruction or a sharp fractional cost for these particular g maps. The r-coordinate sharpness statement is for arbitrary odd maps only.

## 4. Transfer and limits

The archive's WHT discussion conflates Boolean monomials and Walsh characters; the [previous S71n transfer](https://github.com/eliottcassidy2000/each-problem/commit/c87b856540bd1721f163b234c64dbafdefc4d20c) gives the explicit basis transform and fails powers of two at n=6. The present geometric splitting is a real free-antipodal boundary realization. It does not promote the archived ad hoc assignment of a sheaf or an all-order monotone Hamilton descent claim.

Three archive lenses: [dual root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa) separates two odd reads, [marked binary matrix halves](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md) keeps named half spaces, [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0) distinguishes actual adjacency from continuous faces. This complements [Cauchy's four-mode audit](https://github.com/eliottcassidy2000/each-problem/commit/2b1be0d1c8ff46e52ab9dba3193e81a5dbb53f41): converse-even and odd components are different equivariant objects, not independent statistical coordinates. The outstanding question is whether a structural operation can round these at most n-1 edits preserving exact named imbalance, or prove a nontrivial lower bound for even n.
