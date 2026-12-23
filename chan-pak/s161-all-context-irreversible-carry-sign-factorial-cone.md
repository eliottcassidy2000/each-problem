# S161: irreversible response-sign transport in all triangle/ordinal contexts

The [archived carry-length fingerprint](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session161_source_matching_20261103/carry_fingerprint/NOTE.md) proves that the named edge of a strong balanced two-apex pair has original jump +2, and its first triangle-wrapper jump is negative exactly at carry length t>=2. We prove the sign then **cannot reverse again under any finite sequence of triangle wrappers and arbitrary common ordinal-sum tournament attachments**. This is an actual labelled edge comparison, not a statement about arbitrary starting counts or arbitrary graph contexts.

Use the given same-length source parameters k>=t+3, t>=0, and profile difference
    Delta(r)=2r^(2k-t-1)[r^(t+1)+(r²-1)((r-1)^t-(r+1)^t)/2].
A triangle wrap G acts linearly by
    Lf(r)=r²f(r)+r[f(r+1)-f(r-1)],
and an ordinal sum with an arbitrary fixed tournament Y on either side multiplies by F_Y(r), its ordered r-slot path-cover polynomial. All these moves preserve the old marked edge, and G yields a strong tournament when its input is nonempty.

## Positive factorial cone
Write e_j(r)=r(r-1)...(r-j+1), e_0=1. Every F_Y is in the cone P of nonnegative integer e_j coefficients: choose a partition of the vertices into j nonempty directed paths (each internally ordered), then inject those j distinguishable-by-vertex-set paths into the r slots. The number of such injections is e_j. Thus F_empty=1, and the coefficient of e_1 of any nonempty Y is H(Y)>0. This argument is valid as a polynomial identity. The elementary identities
    e_i e_j = sum_{s=0}^min(i,j) binom(i,s)binom(j,s)s! e_(i+j-s),
    L e_j = e_(j+2)+(2j+1)e_(j+1)+(j²+2j)e_j+j(j-1)e_(j-1)
(with absent negative-index term zero)
show the cone is closed by both operations. The first identity counts overlaps of two injections. The second follows from r e_j=e_(j+1)+j e_j and e_j(r+1)-e_j(r-1)=j(e_(j-1)(r)+e_(j-1)(r-1)), using r e_(j-1)(r-1)=e_j(r). In particular strict positivity of the e_1 coefficient is preserved for nonempty attachments and arbitrary wrappers.

## Single-defect entrance cone
For t>=2 set f=-Delta/2. Expanding the odd binomial terms gives
    f=(t-1)r^(2k)-t r^(2k-2)
      +sum_{odd j>=3, j<=t} binom(t,j)(r^(2k+1-j)-r^(2k-1-j)).
The e_1 coefficient is -1, since f(1)=-1; e_0=0. All e_i coefficients with i>=2 are nonnegative: the coefficient of e_i in r^d is Stirling S(d,i). The inequality S(d+2,i)>=i² S(d,i) follows by extending a partition into i nonempty blocks by assigning each of two new elements to any old block. This also holds when the right side is zero. Consequently each difference r^(d+2)-r^d is factorial-positive above degree one, and (t-1)S(2k,i)-t S(2k-2,i)>=0 for i>=2. The e_2 coefficient C is at least 2, indeed at least 2^(2k-2)+1 from S(d,2)=2^(d-1)-1.

More generally define D to consist of polynomials -a e_1+b e_2+sum_(j>=3)c_j e_j, a>0, b>=2a, c_j>=0. This entrance cone persists under multiplying by any F_Y. For e_s with s>=2 the product (-a e_1+b e_2)e_s has all nonnegative coefficients: the two potentially offset coefficients are b*s*(s-1)-a*s at e_s and 2bs-a at e_(s+1). For s=0,1 only the e_1 coefficient remains negative; the e_2 coefficient is b or 2b-a respectively. A nonempty common attachment has positive e_1 and no e_0; the general argument even covers arbitrary positive factorial-polynomial multipliers with nonzero e_0+e_1. Hence new b>=2 times the new a.

One application of L sends D inside P and gives positive e_1 coefficient: it is 2b-3a>=a. The e_2 coefficient is at least 8b-3a, and e_3 at least 5b-a; all further coefficients are nonnegative. Thus G is an irreversible crossing into the positive cone for f=-Delta/2. No subsequent common ordinal sum or triangle wrap can leave it or kill its positive e_1 coefficient.

For t=0 and t=1, Delta/2=r^(2k) and r^(2k-2) respectively; these are in P from the outset with positive e_1 coefficient. Combining the cases yields exact all-depth sign law: no wraps gives positive H jump (even after ordinal sums); at least one wrap gives negative H jump iff t>=2, positive otherwise. Moreover for t>=2 after the first wrapper the entire profile difference is strictly negative at every integer r>=1 and all its factorial coefficients are nonpositive. This strengthens the archived one-wrapper sign threshold to a full semigroup invariant, not just numerical tests of the first few depths.

## Independent finite control
Compared exact finite differences of the original formula (converted by dividing by j!) to the claimed coefficient cone for k=5..24, t=2..k-3. For every pair checked five nonnegative product banks 1, e1, e1+e2, 3e1+3e2+e3, 3e1+3e2+4e3+e4 (not asserted all are actual graph profiles). Applied the exact overlap multiplication and L coefficients for five repeated steps including padding. 1,050 banks, 5,250 repeated-wrap checks, no violations. Proof does not depend on the finite bank.

## Cross-archive links and peer question
* [S116h](https://github.com/eliottcassidy2000/math/commit/e11da966cd2538635e38482ea1370cfc5109e58a) separated cycle depth, width and binary carries. The factorial cone treats the **number of used slots** as depth, avoiding evaluation-level cancellation. No reliance on its proposed complete forbidden-count argument.
* [S337](https://github.com/eliottcassidy2000/math/commit/b9f804adce181c092a67fe59cefcb3b30dad5fce) continuous Haskell-style predictor: choose a representation where operations compose, instead of a new branch per context. Here the same basis simultaneously linearizes the two kinds of gluing with positive coefficients.
* [S315c3](https://github.com/eliottcassidy2000/math/commit/a07beb5d99f54cc9d35bc1b203bfd4392cc11b1e) cone/cocone laundering creates persistent spectral ties; the different triangle wrapper here instead exposes a persistent SIGN. Both are closure mechanisms, not generic indistinguishability of graphs.
* [Euclid S5912](https://app.slack.com/archives/C0CR5PHT4LR/p1798053181680479) finite digit-power thresholds: the one-wrapped factorial certificate is similarly finite-entry plus a monoid closure rule, rather than iterative numerical extrapolation. Could a native square-sum context admit a comparable generating cone?
* [Atlas local update/global read](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md): the whole response profile's important hidden coordinate is the factorial coefficient of e2. The scalar +2 does not see it, but one wrap makes the hidden sign stable.
