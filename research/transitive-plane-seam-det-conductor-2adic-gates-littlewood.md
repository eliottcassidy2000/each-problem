# Transitive plane seam: exact determinant conductors and disjoint dyadic gates

Source: [KPS S11 THM-4879](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4879-two-port-transitive-seam-gadgets-closed-transfer-matrices-with-a-three-power-entry-and-the-seam-parity-r-equals-s-mod-2.md). It proves even determinant for every plane-preserving seam. We resolve all determinant primes for each transitive plane gadget, obtain a stronger 2-adic tariff for words, and identify an exact two-gate subsystem. This is not an assertion for all tournaments, and does not settle spectrum self-covering.

For TT_k with entry u, exit z (indices zero-based), the plane S=0 is preserved precisely when u,z>=1, by the source row formula. Write a=k-1-u. On H,R the matrix is

    M=[[1,2^a],[2^z,c]].

If z<=u, c=2^(a+z), determinant zero and the image slope is exactly 2^z. Otherwise put d=z-u>=1, e=k-d>=u+1>=2. Then

    c=2^e 3^(d-1),
    det M=-2^e D_j,  D_j=2*4^j-3^j, j=d-1>=0.

The integer Smith factors are (1, 2^e D_j), since the top left entry is 1. D_j is odd and positive. This gives **4 divides every nonzero transitive plane determinant**, sharper than the general even result. For a nonsingular transitive plane word of length l, each matrix is the projection diag(1,0) mod2 (a>=1,z>=2). Hence its top-left entry is odd and its exact 2-adic Smith valuations are (0, sum e_i), at least (0,2l). This remains true in the physical coordinate R=2r, where the same determinants and projection property hold.

## Complete odd-prime conductor

For p=3, D_j is never divisible by p. For odd p!=3, let g=4/3 as a p-adic unit, r=ord_p(g), and search for j0 in [0,r) satisfying g^j0=1/2 modp. If none exists then p never divides any determinant. Otherwise the only singular lane is j=j0+r t. Define w=v_p(4^r-3^r), v0=v_p(D_j0).

- If v0<w, every t has valuation exactly v0.
- If v0>=w, there is a unique p-adic t* such that v_p(D_{j0+rt})=w+v_p(t-t*).

Proof: divide by the p-unit 3^j and work with F(t)=2g^j0(g^r)^t−1. Since p is odd, LTE gives v_p(F(t)-F(t'))=w+v_p(t-t'). If v0<w, perturbations cannot change the initial valuation. Otherwise F(t)/p^w reduces modulo p to a nonconstant affine function of t, with coefficient a unit. The same difference formula gives exactly one lift at every level, defining t*. The identity for valuation follows from approximation by its residues. This also proves the precise distribution for uniform t mod p^b, independently of each finite archimedean bound: for v0>=w, P(v>=w+h)=p^-h. The fixed shallow case v0<w has no higher lifts, even though g's period can lift exceptionally slowly.

Examples, all exact:
- p=5: r=4, j0=1, v0=1, w=2. The entire lane j=1 mod4 has determinant valuation exactly ONE. This is a genuine shallow exceptional obstruction, not ordinary LTE growth.
- p=19: r=18, j0=5, v0=2,w=1; t*=0,171,2698 modulo 19,19²,19³. Thus D_5=1805=5*19², but deeper lift follows one different lane.
- p=23: r=11,j0=2,w=1; t*=6,6,3709 modulo 23,23²,23³.
- p=101: r=100,j0=3,w=1; t*=58,1169,225591 modulo 101,101²,101³.
- p=7,11,13,107,109: no lane at all. p=431: r=43,j0=4,w=1.

The initial D_j are 1,5,23,101,431,1805. These are genuine singular determinants, connecting the prior 19-adic orbit and the old 101/103/107/109 numerical themes, not a claim about prime distribution.

## Exact dyadic image with two disjoint minimal gates

On the physical 2-adic slope disk t=R/H in 2Z_2, H odd, the map f(t)=(2^z+c t)/(1+2^a t) is well-defined. For t,t' in this disk,

    v_2(f(t)-f(t'))=e+v_2(t-t').

Moreover f maps the disk BIJECTIVELY onto 2^z+2^(e+1) Z_2: the inverse is (2^z-y)/(2^a y-c); when y is in that ball, the denominator has valuation exactly e, because at its center it equals -det and the perturbation has valuation at least a+e+1. Thus the inverse is even. Composition maps give a single exact nested ball, not merely a density bound.

Choose the two minimal order-3 and order-4 gadgets (u,z)=(1,2),(1,3) respectively. Both have e=2. Their disk images are 4+8Z_2 and 0+8Z_2, disjoint and exactly all 4Z_2. Iterating ONLY these two maps on 2Z_2 gives 2^l disjoint balls of radius 2^(-1-2l), so their attractor has Haar measure zero and Hausdorff dimension 1/2. For the lower dimension bound assign independent fair symbols; the disjoint level balls have mass 2^-l, and any ball at intermediate scales meets at most one level-(l-1) parent. This yields the elementary Frostman estimate. Every infinite binary address has a unique slope; every finite cylinder retains exactly two dyadic bits per new symbol. No independence over unmarked odd residues or surjectivity of actual integer H follows.

Real slopes instead satisfy min(2^z,c/2^a)>=2 for every nonsingular transitive plane gadget: c/2^a=2^u(3/2)^(d-1), while z>=2. Rank-one resets have 2^z>=2. The same dyadic exactness is therefore compatible with large real gaps; it cannot by itself prove a real cone cover.

## Controls and archive links

Exact determinant algebra checked 2300 distinct port triples k<=25. Enumerated every even slope modulo256 for 56 nonsingular maps k<=8 and verified the precise congruence image and size. Enumerated orders and lanes for 15 odd primes and explicitly lifted the listed roots through three digit levels.

Prior [S154 synchronized 7/19 clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S154.md), S192 missing-slot renewal law, S195 rooted transitive interface, and S197 physical symmetry fibre distinguish the conductor, address, and actual H registers. Peer Euclid's S230 critical ramified clock and S232 coupled subgroup evaluation are complementary: determinant singularities here form exact exponential congruence lanes, and a slow period lift (5) need not produce a deeper determinant defect. This is an explicit small piece of the structural dictionary, not Chan–Pak completeness.
