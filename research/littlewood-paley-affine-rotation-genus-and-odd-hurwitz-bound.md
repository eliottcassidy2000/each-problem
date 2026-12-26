# Paley affine rotation systems: exact genus spectrum and the odd-order Hurwitz tariff

Archive pass 786/5413, index 522/raw 523, [Opus S90az](https://github.com/eliottcassidy2000/math/commit/4b33d303e5975e669ddb895e7e50c92069aef456). The ordinary (2,3,7) hyperbolic triangle area π/42 is correct, but the source's claim that this Hurwitz geometry explains forbidden Hamilton counts is unsupported. There is a literal, different triangle-group connection to tournament automorphisms via orientable rotation systems.

## 1. Every tournament has an odd-order automorphism group

An involution of its automorphism group would interchange at least one pair of vertices, reversing the unique arc on that pair. This is impossible. By Cauchy's theorem the automorphism group has odd order. Thus a nontrivial tournament automorphism group cannot itself be a Hurwitz group with the usual exact-order (2,3,7) generators. In particular the Paley-7 affine automorphism group of order 21 is not the order-168 full Fano-plane automorphism group.

For any finite odd-order orientation-preserving surface action in genus g≥2, Riemann–Hurwitz gives the sharp bound

|G|≤15(g−1).

Indeed 2g−2=|G|δ, δ=2g_0−2+Σ_i(1−1/m_i)>0. All stabilizer orders m_i are odd, hence ≥3 when nontrivial. If quotient genus g_0≥2, δ≥2; if g_0=1 and there is branching, δ≥2/3; without branching δ=0 is excluded. For g_0=0 at least three branch orders are required. Four or more give δ≥2/3. For three orders, the flat (3,3,3) is excluded and the smallest positive deficit is (3,3,5): δ=2/15. This proves the bound. Orientation-reversing actions are not part of this statement.

Sharpness as a surface action: let V=F_5² and let T be the order-three matrix with irreducible polynomial X²+X+1. Set G=V⋊<T>, order75. Pick v≠0. The elements A=(0,T), B=(v,T^−1) have order3, and AB=(Tv,I) has order5. They generate: v,Tv are independent over F5, and the group contains T. Their left regular permutations on 75 edge labels define a bipartite orientable ribbon map (cyclic orders are the cycles of A and B, face orders read AB up to the usual inversion convention). There are 25+25 vertices, 75 edges, 15 faces; χ=−10, so g=6. The commuting right regular action preserves the map. Cap its faces and use an invariant conformal structure if desired. Hence equality 75=15(g−1) is attained. The same odd group also acts regularly on a Cayley tournament by choosing one direction in each pair of nonidentity inverses. These two actions are not claimed to be an embedding of that 75-vertex tournament in the above map.

## 2. Classification of affine-invariant Paley rotation systems

Let q≡3 mod4 be a prime power, p its characteristic, d=(q−1)/2 odd. The Paley tournament on F_q has x→y iff y−x is a nonzero square. Let S be the cyclic square group of order d. The affine group G=F_q⋊S (order qd) acts on the tournament. We classify precisely the orientable rotation systems of its underlying complete graph K_q preserved by this named group, not all graph embeddings and not the genus minimum without symmetry.

By translation invariance the order of neighbors at every vertex is determined by one cyclic permutation ρ of F_q^×. It must commute with the multiplication action of every square. Its square ρ² preserves the two S-orbits and is a single d-cycle on each; the action on the orbit quotient must swap the two orbits, since ρ is transitive on all differences. Choose a generator a of S and a nonsquare b. All possibilities, and no others, are

ρ(x)=b x if x∈S,
ρ(x)=(a/b)x if x∉S.

To see uniqueness: on the first orbit ρ is determined by its image b of 1; on the second it is determined by ρ(b)=a. Commutation and transitivity force a to generate S. Therefore there are exactly d φ(d) invariant named rotation systems, with no quotient by relabeling or reflection.

Now put u=−a/b and v=−b. Both lie in S, and uv=a generates S. Let r=ord(u), s=ord(v). On a dart encoded by (x,y−x)=(x,t), the face map is (x+t,ρ(−t)); thus it multiplies the difference by u if t∈S, or by v if t∉S. A nonidentity multiplier of order r>1 has zero total displacement in r steps, by the geometric sum in the field, so the corresponding face length is r. When r=1 the difference remains fixed and after precisely p steps the additive displacement vanishes. Define

R=r if r>1, R=p if r=1,
T=s if s>1, T=p if s=1.

The exact face counts are qd/R and qd/T. Thus the genus is

g=1+(qd−q−qd/R−qd/T)/2.

The affine group acts freely on each of the two dart sets (one orbit per arc type). It acts transitively on faces of each type; their stabilizer orders are R,T. The vertex orbit has stabilizer d; edges have trivial stabilizer. The quotient map has one vertex, one edge, two faces and therefore genus zero. Its branch signature is (d,R,T), omitting an order-one entry. The Euler-characteristic identity is exactly the triangle-signature relation

2g−2=qd(1−1/d−1/R−1/T).

This is a literal geometric bridge from tournament symmetry to triangle groups, with no even branch order and no arbitrary identification of numerical echoes.

## 3. Exact multiplicity of each face/genus type

For any divisors r,s of d (including 1) the number of named cyclic orders with orders r,s equals the number of pairs u,v∈S of those orders whose product generates S. Factor d=∏ℓ^e. At each ℓ put i=v_ℓ(r), j=v_ℓ(s), with 0≤i,j≤e. The local factor is:

* 0 if max(i,j)<e;
* φ(ℓ^i)φ(ℓ^j) if exactly one of i,j equals e;
* φ(ℓ^e)ℓ^(e−1)(ℓ−2) if i=j=e.

Multiply these across primes. In cyclic exponent coordinates at least one exponent must be a unit; if only one is, their sum is automatically a unit. If both are, the second may take any unit residue except the one opposite to the first mod ℓ, giving the last count. Since every ℓ is odd, the last factor is positive. This characterizes all possible ordered types (lcm(r,s)=d); combine types with the same genus to get the exact histogram. No graph orbit enumeration is needed.

Some exact histograms (genus:number of named rotation systems) are:

| q | genus histogram |
|---|---|
| 3 | 0:1 |
| 7 | 1:2, 3:4 |
| 11 | 12:12, 15:8 |
| 19 | 39:24, 58:18, 63:12 |
| 23 | 93:90, 99:20 |
| 27 | 91:24, 136:132 |
| 31 | 94:16, 125:16, 156:48, 187:24, 195:16 |
| 43 | 216:24, 259:24, 345:120, 388:60, 399:24 |

In particular at Paley-7 the genuine signatures are (3,3,3) for the two toroidal rotation systems and (3,3,7) for the four genus-three rotation systems. For the latter there are seven triangular faces and three heptagonal faces, giving an explicit oriented K₇ map on a genus-three surface with odd affine group 21. This does not assert the surface is uniquely the Klein quartic, that its full automorphism group is G, or that every Hurwitz symmetry preserves the tournament. It explains the geometric echo of 3 and 7 with the actual branch and face registers.

At Paley-27 the ternary characteristic allows a fixed difference face to close after exactly three steps. This gives the low genus 91 in the two mixed types, rather than pretending the order of the multiplier 1 is a monogon. The q=125 number (≡1 mod4) does not give this Paley tournament because −1 is a square; its relation to Pollock and cubic Moore structures requires a different carrier.

## 4. Replay and archive boundaries

Directly constructed 2,697 cyclic orders at q=3,7,11,19,23,27,31,43,47,59,67, and followed 414,666 literal face cycles. All lengths, counts and genus histograms agree. For q=27 field arithmetic uses F₃[z]/(z³−z−1). The small prime replay below is self-contained; the same algorithm with field operations gives q=27.

```python
from math import gcd
from collections import Counter
for q in (3,7,11,19,23,31,43,47,59,67):
    d=(q-1)//2
    def ord(x):
        j=1; y=x%q
        while y!=1: y=y*x%q; j+=1
        return j
    a0=next(x for x in range(1,q) if ord(x)==d)
    S={pow(a0,j,q) for j in range(d)}; hist=Counter()
    for j in range(d):
        if gcd(j,d)!=1: continue
        a=pow(a0,j,q)
        for b in range(1,q):
            if b in S: continue
            ib=pow(b,-1,q)
            def rho(t): return (b*t if t in S else a*ib*t)%q
            r,s=ord((-a*ib)%q),ord((-b)%q)
            R,T=r if r>1 else q,s if s>1 else q
            seen=set(); faces=0
            for x in range(q):
                for y in range(1,q):
                    if (x,y) in seen: continue
                    xx,yy=x,y; L=0
                    while (xx,yy) not in seen:
                        seen.add((xx,yy)); L+=1
                        xx,yy=(xx+yy)%q,rho((-yy)%q)
                    assert (xx,yy)==(x,y) and L==(R if y in S else T)
                    faces+=1
            assert faces==q*d//R+q*d//T
            hist[1+(q*d-q-faces)//2]+=1
    print(q,sorted(hist.items()))
```

The source's Mersenne iteration 2→3→7→127 is arithmetically valid, but trace values are not automatically forbidden Hamilton counts; finite-angle numerical proximity of k-nacci eigenvalues does not give a triangle-group presentation. Also K4 has six undirected edges or tournament arcs, not twelve; the order-120 icosahedral reflection group differs from its order-60 orientation-preserving rotation group. Actual hyperbolic triangle vertices lie in the disk, not outside according to the tangent of their angle. The Hurwitz triangle theorem uses rotations about distinct points with the appropriate group relation, not three commuting rotations about a common center.

Three archive lenses:

* [Farey V4 theta channel and Hurwitz CRT sidecar](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/01-canon/theorems/THM-2632-farey-v4-theta-channel-and-hurwitz-crt-parity-sidecar.md): keep the actual oriented comparison labels before imposing a quotient.
* [Heawood/Fano flow obstructions](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/05-knowledge/results/geometry_flow_obstructions_20261004.md): a Paley-7 face system has genuine incidence constraints, not a generic equality of symmetry groups.
* [Paley ribbon genus blindness](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/07-reflections/genus-blindness-the-cancellation-is-across-cycle-rank.md): an averaged spectral count does not determine a physical rotation system.

The peer [genus-two ordinary order-five metagraph](https://github.com/eliottcassidy2000/each-problem/commit/1bf5c6807217ae09bcd4232fc18c8803c9f84ead) concerns a different graph but likewise illustrates the need for an actual cyclic neighbor order to certify genus. The next question is the optimum genus under smaller affine subgroups when the two square orbits can split, rather than under the full named group. No Moore57, forbidden Hamilton, Catalan–Mersenne, or Pollock conjecture is proved here.
