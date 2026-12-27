# A signed edge wedge for the weight-76 Moore lift

The [published contact table](https://github.com/eliottcassidy2000/math/commit/18a5dee96d7bfe8b6ad1ea43e9dd0f43ec0cf6e0) concerns a hypothetical degree-57 Moore graph and its hypothetical ternary weight-76 equality word. The [k=67 exclusion](https://app.slack.com/archives/C0CR5PHT4LR/p1798353327612459) leaves k=68 as the first candidate when the old correction is a common scalar multiple of that word. This note adds new necessary conditions at k=68, not a further unconditional lower bound: the signed exterior sites split only between 34|34 and 30|38 (up to sign reversal). If the selected exterior graph is a perfect matching, only 34|34 and 33|35 remain. At 30|38 there are at most 20 selected target sites.

## 1. Flip the selected diagonal before counting row incidences

Subtract the common scalar multiple of the old word so the correction z has support E solely outside the old shores, with k=|E| and s,u vertices of signs +,−. Over F_3, A+8I=A−I. At every graph row form p positive and n negative contacts from closed neighborhoods, but reverse the sign of the self-contact at each row of E. Then p−n≡τ mod 3, where τ=+1,−1 on the two target sets of 228 sites apiece and zero elsewhere.

Define L_p=p−binom(p,2)−pn, and similarly L_n=n−binom(n,2)−pn. Define row defects

    Δ = 1_(τ≠0) − L_p − L_n,
    D_+ = 3·1_(τ=+1) − 2L_p − L_n − τ(p+n),
    D_- = 3·1_(τ=−1) − L_p − 2L_n + τ(p+n).

Their sum D_++D_-=3Δ. The stronger signed wedge is

    Δ/2 ≤ D_+,D_- ≤ 5Δ/2,   hence Δ≥0 and |D_+−D_-|≤2Δ.

For proof, it suffices to check 2D_+−Δ≥0 and then swap signs. For h=p+n this expression equals p(p−3)+3pn plus, respectively, (h²−3h)/2, (h−2)(h−5)/2, or (h−1)(h+2)/2 for τ=0,+1,−1. For h≥7 all three are nonnegative even allowing p(p−3)≥−2. For h=0,…,6 the minima in the three legal residues are exactly
```
0  –  –
–  0  0
0  0  0
0  3  9
12 3  9
15 0  24
9  24 33
```
by substituting p=0,…,h and retaining 2p−h≡τ. This is a rowwise inequality, including internal and old-shore rows.

## 2. Exact global sum

Write e_{++},e_{--},e_{+-} for the selected induced edges by signs, and e_s=e_{++}+e_{--}. Every nonadjacent pair of sites lies together in one closed row; an adjacent pair lies together in two. Before reversing the diagonals the plus-pair total is binom(s,2)+e_{++}. Reversing the diagonal changes it by −2e_{++}+e_{+-}; the final plus-pair total is binom(s,2)−e_{++}+e_{+-}. By the same reasoning the final cross-pair total is su+2e_s−e_{+-}, and the plus-contact total is 56s+k. Therefore the sum of L_p is 56s+k−binom(s,2)−su−e_{++}−2e_{--}, and symmetrically for L_n.

Write j=Σ_{v∈E}τ_v. The contact table says that a selected target of sign τ_v has signed open target contact sum −2τ_v; a nontarget has zero. Adding the self-contact counts once in p+n (regardless of its sign change), so Σ_rows τ(p+n)=−j. With S=binom(s,2)+binom(u,2) the rowwise wedge now gives the exact necessary inequalities

    Δ_total = 456−58k+S+2su+3e_s ≥0,
    |(113−k)(s−u)/2+e_{++}−e_{--}−2j| ≤2Δ_total.

In particular negative and positive target deficits cannot offset each other freely.

## 3. Applying it at size 68

Write s=34+d, u=34−d after swapping signs if necessary; set Q=Σ_{v∈E}(d_v−1)², with d_v the induced degree, and T=|E ∩ supp(τ)|. The existing same-sign bound here is Q+2T≤96−2d². For completeness one can derive it without the new wedge. Use unflipped closed contact sizes h_r and put J=Σ_{r∉E}(h_r(h_r−2)+1_(τ_r≠0)), V=Σ_{v∈E} d_v(d_v−1), K=k(k−1)−57k+456. Summing all closed pairs gives K=V+T+J. A same-sign pair is either adjacent, shares a selected common neighbor, or pays in J, since any zero exterior row with two contacts must have opposite signs. Hence S≤e+V/2+J. This rearranges to Q+2T≤2K+k−2S, the stated bound at k=68.

Let D_+,D_- now denote the two sums of d_v−1 over the selected signs, not the row defects. Then e_{++}−e_{--}=d+(D_+−D_-)/2, and e_s≤(68+D_++D_-)/2. Use the signed wedge and |j|≤T to obtain
```
46d−96+2d² ≤ (5/2)D_+ +(7/2)D_-+2j
           ≤ (7/2)Q+2T ≤336−7d²−5T.
```
The middle inequality uses that each integer a=d_v−1 satisfies a≤a², separately in either shore. Thus 46d+9d²+5T≤432. This excludes d≥5 and at d=4 gives T≤20.

If E induces a perfect matching, the induced equation at a selected row is mate-sign minus own sign. A same-sign edge has two nontarget endpoints; an opposite-sign edge has two targets with opposite labels. If b is the number of opposite edges, j=0, e_{++}−e_{--}=d, and e_s=34−b. The wedge becomes 46d≤96−2d²−6b. Thus d≤1. At d=0 the mixed edge count b is even and ≤16. At d=1 it is odd and ≤7, using parity of s−b and u−b. No claim is made that any of these remaining sign and edge profiles is realizable.

## Archive lenses

- [Signed fourth-moment thresholds](https://github.com/eliottcassidy2000/math/commit/57631ccbabdb065bb361226e80d4989b40c40ab4) keep the two sign shores visible rather than taking only the unsigned count.
- [Noncritical runs in uniquely Hamiltonian tournaments](https://github.com/eliottcassidy2000/math/commit/e11d11998825003071221ace59a79699f3624c9a) distinguish local incidence around a marked run from a global edge count. Here flipping the literal diagonal first is the step that preserves the local equation.
- [The tridiagonal rank-11 AP-core Gram](https://github.com/eliottcassidy2000/math/commit/1bbabde84ed8a679e7a0462f5cf9a27614404d91) keeps shared-neighbor pair multiplicities distinct from scalar row loads, as the diagonal flip requires here.

This is conditional on the degree-57 Moore model, the weight-76 residue, and the common old color assumption. It does not settle k=68 or the existence of the Moore graph.
