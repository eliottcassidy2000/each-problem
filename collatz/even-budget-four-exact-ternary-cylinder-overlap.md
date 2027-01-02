# Exact fourth even-budget ternary cylinder count: localized extra overlap

Credit [Gauss's all-order e=2,3 metric bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798866225954609) and [Euler's finite e=4 overlap census](https://app.slack.com/archives/C0CR5PHT4LR/p1798866254023489). Shift to u=x+1, start at0, and write O(u)=r u with r=3/2, E(u)=(u+1)/2. Let B_e be the compact bank with at most e forward E letters and arbitrarily many O letters, and N_e(j) its depth-j ternary cylinder count. The exact fourth formula is
    N_4(1)=2,
    N_4(j)=binom(j+3,4)+3-j for every j>=2.
The earlier N_2(j)=1+binom(j+1,2), N_3(j)=1+binom(j+2,3) follow in the same notation.

## Explicit normalized banks

Use the symbol infinity for a vanishing r-power (r^infinity=0). Put p_l=1/2+r^l/4, l>=1 or infinity, and P their set. They are all units of residue2 modulo3. The depth-t cylinder count of P is t (l=1,...,t-1 and the common tail). From B1={0,r^k/2:k>=0}, E(1/2)=3/4=r/2 duplicates the earlier trajectory. Consequently
    B2={0} union (union_(k>=0) r^k P).
The valuation strata are disjoint, yielding N2(t).

Now define A=E(B2 intersect 3Z3)={1/2} union {1/2+r^k p_l/2 : k>=1, l>=1 or infinity}. These units have residue2. The depth-t count is A_t=N2(t)-t=1+binom(t,2).
When E is applied to a unit of B2,
    E(p_l)=r b_l,   b_l=1/2+r^(l-1)/8,
and b_infinity=1/2. All b_l are units; b_1=5/8 has residue1, and all l>=2 have residue2. At depth t the extra b_l cylinders not in A are exactly l=1,...,t. Indeed l=1 has residue1, and for 2<=l<=t, comparison to an A element with the same deviation valuation l-1 requires its normalized coefficient p_m/2 to agree with 1/8 mod3; these are respectively1 and2, impossible. The l>t tail collapses to1/2 in A. Thus
    B3={0} union (union_(k>=0) r^k A) union (union_(k>=1) r^k B),
where B is the b_l bank. This gives N3(t)=1+binom(t+2,3), and the units at valuation zero are precisely A.

## The new adjacent overlap

Define C=E(B3 intersect 3Z3), all units of residue2, with depth-t count
    C_t=N3(t)-A_t=binom(t+2,3)-binom(t,2).
Applying E to the units A gives precisely the valuation-one bank r D, where
    D={1/2+x/4:x in B2}.
Indeed E(1/2+r^k p_l/2)=r(1/2+r^(k-1)p_l/4), k>=1; E(1/2)=r/2. Every normalized D member is a unit (for k=1 the residue is1, for k>=2 it is2). Hence
    B4={0} union (union_(k>=0) r^k C) union (union_(k>=1) r^k D).
The D_t count is exactly N2(t) by the affine bijection. Its overlap with C at depth t occurs precisely when x=2y mod3^t, x in B2, y in B3 intersect 3Z3.

There is always one overlap from x=0 in this quotient. For nonzero x, x must have positive valuation k<t, write x=r^k p_l. The candidate y has normalized unit p_l/2, with residue1 mod3. In the positive-valuation strata of B3 the sole such unit is b_1=5/8. Their difference is the exact identity
    p_l/2-b_1 = (r^l-3)/8,
with valuation exactly1 for EVERY l>=1 or infinity (for l=1 it is -3/2 divided by8; at l>=2 the r-power has higher valuation). Consequently y can occur at normalized precision h=t-k only when h=1. In that case all p_l collapse to the same unit residue and give exactly one extra overlap, present iff t>=2. Thus
    |C mod3^t intersect D mod3^t| = 1 if t=1; 2 if t>=2.
This proves the adjacent overlap count at all depths, not just in a finite sample.

Finally disjoint valuations give
    N4(j) = 1 + sum_(t=1)^j C_t + sum_(t=1)^(j-1) (N2(t)-overlap_t).
For j>=2 Pascal summation yields binom(j+3,4)+3-j. At j=1 there are just root and the residue2 unit, giving2. Exact modular replay j=1..8 independently produced 2,6,15,34,68,123,206,325.

This computes the lower polynomial coefficient by a literal normalized overlap with a single additional common cylinder, instead of an asymptotic count. It does not extrapolate the e>=5 overlap structure or settle positive integer Collatz.
