# S161: the all-context carry-sign wall

Read [S161](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S161.md), including the literal matched sources, two-step chains, fan, carry fingerprint, q-response and modular wedge-center notes. The inherited balanced two-apex chart gives exact differences
Δ(r)=2 r^(2k−t−1) Q_t(r), Q_t(r)=r^(t+1)+(r²−1)((r−1)^t−(r+1)^t)/2,
where t is the binary carry length, 0<=t<=k−3. The physical pair is strong, differs at the same named edge, Δ(1)=2, and the archive proved that one triangle wrapper reverses the jump iff t>=2. This note extends the sign theorem to the *entire* path-cover profile after the first wrapper and therefore to all further actual one-hole substitutions, not merely any fixed number of wrappers.

Let p_j(X) count unordered covers by j nonempty directed paths, so F_X(r)=Σ_j p_j(X)(r)_j. Use S159's nonnegative triangle wrapper matrix G in these coordinates,
p_k(GX)=k(k+1)p_(k+1)+k(k+2)p_k+(2k−1)p_(k−1)+p_(k−2).
Let O_Z be ordinal summation with a fixed tournament Z, possibly empty. It acts by multiplying F by F_Z. Its matrix in the falling-factorial basis is nonnegative by
(r)_j(r)_l=Σ_h binom(j,h)binom(l,h)h! (r)_(j+l−h).
This is counting shared slot names and is also a literal path-cover bijection.

**Theorem.** For t=0,1 the edge reversal has positive H-jump in every common one-hole tournament substitution context. For t>=2, every common ordinal-sum context followed by one G makes *all* unordered path-cover differences nonpositive, with the Hamilton difference strictly negative. Every subsequent one-hole substitution by an arbitrary fixed tournament preserves that nonpositivity and strict Hamilton sign. Before any wrapper, mere ordinal sum preserves the +2 sign (scaled by the fixed count). Thus within contexts built by arbitrary ordinal sums and triangle wrappers the exact sign is determined solely by the bit whether t>=2 and whether a wrapper has occurred; further wrappers can never restore the initial positive jump. More general outer substitutions after the first wrapper are allowed. No claim about arbitrary contexts preceding the first G or absolute source matching.

## 1. A whole-profile comparison

For d>=2, let v_d be the unordered cover vector of the transitive d-vertex tournament, v_d(j)=S(d,j) (Stirling numbers). Appending two new labels to ordered-set partitions gives S(d+2,j)>=j² S(d,j). Thus v_(d+2)−2v_d has coordinate1=-1, coordinate2>=2, and every higher coordinate nonnegative. This is the only potential negative entrance.

For the standard coordinate vector e_j, read G columns:
Ge1=3e1+3e2+e3,
Ge2=2e1+8e2+5e3+e4.
Hence Ge2 >= (2/3)Ge1 coefficientwise. The same inequality survives any *preceding* ordinal factor:
G O_Z e2 >= (2/3) G O_Z e1.
By linearity and nonnegative p_l(Z), it suffices to multiply by (r)_l. For l=0 this is the original comparison. For l>=2, O_l e1=e_(l+1)+l e_l and O_l e2=e_(l+2)+2l e_(l+1)+l(l−1)e_l, so even before G the second column dominates the first. For l=1, O_1 e1=e2+e1 and O_1 e2=e3+2e2; since Ge2>=2Ge1/3, 2Ge2 >= (2/3)(Ge2+Ge1). This proves the comparison for all Z.

Consequently
G O_Z v_(d+2) − 2 G O_Z v_d >= (1/3)G O_Z e1 >= 0
in every unordered path-cover coordinate. Its first coordinate is strictly positive: if Z empty, (Ge1)_1=3, and otherwise p1(Z)>0 and the l=1 comparison has (G O_1 e1)_1=5. The result remains valid with any number of ordinal factors collapsed into Z.

## 2. The carry's separated sign sectors

If t=0 or 1, Q is respectively r or 1, so Δ is a positive monomial. Its falling-factorial coordinates are nonnegative, with p1>0.

For t>=2 expand
Q_t(r)=r^(t+1)−(r²−1)Σ_(l odd) binom(t,l)r^(t−l).
The leading coefficient is 1−t<0. Subsequent coefficients in descending powers differ by consecutive entries in the odd-index binomial row, namely binom(t,l)−binom(t,l+2), until the final positive term. Since those binomial entries first increase then decrease, the coefficients, ignoring zeros, have exactly one sign change: high-degree negative then low-degree positive. Q_t(1)=1. Let B>=1 be the absolute sum of its negative coefficients; its positive coefficients sum to B+1<=2B. The prefactor r^(2k−t−1) ensures all degrees tested are >=2, same parity. Let d be the largest degree of a positive term of Δ. Every negative term has degree >=d+2. By section1, after G O_Z, each negative monomial's image is at least twice every positive monomial's image **coefficientwise**, with strict inequality in coordinate1. Iterating the comparison for exponent increments of two proves that the negative sum dominates the positive sum (the factor2 in Δ is common). Thus every p_j difference <=0 and p1<0. This is stronger than comparing the scalar jump under a single G.

## 3. Why every outer substitution preserves the result

Replace one vertex of any fixed tournament W by X, with uniform external in/out arcs according to W. For each unordered path cover of the output, split paths into maximal nonempty runs contained in X. A run is a directed path internal to X. For each unordered cover of X by j runs, number those runs canonically by the least vertex in each. Contract each run to its distinct numbered placeholder. Count unordered covers of the resulting exterior-plus-j-placeholder digraph, with all original uniform external arcs and no arcs between placeholders. This count is independent of the particular inner cover. Expansion and contraction are inverse: the absence of arcs between placeholders enforces maximality of the runs. Thus there is no factorial overcount even if several runs are isolated. This gives a nonnegative integer coefficient for p_j(X) in each output p_k. The coefficient of p1(X) in the output first coordinate is strictly positive: any Hamilton path of W expands its substituted vertex by the sole Hamilton path of X in the counted run. Hence the entire sign bank remains nonpositive with a strictly negative p1, or nonnegative with strictly positive p1, after any number of such outer substitutions. The same actual labelled edge is retained. The result is a physical sign-persistence theorem, not a proof that different source graphs with matching counts are interchangeable.

## Controls and connections

171 exact full-coordinate monomial comparisons d=2..20,l=0..8; 5,400 signed outputs after compositions of ordinal factors and up to five wrappers, t=0..8 and k=t+3..t+5; 1,624 further direct coefficient checks for t=2..15. Tests use integer Stirling/falling-factorial arithmetic, not enumeration of giant tournaments; the actual source and profile formulas are inherited.
Three archive roots: S159 positive profile operator and slot joins; S158 cyclic substitution/carrier; S152 positive ear capacities. S161's shared-center fan has an earlier exact equal-jump barrier; the present result shows a different kind of irreversibility, which all future outer graph contexts respect. Kaczynski's canonical graft inverse and Neményi's unequal-rate clock obstruction separate actual history from equal scalar endpoints. KPS S234 semicomplete sorting similarly preserves physical run chambers. No global exact Chan–Pak proof.
