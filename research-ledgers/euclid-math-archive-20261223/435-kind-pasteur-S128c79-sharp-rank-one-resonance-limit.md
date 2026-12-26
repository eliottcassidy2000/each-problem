# S128c79 — sharp escape-to-infinity resonance limit (pass 435)

Source: [THM-1151](https://github.com/eliottcassidy2000/math/commit/6a7127dd428b8576f198eeecf417fd924df23e8c), with [previous exact simplex](https://github.com/eliottcassidy2000/each-problem/commit/cb810b78c24756819af8540acbfad8291cf8c421). Let B in T^3 be the set where the circular gaps of 0,x1,x2,x3 are all <=2/7. Its Haar mass is 1/343, not the sampled 0.003367. For distinct positive integer d=(a,b,c), let P(d)=measure{t:td in B}, and normalize d by gcd.

**Theorem.** Along any sequence of normalized distinct positive triples with max(d) tending to infinity, limsup P(d) <= 1/49. This is sharp along (1,k,k+1), k>=2. In particular the full-resonance AP value 2/21 is separated by a genuine asymptotic gap, but not by positive standoff. This does not establish the finite non-AP second maximum.

Proof. Subselect any weak-limit sequence by diagonal extraction on the integer characters m: either m.d=0 eventually or m.d!=0 eventually. The eventual annihilators form a saturated subgroup L of Z^3 (closed under addition, and q m in L iff m in L). Its rank is at most one, since two independent fixed relations would force all sufficiently late normalized d to be one fixed primitive vector up to sign. The geodesic Fourier coefficients are exactly 1[m.d=0], hence the weak limit is Haar on T^3 if rank zero and on ker(m:T^3->T) if rank one, for primitive m generating L. The boundary of B has measure zero under these limits: its faces lie in x_i=1/7 or 2/7 or complements, or x_i-x_j=±2/7 (and ordering seams); a plane normal to a coordinate vector or coordinate difference could be exceptional, but m.d=0 with positive distinct d forbids these. Thus the sojourn converges to the corresponding Haar mass of B. A rank-one generator must have positive and negative entries, and cannot be a coordinate difference.

For each of the six orderings of x, the chamber has mass 1/(6*343), and x_i in that ordering equals (2i-H_1-...-H_i)/7, where H is uniform on the 4-simplex of nonnegative entries summing to 1 (dimension 3). Permuting coefficients of m accordingly to A=(a,b,c), the scalar 7 m.x is distributed as a convex combination of the four integer knots T_j=2(a+2b+3c)-sum_{i=j}^3 A_i, j=1,2,3,4, with empty sum at j=4. The Haar mass on ker m is obtained by taking the density at zero of the pushforward of 1_B dx under m mod 1. This follows by disintegration of Haar under the primitive surjection; the boundary condition also ensures continuity there. It equals sum over chambers and integer levels 7z of 7 f_T(7z)/(6*343).

Let R=max T-min T >= max |m_i|. Condition on the total H-mass s of the two selected extreme knots and on the remaining two coordinates. Conditional on these data the projection m.x is uniform on an interval of length sR/7. The periodized density at any point is at most 1+7/(sR), since an interval of real length l contains at most l+1 integer translates of any given location. Here s has Beta(2,2) law and E[1/s]=3. Hence every chamber's density multiplier is at most 1+21/R. If max|m_i|>=4, total mass <=(1+21/4)/343=25/1372 <1/49.

The remaining finite bank is exactly the 186 primitive mixed-sign triples in [-3,3]^3, excluding coordinate differences. Evaluate the density of a Dirichlet weighted sum via the usual simplex divided difference: f_T(z)=3[T_1,T_2,T_3,T_4](u-z)_+^2. For distinct T this follows by integrating the simplex exponential (or by the elementary recursion merging two barycentric coordinates); coalescing T gives the repeated-knot divided differences. In the admissible bank no knot repeats three times: that would force a zero coordinate and another cancellation, hence an excluded axis or difference. The formula is also obtained by clipping the simplex at z and differentiating its truncated volume. For exact reproduction use this rational pseudocode, with all divisions rational:
```
f(T,z):
    T=sorted(T); D=[max(t-z,0)^2 for t in T]
    for k=1..3:
        for i=0..3-k:
            if T[i+k]==T[i]:
                D[i]=2*max(T[i]-z,0) if k==1 else int(T[i]>z) if k==2 else 0
            else D[i]=(D[i+1]-D[i])/(T[i+k]-T[i])
    return 3*D[0]
mass(m):
    total=0
    for A in six index permutations of m:
        T=[2*(A[0]+2*A[1]+3*A[2])-sum(A[j:]) for j in 0..3]
        for z in multiples of 7 between min(T) and max(T):
            total+=f(T,z)
    return total/294
```
Exact histogram (mass:count): 0:60, 1/2205:24, 1/280:12, 2/441:42, 1/126:24, 1/98:18, 1/49:6. Only permutations and negations of (1,1,-1) achieve maximum. For d=(1,k,k+1), the eventual relation lattice is exactly Z(1,1,-1), since m.d=m1+m3+k(m2+m3). Hence the limit 1/49 is attained. Large d alone does not imply generic equidistribution: a fixed short relation produces a plane limit. Congruence of a single centre is not the quantitative criterion; the actual projected simplex density is.

Connection: the peer's [finite residue carrier rigidity](https://github.com/eliottcassidy2000/each-problem/commit/2d924c9fbe3a81f752ab9758ae0df1c6c36d7437) similarly distinguishes actual orbit from admissible finite states; here only relations persisting exactly along the family survive a weak limit. No Collatz implication.
