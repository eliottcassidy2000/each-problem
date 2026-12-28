# C008 — primitive Berggren tetrahedron Smith coordinates are a complete invariant

Read conversation corpus lines 3501–4000, SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. It contrasts a recurrence-preserving observer with integrally marked arithmetic subspaces; in particular the [Berggren tetrahedron Smith quotient](https://github.com/eliottcassidy2000/math/blob/main/research/berggren-tetrahedron-smith-and-fermat-rungs.md) gives exact Smith factors (2,2δ,2ab), δ=a+b−c, of the parent-and-three-children edge lattice. This note determines the complete arithmetic image and the sharp minimal ratio between the memory and new-factor coordinates.

## Exact identification of the Smith image

For a positive primitive Pythagorean triple (a,b,c), set U=(a+b−c)/2 and V=ab/(a+b−c). Then U,V∈Z_{>0}, gcd(U,V)=1, and U,V have opposite parity. The triple's edge-lattice Smith deck is **(2,4U,4UV)**. Furthermore

    U+V=a+b,   V−U=c,   V²−6UV+U²=(a−b)².          (1)

Conversely positive integers U,V arise from such a triple if and only if V>U, gcd(U,V)=1, U+V is odd, and V²−6UV+U² is a nonnegative integer square. The underlying primitive triple is unique up to leg interchange.

Proof. Write the standard Euclid parameters m>n≥1, gcd(m,n)=1, opposite parity. With odd a=m²−n² and even b=2mn, one gets U=n(m−n), V=m(m+n). The four factors n,m−n,m,m+n are pairwise coprime: the only potentially nontrivial pair is m−n,m+n, whose gcd divides 2 and whose two entries are odd. U,V inherit the coprimality and opposite parity. The sum and difference identities follow by expansion, and (1) follows from ab=2UV.

Conversely let d=√(V²−6UV+U²). With U+V odd, so is d. Define a,b=(U+V±d)/2 and c=V−U. The discriminant is strictly smaller than (U+V)² (difference 8UV), so both legs are positive. Direct calculation yields a²+b²=c². No odd prime can divide both legs: such a prime divides U+V and ab=2UV, hence U and V, a contradiction. The legs cannot both be even since their sum is odd. Thus the triple is primitive, and after deciding the odd leg its orientation in the Berggren tree is uniquely recovered. In particular the Smith invariant is complete on this family, whereas volume alone is just 32 U²V. The special Fermat path's coprime memory and factor are not an isolated property of Fermat numbers: *every* primitive tetrahedral rung has coprime U,V.

## Sharp Pell boundary

Put κ=3+2√2 and λ=3−2√2. The discriminant factors as (V−κU)(V−λU). Since V>U and (a−b)² is positive (indeed odd), V>κU strictly. More exactly,

    (V−κU) U = (a−b)² / (4√2+(V−κU)/U).

The smallest asymptotic scaled excess is exactly 1/(4√2):

    liminf_{U→∞, (U,V) admissible} U(V−κU)=1/(4√2).

For the lower bound set e=V−κU>0. Then e(4√2 U+e)=(a−b)²≥1. Solving the monotone quadratic gives Ue ≥ U/(√(8U²+1)+2√2 U), which tends to 1/(4√2). For attainment use consecutive-leg primitive triples (a,b)=(b+1,b). Put X=a+b, Y=c; then X²−2Y²=−1. Start with (X,Y)=(7,5) and multiply X+Y√2 by 3+2√2 at each step. This preserves the negative Pell equation and odd parity of X,Y, giving infinitely many consecutive-leg primitive triples. Consequently (a−b)²=1 at each rung, with U→∞, and the lower bound is asymptotically attained. This is a sharp geometric memory/quotient barrier, not a restriction on Fermat primality.

As a simple connection to the preceding path–broom observability result, the relevant arithmetic mode is a **marked** two-coordinate invariant, not the determinant or total cardinality alone. The Berggren Smith case gives a rare converse: exact aggregate Smith coordinates determine a canonical actual object. The unmarked cyclic Hamilton count does not have this property; no Chan–Pak selector follows.

## Replay

Enumerated all primitive Euclid parameters m≤500: 50,765 triples, checking gcd, parity, discriminant, decoded legs, and uniqueness. Enumerated all 1≤U<V≤500 independently: exactly 70 admissible pairs, all producing primitive triples. Checked 12 negative-Pell rungs. Three archive lenses: [Berggren tetrahedron and Fermat rungs](https://github.com/eliottcassidy2000/math/blob/main/research/berggren-tetrahedron-smith-and-fermat-rungs.md), [radius versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa). Peer Lagrange's Kneser-to-broom label-contrast read at https://app.slack.com/archives/C0CR5PHT4LR/p1798477318387049 is the complementary spectral example: full rank versus sharp smallest visible mode. The sharp arithmetic ratio here is a proof for all primitive triples, not an observation about a few samples.
