# Elliptic collision and equilateral extremizer for the full-rank cubic residue gate

Status: exact finite-field theorem plus uniform finite-field asymptotics. Applies to the local weighted diagonal criterion, not global PR solubility. For a residue field of characteristic p>3, suppose the three diagonal coefficient vectors v_i of the binary register Q pass the six unit tests c_i=Q(v_i)≠0, d_i=B_Q(v_j,v_k)≠0 (complementary j,k). The local gate for integral normalized determinant coefficient κ asks whether at least one c_i t³−κt−d_i has a root. See the related [rank-two index theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/6b3432adf7acba24195ea0ac3d7b03a89608bb74) and [six-unit count](https://github.com/eliottcassidy2000/each-problem/commit/bcde3925f329bc1e7a8cacdcf313dd38a5406da6).

## One gate: the missing parameters are exactly a third of an elliptic count

Fix c,d nonzero. Let Z(c,d)={κ: c t³−κt−d has no root in F_p}. The nonzero t determine κ=c t²−d/t. Two distinct t,u collide precisely if ctu(t+u)=−d. The projective collision curve E:cXY(X+Y)+d Z³=0 is smooth: its three partials cannot vanish simultaneously for p>3, and at infinity its three points are smooth. Its affine points have t,u nonzero. Let n_j count parameters with j distinct roots, D=n_2, and E_p=#E(F_p). A double root t satisfies 2ct³=−d, giving exactly D diagonal points (no triple root and different doubled roots give different κ). Hence
  n_1+2n_2+3n_3=p−1,
  2n_2+6n_3=E_p−3−D.
Together with Σn_j=p these give n_0=E_p/3.
In particular if p=2 mod 3, every [X:Y] has exactly one Z in the projective collision curve, so E_p=p+1, and |Z(c,d)|=(p+1)/3.

## Sharp joint maximum at p=2 mod 3

Write s_i=(c_i d_i²)^(1/3) in F_p*, the unique cube root. Changing t=(d_i/c_i)^(1/3)x shows the ith bad set is s_i B, where B=Z(1,1). Thus all three fail on their intersection. The set B has **trivial multiplicative stabilizer**, because its first moment is nonzero:
  Σ_{b∈B} b = binom(2m,m) mod p, p=3m+2.
Proof: multiply the preceding fiber identities by κ, then sum. Σκ=Σ_{t≠0}(t²−1/t)=0. The weighted collision relation, now including diagonal collisions, gives Σ_B κ=(1/3)Σ_{(t,u) affine E} κ. Parametrize by r=u/t∈F_p\{0,−1}; t³=−1/[r(1+r)], κ=t²(1+r+r²). Since 3 inverse modulo p−1 is 2m+1, obtain κ=(1+r+r²)r^(2m)(1+r)^(2m). The terms at 0 and −1 vanish; summing over F_p extracts minus its coefficient in degree p−1, since total degree 4m+2<2(p−1). The coefficient is binom(2m,m)*(3m+1)/(m+1). Divide by −3 and use 3(m+1)=p+1 to get binom(2m,m)≠0. If sB=B, multiply the nonzero sum by s to conclude s=1.

Therefore the simultaneous-obstruction count is at most (p+1)/3, with equality iff all three s_i coincide. This is equivalent to c_i d_i² independent of i. For **three distinct projective directions** and nondegenerate Q this singles out precisely one projective binary form, the equilateral register. Indeed rescale v₁,v₂,v₃ by d₁,d₂,d₃ respectively; then all off-diagonal Gram entries are b=d₁d₂d₃, all diagonal entries are a=c_i d_i². The Gram has rank two, so (a−b)²(a+2b)=0 gives a=−2b. Its null vector is (1,1,1); the rescaled vectors sum to zero. Conversely in the unique relation-balanced choice v₁+v₂+v₃=0, equal diagonal values and off-diagonal entries −a/2 give equality. The principal Gram minor is 3b²; the form has discriminant class −3 and is nonsplit at p=2 mod3. This directly answers the exact-maximizer part of the local phase question. All other forms give a strict improvement on at least one λ residue.

## Distinct scale groups: controlled joint asymptotic

For k distinct s_i, k≤3, their intersection of bad sets has
  N_k = (p+1)/3^k + error,
  |error| ≤ (2G_k sqrt(p)+(3k+1)6^k)/3^k,
  G_k=1+6^k(3k−3)/4.
Thus asymptotically the obstruction fractions are 1/3,1/9,1/27 according to the number of distinct scales; there is no independence assumption for small p.

Proof: the degree-three cover κ=s(t²−1/t) has three simple finite branch values (4κ³=27s³) and an order-two branch at infinity. Its geometric Galois group is S3 (degree three connected plus a transposition). For distinct s at p=2 mod3, the finite branch sets are disjoint. The composite Galois cover has geometric group S3^k: inertia at a finite branch is a transposition in just one component, and conjugation by the subdirect group produces all transpositions there. The product of these factor subgroups is the entire product. Hence no extra constant field. At infinity the tame inertia still has order 2, since its projections all have order 2. Riemann-Hurwitz with 3k+1 branch points gives precisely G_k. A root-free cubic corresponds to a Frobenius 3-cycle, so simultaneous failure is the product conjugacy class of k 3-cycles. Twist the cover by an element in that class. Above each unramified rational base point with that class, precisely |centralizer|=3^k points of the twist are rational; above other unramified points none. At most (3k+1)6^k rational points lie above branch points, and a finite branch point cannot be a bad parameter (the corresponding cubic has a simple rational root when it has a doubled one). Applying Hasse-Weil to the smooth projective twist gives the displayed bound. Standard finite-field covering/twist framework: Guralnick–Tucker–Zieve, [Exceptional covers and bijections on rational points](https://arxiv.org/abs/math/0511276). The bound is deliberately conservative at small primes; first case has the exact count above.

## Exact replay and crosswalk

Normalized direction triple (1,0),(0,1),(−1,−1); write Q=x²+2Bxy+Cy². Exhaustive census through p∈{5,11,17,23,29,41,47,53,59,71,83,89,101}: 38,380 surviving projective forms (each p: (p−3)²), unique maximizer (B,C)=(−1/2,1) each time. Second-largest counts respectively 1,2,3,4,5,6,7,8,8,10,12,12,15. Exact elementary replay:
```python
for p in [5,11,17,23,29,41,47,53,59,71,83,89,101]:
    Bset=set(range(p))-{(t*t-pow(t,-1,p))%p for t in range(1,p)}
    assert len(Bset)==(p+1)//3
    from math import comb
    m=(p-2)//3
    assert sum(Bset)%p==comb(2*m,m)%p
    cr={t**3%p:t for t in range(p)}
    winners=[]
    for b in range(1,p):
        for c in range(1,p):
            cs=[1,c,(1+2*b+c)%p]
            ds=[(-b-c)%p,(-1-b)%p,b]
            if 0 in cs+ds or (c-b*b)%p==0: continue
            scales=[cr[x*y*y%p] for x,y in zip(cs,ds)]
            common=set.intersection(*[{a*s%p for a in Bset} for s in scales])
            if len(common)==len(Bset): winners.append((b,c))
            assert (len(common)==len(Bset))==(len(set(scales))==1)
    assert winners==[((p-1)//2,1)]
```
Three archive roots: [cubic-wheel collision conic and all-fiber moments](https://github.com/eliottcassidy2000/math/commit/76b3548e53ebfdd0d8523cdaf6980fb0c5aea8a4) (here the collision is an elliptic rather than conic carrier); [elliptic extension trace collisions](https://github.com/eliottcassidy2000/math/commit/a58b6ad30321aa72c6a84203058a92fca902a2b6) (signed Frobenius survives a prime-to-three read); [translated multiplicative subfield intersections](https://github.com/eliottcassidy2000/math/commit/f81f5f0f9462cf526a9750cca824958512e33c00) (the entire scale-marked intersection, not only individual sizes).

These finite field counts can feed CRT for a finite list of adjustable determinant residues; they do not produce rational points at a prescribed global λ or a primitive-recursive bound on global point height.
