# S198: complete reset-free primitive-source transport at every odd modulus

**Proved.** Three fixed physical loop words suffice to move any primitive source in the endpoint-complete Z chart to every primitive residue vector modulo any odd integer, while preserving exact integral content. This is congruence transport, not exact integer membership or universal Chan–Pak coverage.

Sources: [S198 guide](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S198.md), bilinear-descent/PROOF.md, source-coverage/PROOF.md, pair-obstructions/PROOF.md, primitive-branching-barrier/PROOF.md and target43-replacement/PROOF.md. In particular S198 source membership is physical, and its nonsemilinear obstruction remains intact. Later S205 already has OJ=JZ, not claimed as new. Roots S107 affine mixture rank, S114 same-slope hidden phase, S170 integral jets, S196 marked port. Peer Shannon Nov06 S13 [odd-modulus tail mixing](https://github.com/eliottcassidy2000/each-problem/commit/5b42f398383baaccfcf5559ccf93ed5ab862ac0e), Hadamard S6015 [actual carry kernel](https://github.com/eliottcassidy2000/each-problem/commit/998d71a743934dc0fa0edf8e691b5180cd2994eb). This result retains a named source profile instead of a scalar residue.

## 1. Three invertible actual loop words

Inherited positive coordinates (a,f,e,p) satisfy D=a+2e+p, E=e, U=a+f+2e+2p, d=e+p. Physical words O,Z,J act as
```
O(a,f,e,p)=(a+e,a+2f+e+2p,0,e+p)
Z(a,f,e,p)=(2a+f+e+p,f,e+p,0)
J(a,f,e,p)=(f+p,0,a+e+p,e).
```
All are actual one-vertex additions preserving root-start count one. Take the Z chart p=0, including any physical endpoint-complete state there. In unimodular coordinates (x,y,z)=(a+f+e,f,e) one has
```
D=x-y+z, E=d=z, U=x+z.
```
The following three loop words (letters executed in displayed order) return to p=0:
```
A = Z   = [[2,0,0],[0,1,0],[0,0,1]]
B = OZ  = [[4,0,2],[1,1,0],[0,0,1]]
C = JOZ = [[6,-2,6],[1,0,2],[1,-1,1]].
```
Determinants are 2,4,4. On the original three-coordinate faces (a,f,e,p), the restricted determinants of O,Z,J from each last-letter chart are
```
          next O  Z  J
previous O     2  2  0
         Z     2  2 -1
         J    -2  0  1
```
using the natural order of surviving coordinates. Thus the chosen loops avoid every rank-dropping transition OJ and JZ. Since D is odd on actual sources, their integral content is odd. Each invertible chart transition of determinant ±1 or ±2 preserves every odd prime valuation of the gcd (inverse over Z_l), and no even factor can appear. Every physical execution of the three loops preserves exact content, even at intermediate moves. In particular a primitive seed remains primitive indefinitely.

Let m be odd; over R=Z/mZ these loop matrices are invertible. Their positive-word monoid equals the group they generate because each inverse is a positive power in the finite matrix group. All algebraic group words below therefore become physical append-only recipes at the selected modulus. This does not claim a negative matrix entry describes a physical negative-coordinate source: the actual loop coordinates satisfy the inherited cone throughout.

## 2. The coprime-to-6 part, with independent local control

Write m=3^k b with gcd(b,6)=1 (b=1 allowed). We show the group contains elementary matrices on the b-component and the identity on the 3^k-component. Use E_ij for the matrix unit, and
```
U(u,v,w)=I+u E13+v E21+w E23.
B A^(-2) = U(2,1/4,0)
A (B A^(-2)) A^(-1) = U(4,1/8,0).
```
All fractions have denominator a power of two, hence valid. U multiplication adds u,v and adds w+w'+v u'. Its commutator is U(0,0,v u'−v' u), up to the harmless sign convention for commutator order. For these generators the central parameter is 3/4. A power N has first two coordinates Nu,Nv and central Nw+binom(N,2)vu. Choose N divisible by 3^k, with arbitrary value modulo b by CRT; the corresponding powers are therefore identity modulo 3^k. On b, their first two coordinate vectors have determinant -3/4, a unit. Using arbitrary exponent choices and adjusting the central coordinate with the commutator (also raising it to a suitable power) constructs every U(u,v,w) modulo b while fixing the 3^k component. This gives all local E13,E21,E23 transvections.

Conjugate the localized I+tE13 by C. C e1=(6,1,1)^t, and the third row of C^(-1) is (-1/4,1,1/2). Conjugating further by I−6E13−E23 (localized on b) sends the column to e3 and the row to (-1/4,1,0). Thus we have I+t(-E31/4+E32) acting on b only. Conjugating by I+sE21 changes the row to (-1/4−s,1,0). Taking products with inverse yields all E31 transvections (choose s=1); combining gives E32 too. Finally the commutator of E13 and E32 gives all E12 transvections. Thus every elementary transvection is available on b while fixing the other shore.

Over each local prime-power ring a primitive vector (coordinates generating the unit ideal) has at least one unit coordinate. Row elimination, including determinant-one swaps and diag(u,u^(-1),1) factored into elementary matrices, takes it to e1. CRT combines the coefficients independently at its prime-power factors to do the same on b. This proves localized transitivity for any primitive target on b.

## 3. The exceptional 3-primary part

The image of A,B,C modulo3 is all GL_3(F3). Here is a complete small certificate, given as executable pseudocode:
```
Q=[I_3]; seen={tuple(I_3)}
for G in Q:
    for M in [A,B,C]:
        H=(M*G) mod 3
        if tuple(H) not in seen:
            seen.add(tuple(H)); Q.append(H)
return len(Q)
```
Actual replay returns 11,232=(27−1)(27−3)(27−9), the order of GL3(F3). All products are 3×3 matrices over the literal field, all invertible. Thus all 26 nonzero vectors are one orbit.

For j>=1, by the binomial expansion or LTE,
```
A^(2*3^(j-1)) = I+3^j E11 mod 3^(j+1).
```
For every g modulo3 in GL3, choose a word in the three generators giving it, then conjugate this power by the word. Its action mod3^(j+1) is I+3^j (g E11 g^(-1)). The projectors g E11 g^(-1) are exactly rank-one operators u l where u is nonzero, l is a linear functional, l(u)=1. For any nonzero vector v modulo3 and any basis vector u, choose l(v) nonzero as well: if v is a nonzero multiple of u this is automatic, otherwise assign both independent values 1. Therefore the vectors (g E11 g^(-1))v span F3^3. Products of these near-identity operations add their corrections at order 3^j, and powers supply both nonzero scalars. Inductively a match modulo 3^j can be repaired to every lift modulo 3^(j+1), with no earlier residue changed. This proves transitivity on the primitive vectors modulo all 3^k.

To transport a primitive vector modulo arbitrary m, first use a word to match the requested 3^k component. This word may change its b-component, but invertibility preserves its primitivity there. Then use section2's localized elementary matrices to fix the b-component while leaving the matched 3^k residue unchanged. All words are translated to positive powers at the FULL modulus m, not independently chosen incompatible words.

**Theorem.** From any actual primitive Z-chart source, these fixed three loop words reach every primitive triple modulo every odd m, and all intermediate source states are actual and primitive. No resets are needed. Their residue orbit has exactly Jordan totient J_3(m)=m^3 prod_(ell|m)(1−ell^(-3)) points. The primitive vector orbit, not necessarily the entire matrix group over composite m, is being asserted.

## 4. A scalar consequence with a fixed primitive left source

Take left source t=(D,E,U,d)=(1,0,2,1), an actual transitive edge. For a source w in the Z chart with triple (x,y,z), S198's C2 N-form gives
```
N(t,w)=9x−3y+5z.
```
For any residue r modulo odd m, choose primitive triples locally: at a power of3 set x=1,y=0 and solve 5z=r−9; otherwise set x=1,z=0 and solve −3y=r−9. CRT gives a primitive triple modulo m. Start with the actual rooted triangle (3,1,3,1) in the Z chart (x,y,z)=(2,0,1) and apply the theorem. All sources stay integral primitive, including t. Therefore already ONE fixed left input and a reset-free source family cover every odd-modulus scalar residue. The archived all-modulus scalar constructions have a different, broader collection of templates; this result preserves a complete primitive rank-three source register. Because all resulting H are odd, the same statement covers the parity-compatible residues modulo 2m.

## 5. Independent finite controls and limits

Forward BFS using A,B,C on the residue-vector seed (1,0,0) has orbit sizes m:J_3(m) exactly
3:26, 5:124, 7:342, 9:702, 11:1330, 13:2196, 15:3224, 17:4912, 19:6858, 25:15500, 27:18954, 31:29790, 33:34580, 35:42408, 49:117306, 81:511758. The 3-primary matrix certificate enumerated 11232 literal matrices; no asymptotic transitivity assumption is made. Matrix formulas and unit commutators are exact over Z[1/2]. The small prime3 is treated by finite GL census and a uniform lifting proof, not by extrapolating prime-power scans.

This is a proof of a fully primitive **modular observer orbit**, not source recognition over the ordinary integers. The finite-group inverse words may be extremely long; no short inverse exact-target algorithm, no density claim, and no proof of Chan–Pak or Collatz is implied. In particular modular transport cannot erase S198's polynomially dense primitive-pair affine-child obstruction.
