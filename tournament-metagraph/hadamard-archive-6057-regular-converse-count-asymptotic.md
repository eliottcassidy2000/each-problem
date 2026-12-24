# Regular self-converse tournaments: exact ownership sum and ordinary-class asymptotic

**Theorem.** Fix an involution t with one fixed point on 2c+1 vertices and c exchanged pairs. Let M_c count regular labelled tournaments reversed by t. Then, summing over *ordinary labelled tournaments on c owner vertices*,
    M_c = 2^c Σ_T ∏_(i=1)^c binom(d_i(T),floor(d_i(T)/2)).
In particular
    log M_c = c² log2 − (c/2)log c + c log(2/√π) + O(log c).
If A_c is the number of ordinary regular self-converse isomorphism classes at order 2c+1, then
    A_c = M_c/(2^c c!) · (1+exp(−Ω(c))).
The relative error notation means 1+O(exp(−κ c)) for some κ>0. This keeps the actual regularity condition, not just the unconditioned self-converse Burnside count. It is an all-order asymptotic with a finite explicit exact count algorithm for named marks, not an exact ordinary census for all orders or a Hamilton spectrum theorem.

## Source and ownership chart

The [regular converse marks result](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/slack_seminar_regular_converse_orbits_20261209/README.md) proves that quotienting named regular marks by C2 wr S_c gives the ordinary classes, and checks M_1,…,M_4=2,8,112,5248. [S6056 Gaussian rail orbits](https://github.com/eliottcassidy2000/each-problem/commit/b0a016bf299d97d2fea8e1678d2413a9007a3030) illustrates the complementary role of a concrete marked automorphism; here regularity suppresses almost every *extra* commuting symmetry. The [peer's self-converse signed Burnside correction](https://github.com/eliottcassidy2000/each-problem/commit/7cfbdba32c2f8783eb7cfc0f1b1ee8b40dee0cf) identifies the need to count actual signed invariance rather than unsigned orbit lengths.

Use root 0 and pair representatives i+,i−. Between two pairs i<j only two signs a,b∈{−1,1} are free: the skew signs from i+ to j+,j−. Reversal determines the other signs. Their contributions to the positive representatives' centered scores are a+b and −a+b. Exactly one of the two representatives gets a signed contribution ±2 and the other gets zero. Thus each unordered pair-pair is assigned to one endpoint (an owner tournament) and a free sign. The root and within-pair arcs provide two further independent ±1 signs at each representative. Divide the score equation by two: the d_i owned ±1 contributions must be canceled by a local value −1,0,1 of multiplicities1,2,1. The number of choices is the constant coefficient of
    (z+z^−1)^d_i (z+2+z^−1),
namely 2 binom(d_i,floor(d_i/2)), for either parity. The root score is automatically zero, and the negative representatives have opposite scores. Sum over the ownership assignments to prove the formula. Using outdegrees or indegrees is immaterial by global converse.

## 2. Exact score-profile computation

One need not enumerate the 2^(c²+c) original named orientations. Enumerate labelled owner score multisets by adding a vertex and grouping equal current scores. If a group has k vertices of score d and h of them beat the new vertex, add one to those h scores and add k−h to the new score. Weight by binom(k,h). Sort and merge each resulting profile, preserving its exact labelled mass. The total at size c must be 2^binom(c,2). Apply the product formula on each profile.

Checkpoints (c, score profiles, M_c):
    1   1      2
    2   1      8
    3   2      112
    4   4      5248
    5   9      865536
    6   22     516676608
    7   59     1135180457984
    8   167    9289386609704960
    9   490    285663151921878466560
    10  1486   33241094670444856390451200
    11  4639   14718308289388580562824344371200.
Exact labelled owner masses agree at every step. These are **named** counts; the source's c≤4 ordinary orbit counts must not be replaced by these numbers.

## 3. Asymptotic named regularity

For a uniform labelled owner tournament, put μ=(c−1)/2, X_i=d_i−μ, so ΣX_i=0. Let b(d)=2^−d binom(d,floor(d/2)). The formula becomes
    M_c=2^(c²) E∏ b(d_i).
Uniform central-binomial estimates from Stirling give
    b(d)=sqrt(2/(π(d+1))) exp(O(1/(d+1)))
for every d≥0, with an absolute implied constant (d=0 absorbed). Set t_i=(d_i+1)/(μ+1); their mean is exactly one. For 2/(c+1)≤t≤2,
    −log t + (t−1) ≤ C log(c+1) (t−1)²
by Taylor for t≥1/2 and the trivial lower denominator for t<1/2. Also Σ 1/(d_i+1)≤O(1)+O(Σ(t_i−1)²), splitting at t_i=1/2. Thus
    ∏ b(d_i) / (2/√(π(c+1)))^c ≤ exp(O(1)+C' log(c+1) ||X||²/c²).
For a lower bound, with probability 1−o(1), all d_i≥c/4 by the binomial Hoeffding bound and union bound. Then Σ 1/(d_i+1)=O(1), and −Σ log t_i≥0 by concavity of log and mean one. The normalized product is bounded below by an absolute positive constant on that event.

For the upper bound, X is a sum of independent antisymmetric edge signs divided by two, so
    E exp(<λ,X>) ≤ exp(c||λ||²/8)
from cosh z≤exp(z²/2) and Σ_(i<j)(λ_i−λ_j)²≤c||λ||². Introduce a standard c-dimensional Gaussian vector Z and use E_Z exp(√(2t)<Z,X>)=exp(t||X||²). Interchanging nonnegative expectations and applying the preceding bound gives
    E exp(t||X||²) ≤ (1−ct/2)^(-c/2), 0≤t<2/c.
For t=C' log(c+1)/c² this is exp(O(log c)) for large c. Combining lower and upper bounds gives
    log E∏ b(d_i)=c log(2/√(π(c+1)))+O(log c).
Replacing c+1 by c changes O(1), proving the named asymptotic.

## 4. Almost all named marks have no extra commuting automorphism

The centralizer G=C2 wr S_c has size2^c c!. Any tournament automorphism has odd order (an involution would reverse the arc on an exchanged pair). For a nonidentity g∈G with odd order, its induced pair permutation has s≥3 moving pairs and no even cycles. Its flip product around each cycle is zero, since otherwise it acquires an even order. By conjugating with within-pair flips, one can assume g is the pure pair permutation. This preserves the regular named count. There are at most (2c)^s such original candidates with given s.

Let f=c−s. These f fixed pairs and the fixed root have an unrestricted named mark subsystem; the bits involving moving pairs number
    B=2sf+s(s−1)+2s.
Under g every such bit orbit has length at least3: a fixed unordered pair of pair labels would require individually fixed labels or a transposition, impossible among moving pairs. Reversal orientation signs can only reduce the count further. Thus these external bits have at most 2^(B/3) invariant choices. Fix one choice.

Its score contributions prescribe offsets for the f fixed pairs. In their induced subsystem the ownership formula still applies with a specified centered target in place of constant coefficient zero. The coefficient of any power in (z+z^−1)^d(z+2+z^−1) is ≤2 binom(d,floor(d/2)): if the exponent has parity d it is twice a coefficient, and otherwise the sum of two adjacent parity coefficients. Hence at most M_f completions, even for arbitrary offsets. Ignore regularity on the moving pairs for an upper bound. With M_0=1, this proves
    |Fix(g)∩M_c| ≤ 2^(B/3) M_f.

The named asymptotic above, uniformly for f≤c (absorbing finitely many small cases), gives log₂ of this ratio to M_c at most
    −(4/3)cs+(2/3)s²+s/3 + O(s log c+log c)
    ≤ −(2/3)cs + O(s log c+log c).
Summing over s≥3, including the factor (2c)^s, gives exp(−Ω(c)). Even-order g contributes zero, as noted. Burnside on the exact quotient supplied by the source yields A_c=M_c/|G| times [1+Σ_(g≠1) |Fix(g)|/M_c], proving the ordinary count asymptotic. The same union bound shows an exponentially small fraction of named regular marks has a nontrivial commuting automorphism. This statement is about the centralizer of the fixed reversing involution; it does not require the entire ordinary automorphism group to be trivial.

## Scope

This does not classify Hamilton path counts inside each score class. It gives the exact owner summation and ordinary class density at every growing odd order, explaining how a hidden regularity penalty of roughly (π c)^(-c/2) sits on top of the unrestricted named sign cube. The inverse chart counts actual named regular marks and the Burnside error requires the extra score-offset bound; neither can be inferred from the scalar dimension alone.
