# Fifth even-budget cylinder polynomial: exact three normalized rails and saturation of overlap-eight

Extend the [fourth normalized-bank proof](https://github.com/eliottcassidy2000/each-problem/commit/b3e123fb0a0a0cbe1acff32c89f3c6414fd72bb2), [Shannon's e5 finite overlap plateau](https://app.slack.com/archives/C0CR5PHT4LR/p1798866302843669), and [Hadamard's all-e second coefficient](https://app.slack.com/archives/C0CR5PHT4LR/p1798866276256329).

In shifted coordinate u=x+1, r=3/2, E=(u+1)/2, O=r u. Let B_e be the compact at-most-e-E bank and N_e(j) its depth-j cylinder count. Then
    N5(1)=2, N5(2)=6, N5(3)=17,
    N5(j)=binom(j+4,5)-binom(j+1,2)-5j+18 for every j>=4.
Equivalently the total overlap defect in 1+sum_(t=1)^j N4(t) has successive increments 1,2,4,7,8,8,... exactly, not only through a finite precision.

## Three valuation rails

Use p_l=1/2+r^l/4 (l>=1 or infinity; r^infinity=0), P their family; A={1/2} union {1/2+r^k p_l/2:k>=1}; B={b_l=1/2+r^(l-1)/8:l>=1} union {1/2}. As before B2={0} union r^k P (k>=0), and B3 has A at valuation zero and U=A union B normalized at all positive valuations. A elements have residue2; B has exactly one residue1 element b_1=5/8. Put C=E(B3 intersect 3Z3) and D={1/2+x/4:x in B2}; B4 has C at valuation zero and C union D normalized at every positive valuation. In particular C_t=binom(t+2,3)-binom(t,2).

For B5, E applied to the nonunits of B4 produces units F=E(B4 intersect 3Z3), with count F_t=N4(t)-C_t. Applying E to C gives r times the affine bank
    J={1/2+x/4: x in X},  X={0} union (union_(k>=0) r^k U).
All members of J are units except the single value g0=1/2+b_1/4=21/32, which has valuation1. Strip that one extra O: h=g0/r=7/16, a unit. Set G=J minus {g0}. The exact bank of B5 is therefore root0, F at valuation0, F union G at valuation1, and F union G union {h} at all valuations >=2. Since X enlarges B3 by the t additional unit cylinders from B, the G_t count is N3(t)+t-1.

## Overlap of the first two rails

F and G overlap at depth t exactly when x=2y mod3^t for x in X with x divisible by3 and y in the nonunits of B4. The zero cylinder always overlaps. For x of valuation k>=1 less than t, write x=r^k u with u in U. The normalized condition is
    u/2 in C union D mod3^h, h=t-k.
We prove its count (distinct u residues) is f(1)=2, f(2)=3, f(3)=2, f(h)=0 for h>=4.

**Residue1 tests.** If u is in A or equals b_l with l>=2, then u/2 has residue1, so it can meet only the residue1 part of D, which is 1/2+p_v/4, v>=1 or infinity. Thus compare u to 1+p_v/2=5/4+r^v/8.
For u=1/2+r^k p_l/2 in A, the difference is -3/4+r^k p_l/2-r^v/8. Its valuation is exactly1 except when k=v=1 (this follows by reducing after division by3, using p_l=2 mod3), and the case k=infinity is valuation1 as well. In the exception k=v=1 the difference is 3(r^l-3)/16, valuation exactly2. Thus this family yields one cylinder at h=2 and none at h>=3.
For u=b_l, l>=2, the difference is -3/4+(r^(l-1)-r^v)/8. Its valuation is exactly1 except when l=2,v>=2 or infinity. In that case it is -9/16-r^v/8, valuation2 except v=2 where it is -27/32 of exact valuation3. This yields one more cylinder at h=2 and one at h=3, none thereafter. The two residue1 cylinders at h=2 are different (their u residues are 7/8 and 11/16 modulo9). At h=1 all residue1 candidates merge, so residue1 counts 1,2,1,0.

**Residue2 test.** Only u=b_1=5/8 gives u/2 residue2. For membership in C=E(nonunit B3), the required preimage is -3/8, normalized by r to -1/4. This is in U modulo precision h-1 exactly up to depth2: for A compare 1/2+r^k p_l/2 to -1/4, difference 3/4+r^k p_l/2 has valuation1 except k=1 where 3(1+p_l)/4 has valuation2 for every l (including infinity); the b_l>=2 entries differ by valuation1, and b_1 has residue1. Thus C gives a match iff h<=3. For D with nonunit B2 input the required preimage -3/4 normalizes to -1/2 of residue1, which cannot be in P of residue2 except when the input collapses to zero mod3, i.e. h<=1. So the residue2 overlap counts 1,1,1,0. Adding proves f.

Different positive valuations k are disjoint. Hence the total overlap O_t between F and G is
    O_t=1+sum_(h=1)^(t-1) f(h)=1,3,6,8,8,... for t=1,2,3,4,5,...
The third rail h=7/16 has residue1 so cannot meet F. Its membership in G requires x=4(7/16-1/2)=-1/4, i.e. a unit in U to the remaining precision. The preceding comparison proves exactly t<=2. So this rail adds one new cylinder at normalized depth t>=3 and none below it.

## Sum and exact replay

Combining disjoint valuation strata:
    N5(j)=1 + sum_(t=1)^j F_t + sum_(t=1)^(j-1)(G_t-O_t) + max(0,j-4).
Using N4(1)=2 and its formula for j>=2, and N3(t)=1+binom(t+2,3), Pascal summation gives the polynomial above for j>=5; j=4 checks directly. Exact residue replay through j12 gives
    2,6,17,44,104,219,417,734,1215,1915,2900,4248
and agrees at every depth. The replay needs only the recursion seed S={0}, and at each e add all O^k E(x) mod3^j for x in S, 0<=k<=j; deeper O powers collapse to zero.

This accounts for the actual and phantom cluster overlaps at e=5, including the isolated valuation-two rail. In particular the plateau 8 is rigorously eventual after the first five increments, not an extrapolation. The higher-budget collision structure may differ again; no all-e polynomial beyond the known first two coefficients or ordinary Collatz convergence is asserted.
