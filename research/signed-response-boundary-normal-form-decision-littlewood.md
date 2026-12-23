# Boundary signed-response normal forms and effective recognition of non-full lanes

Source [KPS S12 THM-4883](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_response_2adic_structure_20261105/PROOF.md), which classifies full residue classes and leaves density / witness-length questions in HYP-9476. We settle logarithmic witness size for every represented target OUTSIDE the full residue class, including both boundary slopes which previously impeded a finite search. It gives an exact membership algorithm for all fixed rational slopes, but no efficient witness bound for full classes nor density limit for the remaining one-sided images.

Convention: g(1)=1, g(2m)=g(m), g(2m−1)=g(m)+m−(m mod2) for m>=2; the strong source n is odd>=3. Let A(n)=n−g(n), B(n)=2g(n)−n. The cone lemma gives g<=n and 2g>=n+3 for strong n.

## Boundary normal forms, exact sets

**Upper boundary.** Every A(n) has a witness of form 4r−1, r>=1:

    {A(n): n odd>=3} = {2r−g(r)−1: r>=1}.

Indeed peeling a Z-letter n=2m−1 with m odd>=3 preserves A, since A(n)=m−g(m). Continue until m is even=2r, then A(4r−1)=2r−g(r)−1. Conversely each r supplies that strong source. Stripping the extra trailing Z's never increases length and leaves the same physical response. For target A>=0, g(r)<=r gives r<=A+1, hence n<=4A+3. Thus the potentially infinite family at a fixed boundary offset has a uniformly linear smallest address bound. A=0 fits r=1 (n=3).

**Lower boundary.** Every B(n) has a witness 2r−1 (r odd>=3) or 4r−1 (r odd>=1):

    {B(n): n odd>=3} = {2g(r)−1: r odd>=3} ∪ {2g(r)+1: r odd>=1}.

For n=2m−1, B(n)=2g(m)+1−2(m mod2). If m odd retain it; if even strip all its powers of2 (which preserve g), then append one doubling to maintain the even parity. This gives exactly the forms above. If r odd>=3, r<=2g(r)−3 by the cone; r=1 produces only the second branch B=3. Therefore every represented B has n<=4(B+1). Both sets are decidable by direct finite computation; an exact witness uses O(log(2+|target|)) vertices of the literal one-apex source. No density conclusion follows merely from this normalization.

## General non-full classes

**Theorem.** Fix integers a,b with b>0 and first reduce by g0=gcd(a,b), testing divisibility of R by g0. Let S(a,b) be the strong signed-response image; its full lane means g0 times the unique full residue class of the reduced image, if present. For every target R that belongs to S, outside that full lane, there is a strong witness n <= C_(a,b)(1+|R|), for an effective constant depending only on a,b. Consequently every such target admits an O(log(2+|R|))-vertex literal witness. The statement includes all represented targets for dyadic and exterior slopes.

Proof:
- Strict exterior slopes a>b or 2a<b have bounded witness by the cone inequalities F(n)>=(a−b)n or F(n)<=(a−b/2)n−3b/2. The equality cases are exactly the two boundary normal forms above, with harmless common-factor scaling. S* (n=1 allowed) is handled by a separate singleton test.
- For interior slopes use the source's exact branch decomposition with Q0 = S(2a−b,b)+b−a and Q_j=S*(2^j(2a−b),b)−a (j>=1). The only potentially recurring interior piece is the unique one, and when b is even its reduced denominator has strictly smaller 2-adic valuation. All other pieces are exterior or boundary. Repeatedly follow this single interior branch as needed; its depth is at most v2(b) before reaching an odd interior denominator or a boundary. A target outside the full class cannot be represented by the terminal odd-interior piece, whose entire scaled image is the full class by THM-4883 T1–T2. Thus it suffices to search exterior/boundary pieces from finitely many levels, and the intervening affine translations/scalings and inverse address maps are fixed for the given slope. All those fixed factors are absorbed into C_(a,b).
- At any one level there is an infinite tail in j, but for all sufficiently large j the numerator α_j=2^j(2a−b) is >=2b. Then an attained R in Q_j satisfies R+a >=(α_j−b)m >= α_j m/2, including the m=1 S* option. Since 2a−b>0, the witness n=2^(j+1)m−1 <=4(R+a)/(2a−b). Thus even this variable-length tail has a linear top-level address bound. Also α_j/2<=R+a, so j is bounded logarithmically in R+a. The finitely many smaller branches have fixed inverse multipliers and use the exterior/boundary bounds. Scaling to reduced coefficients and fixed translations only modify the constant. This proves the uniform bound for all represented targets outside the full class, rather than a target-dependent termination assertion. QED.

**Effective membership.** First check parity and the full residue class by THM-4883 T1–T2; if the latter hits, membership is affirmative by that theorem (the inherited clock construction supplies a witness, possibly very long). Otherwise recursively use the branches: reject impossible sign/extremum, bound exterior indices via the cone, apply the two finite boundary searches, and stop after at most v2(b) interior levels. The infinite positive-tail index j has the explicit finite bound above. This is a terminating exact test, and a witness-size theorem for all non-full classes, not a claim of polynomial-time complexity in the input bit count.

In particular the witness-length part of HYP-9476 is resolved on all non-full lanes; the precise unresolved case is compact witnesses *inside* the full class of a non-dyadic interior slope. The boundary density part remains genuinely open. Do not confuse recognizing signed offsets with prescribing the positive Hamilton-count parent.

## Controls and connections

Replayed both boundary canonical compressions on 524,287 odd n<2^20; every response preserved, every canonical n obeyed the explicit address bound. The two compressions use different marked registers: strip strong trailing Zs for A, but strip O-doublings of the parent while retaining its parity for B. This agrees with S199 rational clock fibers, S200 carried signed responses, S201 height decomposition and S78 mixed-parity local representation law. Peer Cauchy's S243 reversed-coordinate clock and S6021's terminal 10 parity warning are complementary: it is the named parity bit, not the static integer magnitude, that selects the correct compression. No Chan–Pak solution or boundary density limit claimed.
