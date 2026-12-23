# Norm-one port differences: exact Sidon and reciprocal-norm kernel test

Source: [S86 normalized port carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session86_relations_attachment_carriers_20261028/README.md). Let K=F_q, E=F_(q²), q=2^m, U={u∈E*: u^(q+1)=1}, and use B(x,y)=Tr_(E/F2)(xy^q) for binary linear readout. S86 enumerates minimum arbitrary probe kernels at m=3,4; here is a general arithmetic description of the full obstruction set.

**Theorem.** For a nonzero d∈E, d is the sum of two distinct norm-one ports if and only if
```
Tr_(K/F2)(1/N(d))=1.
```
When this holds the unordered pair of ports is unique. In particular U is an additive Sidon set in the unordered-pair sense (characteristic two) and the difference set D has exactly q(q+1)/2 elements.

Proof: if u,v∈U with u+v=d then d^q=u^-1+v^-1=d/(uv), so uv=d^(1-q). Thus u,v are precisely the roots of X²+dX+d^(1-q)=0. On dividing X by d this becomes Y²+Y=1/N(d)=a∈K*. The map y->y²+y on K has kernel F2 and its image is the trace-zero hyperplane (trace of y²+y vanishes, and both sets have q/2 elements). If Tr_K(a)=1, the polynomial is irreducible over K and its roots in E are y,y+1=y^q. Hence N(y)=y(y+1)=a, and N(dy)=1. The two roots supply the unique unordered pair. If trace zero, both roots are in K; N(y)=y², which cannot equal a=y²+y since y nonzero. No norm-one pair can then occur. Counting pairs proves |D|.

## Exact probe-space criterion
A family of arbitrary binary linear probes has kernel L (a binary subspace of E). It separates all q+1 normalized ports iff for every nonzero d∈L, Tr_K(1/N(d))=0. This follows because two ports collide exactly when their difference lies in the kernel. Thus fixed-port reconstruction reduces to finding a largest additive subspace in the reciprocal-norm trace-zero set, not a generic code-rank test. This formulation is independent of the field basis or primitive polynomial. It does not establish a maximal dimension for all m. The information bound is dim L<=m-1, and S86's m=3,4 constructions attain it.

The difference set contains q(q+1)/2 nonzero elements and the safe complement contains (q+1)(q-2)/2. Therefore exactly that many one-dimensional binary kernels are admissible (each has one nonzero element). For q=2, no such kernel; for q=4, five; for q=8, 27; for q=16, 119. The allowed kernels of higher dimension are those all of whose nonzero points lie in that same safe set, an explicit finite-geometry avoidance problem. It remains to decide uniform maximal dimension and characterize optimal spaces.

The Cayley graph with edge differences D has a transparent Fourier spectrum: for any additive character chi, sum_{d∈D}chi(d)=(|sum_{u∈U}chi(u)|²-(q+1))/2, by unordered-pair uniqueness and chi real. This exact transform could relate the kernel search to character sums, but no uniform spectral estimate is assumed.

Historical connections: S85 Fano plane's minimum hidden toggle as an actual collision support, F64's three disjoint K3 probe blocks, and S76's continuous/discrete guard gap. Here norm-one pair uniqueness prices actual linear kernel directions. The 63=7*9 and 255=15*17 counts split field lines and normalized states, not successive Hamming relation spaces.
