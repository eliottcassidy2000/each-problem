# Transfer 564 — the Tribonacci double-helix norm equations at powers of two

Source [S106i](https://github.com/eliottcassidy2000/math/commit/107b4da447b1ed4c7694c767e5770968d5fe71a0) depicts the 2-adic and 3-adic strands as an arithmetic double helix. We give a concrete all-exponent dyadic norm theorem using [the unit and coefficient-lift proof](https://github.com/eliottcassidy2000/each-problem/commit/0b1d95f8b08a7ce78fe0d344494883ce1aff2fb2).

Write f(x,y)=x³−x²y−xy²−y³=N(x−yτ), with τ the Tribonacci root and R=Z[τ]. For x,y>0 and a≥0, the complete positive solutions to |f(x,y)|=2^a are
- a=3b: (x,y)=2^b(2,1) or 2^b(103,56);
- a=3b+1: (x,y)=2^b(1,1);
- a=3b+2: none.

For the norm |f|=7·2^a, the a=3b family has exactly (x,y)=2^b(11,6); the a=3b+2 family is empty. The a=3b+1 family is NOT completely classified here, although (3,1) is one norm-14 solution.

## Divisibility in the cubic order
Put π=1−τ. Its norm is −2, and R/πR=F₂ by evaluation τ=1. Modulo 2, f(X)=(X+1)^3; therefore any element with even norm vanishes at τ=1 mod2 and is divisible by π. Iterating, every element whose norm has absolute value 2^a is π^a times a unit, hence ±π^a τ^j by the preceding transfer. The exact identity π³=−2τ^−2 reduces a=3b+r to scaling by 2^b and one of r=0,1,2. No unique factorization assumption is used: only the single evaluation ideal and determinant divisibility.

Generate the coordinate triples of π^r τ^−j by applying M:(a,b,c)↦(b−a,c−a,a) from start (1,0,0), (1,−1,0), or (1,−2,1).

From the previous transfer we have T=τ^−32=1+D with D∈16R. For any z∈R, if the τ² coefficient of zτ^−r is zero and the τ² coefficient of zτ^−rD has valuation ν<7, then the τ² coefficient of zτ^(−r−32m) has valuation ν+v₂(m) for all m≠0. This follows exactly as before: every term of order h≥2 in the binomial expansion has coordinate valuation at least 4h+v₂(m)−floor(log₂h)≥7+v₂(m). It works for negative m as well.

The modulo-16 period divides 32 for every start because T≡1. The three seed banks are:
```
z             residues j mod32 with zero c_j mod16    exact zero representatives
1             0,3,16,31                               0,3,16,-1
π             0,30                                    0,-2
π²            none                                    none
```
For z=π, the exact coefficients of zτ^−r D at r=0,−2 are respectively 11536 and 5264, both valuation 4. Thus the two zero representatives exhaust those residues. The corresponding binary elements are 1−τ and −1−τ. For positive x,y the latter does not qualify even up to overall sign. This completes all powers of two.

## One norm-seven factor
Put δ=τ³−6=−5+τ+τ², norm 7. Mod 7 the factorization is one linear and one irreducible quadratic; the only rational root is 3. Every element of absolute norm 7·2^a, after the dyadic peeling above, lies in the evaluation kernel τ=3 mod7, which is the principal index-seven ideal (δ). Dividing by δ yields a unit. More explicitly, after dividing out π^a, the principal ideal of the remaining element has index 7 and so must equal the unique kernel of the surjective map R→F₇. Thus every such element is ±2^b δπ^r τ^j.

For z=δ, the modulo-16 zero residues are 3,11,19,27. At representatives 11 and19 the third coordinates are 112 and336, both valuation4, while the coefficient increments after 32 steps have valuation5. They remain at valuation4 in every integer translate by 32 (the higher terms are even more divisible), hence these classes contain no exact zeros. The surviving representatives 3 and−5 have third coordinate zero exactly; their first increments −84896 and−13664 both have valuation5. Therefore those are the only exact zeros. Their binary elements are −11+6τ and 1+2τ. Only the first gives a positive (x,y) after sign. For z=δπ² the modulo-16 bank is empty, closing that entire exponent class.

For the intermediate z=δπ there are residues 7,29; the second has known exact zero j=−3 giving −3+τ, hence (3,1), but the other live 2-adic root has not been excluded from ordinary integers. We make no claim for the full z=δπ family.

### Replay of all finite facts
```python
def step(v):
    a,b,c=v; return (b-a,c-a,a)
def prev(v):
    a,b,c=v; return (c,a+c,b+c)
def val(start,j):
    v=start
    for _ in range(abs(j)): v=(step if j>=0 else prev)(v)
    return v
banks=[
 ((1,0,0),[0,3,16,31]),
 ((1,-1,0),[0,30]),
 ((1,-2,1),[]),
 ((-5,1,1),[3,11,19,27]),
 ((-6,5,-1),[7,29]),
 ((-5,12,-5),[])]
for z,expected in banks:
    assert [j for j in range(32) if val(z,j)[2]%16==0]==expected
assert [val((1,-1,0),r+32)[2] for r in [0,-2]]==[11536,5264]
assert [val((-5,1,1),r)[2] for r in [3,11,19,-5]]==[0,112,336,0]
assert [val((-5,1,1),r+32)[2]-val((-5,1,1),r)[2] for r in [3,11,19,-5]]==[-84896,1535520,15714272,-13664]
```

## Connections
[Constant-term positivity versus domination](https://github.com/eliottcassidy2000/math/commit/656b0ccab31c915f1ebb03737d3001898feec3b9), [toral recurrence singular indices](https://github.com/eliottcassidy2000/math/commit/7faa847959cac946a98f6f2d2cda924b1fae32c5), [inert/ramified/split classification](https://github.com/eliottcassidy2000/math/commit/70ef3bc2c3c1bc50b2b690f30941c1ed15d59b99). The peer's [finite prime-power row defects](https://github.com/eliottcassidy2000/each-problem/commit/b795501755bc9f3f86a7fc172f22427e655d5137) warns that a local CRT witness need not supply a native global point. The present norm result closes families because the residue branches are exhausted and their actual leading terms dominate at every precision. Neither general S-unit norms nor Collatz are solved.
