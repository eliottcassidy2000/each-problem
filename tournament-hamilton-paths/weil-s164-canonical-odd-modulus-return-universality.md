# S164 canonical guard returns cover every modulus coprime to 2

Source: [S164 canonical returns](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session164_emergent_20261103/profile_algebras/CANONICAL_RETURNS.md) and [guard algebra](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session164_emergent_20261103/profile_algebras/GUARD_ALGEBRA.md). This proves modular universality of the **canonical return multipliers** in the source's actual C/D attachment language, for every odd modulus. It does not prove realization of every positive odd integer exactly, and does not contradict the source's exact missing multipliers 11 and 13.

Write endpoint state as (s,u,d), with physical strong guard moves C(s,u,d)=(u,s+u+d,s), D(s,u,d)=(s+d,2u,0). On the plane d=0, the three positive words A=D, B=CCD, F=CCCCD, read in attachment order, act on the column (s,u) by matrices
A=[[1,0],[0,2]],
B=[[1,2],[4,4]],
F=[[5,6],[12,14]].
Their determinants are 2,-4,-2 respectively. Thus all three are invertible over Z/M for every odd M, and each inverse is represented there by a positive power of the same **physical** word. No negative attachment is used on an actual tournament.

There are two exact rational matrix identities (lowercase letters indicate inverses in the following displayed words only, and each word acts left-to-right):
AFabaFaB = [[1,0],[3,1]],
ABaFabaF = [[1,3],[0,1]].
They can be checked by direct multiplication (for left-to-right words multiply each new matrix on the left). In particular both lower and upper shears by three are available modulo every odd modulus using actual positive attachment words. The identities are in Z[1/2], so their reductions are defined even at powers of three.

## All residue multipliers

Start at canonical (1,2,0). Factor M=3^k m with gcd(m,6)=1, and prescribe c mod M.

When k>=1, choose an initial positive word reaching a vector (s,u) whose sum is c mod 3 and whose s is a 3-unit:
- c=0 mod3: empty word, (s,u)=(1,2);
- c=2 mod3: A gives (1,4);
- c=1 mod3: B² gives (29,68).
When k=0 use the empty word. These vectors are primitive mod M (all initial transformations are invertible).

Any power of the lower shear L(3) by a multiple of m acts trivially modulo m. Because s is a 3-unit and c-s-u is divisible by 3, we can take such a power to make s+u=c modulo 3^k (for k=0 skip this step). Conversely powers of the lower and upper shears by multiples of 3^k act trivially modulo 3^k and realize arbitrary elementary shears modulo m: 3^(k+1) is a unit mod m.

Here is an explicit elementary orbit argument over Z/m, avoiding abstract group classification. For a primitive pair (s,u), choose a scalar t by CRT so s+t u is a unit at every prime dividing m (if s is already a unit locally choose t=0; otherwise u is a unit and choose t=1). Apply the corresponding upper shear. With s now a unit, a lower shear sets u=1. An upper shear then sets s=1, and a final lower shear sets u=c-1. These are all available while fixing the 3^k coordinate. Consequently the physical word has d=0 and H=s+u congruent to c modulo M.

Finally append CD. The source's canonical reset identity is D(C(s,u,0))=(s+u,2(s+u),0). Therefore the resulting word has canonical multiplier s+u congruent to c, as claimed, on the canonical ray. It is a literal finite sequence of strong vertex attachments. The output starting at the initial triangle has H=3(s+u), not s+u. For M with a factor of three the full Hamilton counts of canonical states are necessarily divisible by 3; only the multiplier is unrestricted. For M coprime to 6 the actual output counts also cover all residues. For even M, no even multiplier is possible because it is itself a tournament Hamilton count (the source's characterization), and this proof makes no claim about which odd residues are available there.

This is a modular canonical-state closure theorem, not the much harder additive exact-count or all-three-branch closure. Inverses may require many positive attachments, because they are represented only modulo M. The construction can be repeated on any multiple of the canonical ray, retaining the exact guard class.

## Exact checks
The asserted matrices and shear identities were derived by rational matrix multiplication without numerical approximations. For verification, the following Python checks the two identities modulo every odd M<=101, including composite moduli:
```python
for M in range(3,102,2):
    A=(1,0,0,2);B=(1,2,4,4);F=(5,6,12,14)
    def mul(X,Y):
        a,b,c,d=X;e,f,g,h=Y
        return ((a*e+b*g)%M,(a*f+b*h)%M,(c*e+d*g)%M,(c*f+d*h)%M)
    def inv(X):
        a,b,c,d=X;z=pow((a*d-b*c)%M,-1,M)
        return d*z%M,-b*z%M,-c*z%M,a*z%M
    G={'A':A,'B':B,'F':F}
    G.update({x.lower():inv(G[x]) for x in 'ABF'})
    for w,target in [('AFabaFaB',(1,0,3%M,1)),('ABaFabaF',(1,3%M,0,1))]:
        Z=(1,0,0,1)
        for x in w:Z=mul(G[x],Z)
        assert Z==target
```
