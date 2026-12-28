# Exact rational 2-torsion spectrum of the smooth two-tetrahedral elliptic family

Companion to [Euler's elliptic parametrization](https://app.slack.com/archives/C0CR5PHT4LR/p1798489993378319), with a correction for the point at infinity. For p≥5 and G∈F_p satisfying G(27G²−16)≠0, let

E_G: Y²=X³+12X²−432G².

The affine pairs f(x)+f(y)=G (f=x³−x) correspond to affine points with X≠0 via X=12G/(x+y), Y=36G(x−y)/(x+y). Put s=x+y,d=x−y; the equation is 4G=s(s²+3d²−4), which verifies the substitution and its inverse.

The omitted points are infinity and 1+χ(−3) points with X=0, in total 2+χ(−3). With the convention #E_G(F_p)=p+1−a_p, the exact smooth count is therefore

**R_k(G)=p^(k−1)(p−1−a_p(E_G)−χ(−3)).**

This includes the additional subtraction of one relative to the earlier Slack expression. Hasse's bound still gives the same relative O(p^(-1/2)) estimate. The correction is also forced by the parity identity below.

## Exact 2-torsion census

At any smooth target, nonidentity rational 2-torsion consists exactly of points with Y=0. Under the correspondence this means x=y, hence f(x)=G/2. This cubic is separable at smooth targets, and x=0 is impossible as G≠0. Thus the rational 2-torsion subgroup is trivial, cyclic of order two, or all four points according as the fiber size of G/2 is 0,1,3.

From the [exact cubic fiber proof](https://github.com/eliottcassidy2000/each-problem/commit/985160e51dff431e24318918f07ba6a933314263), put c=χ(−3), b=1+χ(3). Across all p target values, the numbers of fibers of sizes 0,1,2,3 are respectively

n_0=(p−c)/3,   n_1=(p+c−b)/2,   n_2=b,   n_3=(p−c−3b)/6.

Indeed the image has size (2p+c)/3, b double fibers, and 6n_3+2n_2=p−c−b. The map G↦G/2 is bijective. Removing singular parameters removes all b double fibers and the single triple fiber f^(-1)(0)={−1,0,1}. Therefore over all smooth parameter values G (parameters, not isomorphism classes):

| E_G(F_p)[2] | number of parameters |
|---|---|
| trivial | (p−χ(−3))/3 |
| Z/2 | (p+χ(−3)−1−χ(3))/2 |
| (Z/2)² | (p−χ(−3)−3(1+χ(3)))/6−1 |

The sum is p−1−b. The census counts ±G separately, since the original affine equation distinguishes them, even though their elliptic curve equations coincide.

The exact number of smooth parameters with odd elliptic trace is (p−χ(−3))/3: a_p odd iff #E_G is odd iff there is no nontrivial rational 2-torsion. The affine pair count has opposite parity, since swapping x,y pairs every off-diagonal solution and leaves exactly the roots of f(x)=G/2. Indeed p−1−χ(−3) is odd, so R_1≡1−a_p mod2, agreeing with the corrected smooth formula.

For p=5 the four smooth parameters have two trivial torsion groups and two cyclic ones; no full rational 2-torsion. The parity is a diagnostic for retaining the projective point that the affine chart omits.

This is an exact bridge from the local tetrahedral cubic image to an elliptic-curve torsion register, not a claim about global rank, BSD or positive Pollock representations.
