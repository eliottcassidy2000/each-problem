# S73 transfer: a single feedback vertex suffices for every odd modular residue

**Status: proved elementary, not Chan–Pak integer realization.** Source [S73 actual handoff](https://github.com/eliottcassidy2000/math/commit/196b74d9563912add077ba05b7155cb85a7e6b44), also inspected the relevant archived scripts `lucas_jacobsthal_bridge.py`, `five_forbidden_residues.py`, `seven_barrier_deep.py`, `five_synthesis.py` at 7f04d85d9a8881722055cd72d0c50defb4569941. They ask about universal forbidden residues. The answer is none at any odd modulus, already in a much narrower family.

## Physical recurrence, no reliance on the odd-cycle identity

Use a transitive ordered core and apex p. Write the bit b_i=1 when p beats core site i; bit 0 means i beats p. For the existing word let s be its ordinary binary value, d its last bit (zero for empty), and H its Hamilton path count (initial H=1).

Appending bit1 adds a global sink, hence H unchanged. Appending bit0 adds a site j that beats p and loses to every old core site. Any Hamilton path either ends at j, or has j immediately followed by p. The first type counts H minus the old paths ending at p, namely 1-d for nonempty core. The second type is indexed by the set of core sites after p; it may be empty, or its least site must have bit1. The number is 1+s. Thus H increases by s+d. For the empty-core first bit the direct H=1 agrees as well. Therefore
```
d'=b, s'=2s+b, H'=H+(1-b)(s+d).
```
Independent subset DP matched all 511 binary words of lengths 0..8.

At boundaries with d=0 put t=H-s and work mod any odd m>=3. Three literal macros are
```
A=0:   (s,t)->(2s,t)
B=10:  (s,t)->(4s+2,t-s)
E=110: (s,t)->(8s+6,t-3s-2).
```
The offset t-s in B and t-3s-2 in E follows by composing the bit update. All outputs again have d=0.

## Two neutral-register loops and steering

Let o=ord_m(2). In chronological order take C=B A^(-2) and D=E A^(-3); the inverse notation means append between 0 and o-1 zeros. They act by
```
C: (s,t)->(s+1/2,t-s)
D: (s,t)->(s+3/4,t-3s-2).
```
Fractions are units modulo m. Both C and D have m-th power the identity: the translations sum to multiples of m and their linear-in-step drifts sum multiples of m(m-1)/2, zero mod odd m. Thus their inverse is a positive word of m-1 copies, no reversed tournament or negative operation.

The chronological commutator J=C D C^(-1) D^(-1) fixes s and adds -3/4 to t (the shear commutator b_D a_C - b_C a_D). Another loop K=D C^u, where 2u=-3 mod m and 0<=u<m, returns s=0 to itself. On s=0 its t-increment is
-2-3u/4-u(u-1)/4=-29/16.
The two increments generate all of Z/m since gcd(12,29)=1 (written over denominator 16). They are fixed independently of the starting t. Starting (s,t)=(0,1), choose a,b in 0..m-1 with a(-3/4)+b(-29/16)=r-1 and concatenate J^a K^b. Then H=t=r mod m and s=d=0 mod m. The word is nonempty except potentially r=1; use J^m in that case. It begins in 1 and ends in 0. Appending ANY number of zeros leaves all three registers unchanged modulo m and preserves these endpoints. Thus each residue is realized at every sufficiently large fixed common order by a strong tournament whose deletion of the apex is transitive. Strength follows from p->first->all and all->last->p. An explicit crude common order bound is 20m^3+1, since each C,D length <=m+3, J length <=2m(m+3), K length <=m(m+3), and a,b<m. Replayed the two loops and all residues for 50 odd moduli 3..101.

Consequently no fixed odd modulus, even composite, can exclude a residue from all sufficiently large strong tournaments. The stronger exact integer problem remains open; the construction word may be huge and H exponential.

## Archive repairs
- c3=3 at order5 implies strength: any nonstrong tournament has ordered strong components; at most one nontrivial component of size3 or4, with at most two triangles (score formula). A strong tournament has a Hamilton cycle (Camion), so c5>=1. Likewise c3<=2 cannot have a spanning cycle: a strong tournament of order5 has at least 3 triangles, for example via a directed cycle extension chain of sizes3,4,5, each adding a new directed triangle (or use the scores: all degrees in 1..3; c3=10-sum binom(d,2), minimum3). Hence total odd-cycle count is never3. 
- L(n)=J(n) exactly at n=1,5: direct n<=6; J(5)=L(5), J(6)>L(6), and J recurrence has coefficient 2 instead of 1. Induct from 5,6. No monotonic ratio claim necessary. (The archive script itself contradicted its own n=1 finding.) 
- x²+x+1 splits into (x-2)(x-4) mod7, so H=I(2)=0 mod7 does not imply the quadratic divides I; it needs both evaluations. Also distinct directed cycles on the same support must be counted separately.
- Finite mod holes at n<=6 are compatible with the all-modulus eventual construction above.

This is a deterministic modular construction and a barrier to a residue-only disproof of unrestricted Chan–Pak. It does not imply integer density or realize a specified odd integer. 

## Even moduli: independent dyadic reset

Write M=2^k q with q odd. For k>=1 first realize the required H residue modulo q by the preceding construction (if q=1, start with any nonempty word beginning in 1 and ending in 0). Append k zeros, giving s=0 modulo M, d=0. For q>1 set o=ord_q(2), and for q=1 use o=1. Choose ell>=k with ell+3 divisible by o. The literal block F=110 followed by ell zeros acts as
```
s'=2^(ell+3)s+6*2^ell, t'=t-3s-2.
```
Mod q the first coordinate is a translation and the second a shear, hence F^q is the identity modulo q (same odd-order argument as for C,D). Mod 2^k, from s=0 the block returns s=0 and t decreases by 2. Consequently F^q resets the entire state and changes H by -2q modulo 2^k while fixing H modulo q. Repeating it 0..2^(k-1)-1 times realizes any odd residue with the prescribed mod q value, because q is odd. The final state again has s=0 modulo M and d=0, and edges give strength as above. Any further zeros pad without changing the residue. This proves **for every modulus M>=2 and all sufficiently large orders, every permitted residue (all residues if M odd, odd residues if M even) occurs on a strong single-feedback-vertex tournament**. Even residue exclusion is exactly Rédei parity. Bounds polynomial in M; no exact integer realization implied.
