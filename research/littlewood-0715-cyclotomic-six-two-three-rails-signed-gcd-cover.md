# The sixth cyclotomic norm has exact two-three rails, a signed gcd law and a directed cover

Transfer 715/5413. Source [Kind-Pasteur S116m3](https://github.com/eliottcassidy2000/math/commit/50af0ab0d93cfa406e001b8a82a7505dc54f6e4e), eisenstein_splitting_s116m.py. The exact values Phi_6(3)=7, Phi_6(5)=21 are retained. The polynomial is x²-x+1, with roots -omega,-omega², not omega,omega²; 21=N(5+omega), and is indeed a norm (though not prime). The equality between the Paley11 orbit count 1729 and its splitting-prime product is numerical rather than a general orbit theorem. We derive a full two-dimensional cyclotomic address and its actual lattice graph cover.

## 1. Exact rational gcd and factor clock

Fix integer A>=2 and positive n. Set
```
B_n=Phi_6(A^n)=A^(2n)-A^n+1.
```
Then for g=gcd(n,m),
```
gcd(B_n,B_m)=B_g, if v2(n)=v2(m) and v3(n)=v3(m);
             3, otherwise if A=-1 mod3 and n,m are odd;
             1, otherwise.
```
Thus every fixed 2,3-valuation rail is strongly divisible in its remaining index t (coprime to six). Distinct rails share at most a single ramified 3.

Proof and more precise local clock: B_n is odd and is prime to A. For a prime power p^e with p!=2,3, p^e|B_n iff A^n has exact order six in the units modulo p^e. Indeed (A^n+1)B_n=A^(3n)+1, and if p|B_n then A^n+1 is a unit (their common prime divisor would divide three); conversely order six implies A^(3n)=-1 mod p^e since the unique involution is -1, and A^n+1 is a unit as reduction modulo p retains its order six (the reduction kernel is a p-group). Write ord_(p^e)(A)=2^u3^v c with gcd(c,6)=1. Then the condition becomes
```
u,v>=1,  v2(n)=u-1,  v3(n)=v-1,  c divides n.
```
In particular every nonramified prime factor is 1 mod6, and for every prime power its exact support is a single two-three valuation rail. If p^e divides both terms it must divide B_g when the rails match, and the converse is immediate. For p=3, substitution modulo9 gives v3(B_n)=1 iff A^n=-1 mod3, otherwise zero. This is exactly the stated seam condition. It proves the gcd for all positive indices and bases, including the exponent-one ramification.

A two-dimensional primitive-factor grid results by using n=2^i3^j, i,j>=0. Each cell is Phi_(2^(i+1)3^(j+1))(A), by the elementary cyclotomic substitution identity. By [Zsigmondy's classical primitive-divisor theorem, as stated in Lucchini–Moscatiello–Spiga, Theorem 2.2](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/00CB15A420148CB9BE84C79DA82DEB03/S0308210520000062a.pdf/bounding-the-maximal-size-of-independent-generating-sets-of-finite-groups.pdf), each cell has a prime of exact order 6n, hence a fresh split prime, except A=2,n=1. Different cells cannot share any of these nonramified primes. The entire grid shares a 3 only along i=0 when A=-1 mod3. The theorem supplies new prime *factors*, not prime-valued cyclotomic terms.

## 2. A signed Eisenstein gcd, including the ramified seam

In R=Z[omega] let zeta=-omega have order six, and set Z_n(epsilon)=A^n-zeta^epsilon for epsilon=+1 or -1. Its norm is B_n. For g=gcd(n,m), u=n/g,v=m/g, there are two cases:
```
If epsilon*v = eta*u mod6:
    gcd_R(Z_n(epsilon),Z_m(eta)) is associated to Z_g(delta),
    delta=epsilon*u^(-1)=eta*v^(-1) mod6, delta in {+1,-1}.
Otherwise:
    gcd norm is 3 precisely when A=-1 mod3 and n,m are odd,
    and is 1 otherwise.
```
The compatible condition implies gcd(uv,6)=1: if one reduced index were divisible by two or three, the congruence forces the other to be, contrary to gcd(u,v)=1.

Proof directly in the ring: let a common ideal divisor D be given. A is invertible modulo D. The residues A^n=zeta^epsilon and A^m=zeta^eta imply zeta^(epsilon*v-eta*u)=1 mod D. In the compatible case, Bézout on u,v gives A^g=zeta^delta mod D, while raising Z_g's root relation to u and v proves divisibility by Z_g. In the incompatible case, zeta^d-1 for d=1,...,5 has norm 1,3 or4. A common divisor of odd norm can therefore only lie at the prime over three. The valuation is determined by B_n and B_m from §1, which gives the formula. In particular no nonramified shared rational factor can appear in the wrong conjugate packet.

A useful coherent convention follows. For fixed i,j set n=2^i3^j t with gcd(t,6)=1, and let epsilon=t mod6 interpreted as ±1. Then the signed representatives Z_n(epsilon) satisfy literal Gaussian-analogue strong divisibility over the *Eisenstein* ring:
```
gcd_R(Z_(2^i3^j t)(t mod6), Z_(2^i3^j s)(s mod6))
  is associated to Z_(2^i3^j gcd(t,s))(gcd(t,s) mod6).
```
Indeed the reduced indices are units mod6, so their factors cancel in the compatibility equation. This corrects the chronological twist rather than identifying a branch by its rational norm. At A=3, n=1,m=5, B_1=7 divides B_5=58807; the natural uncorrected Z_1(+),Z_5(+) are coprime, while Z_1(+) divides Z_5(-). This is a concrete sign loss even on one rail.

## 3. The literal directed cover and its blind port

Each principal quotient R/(Z_n(epsilon)) is the cyclic ring Z/B_n: its defining element has an omega coefficient a unit (in the minus case, write A^n-1-omega), and the reduction omega is -A^n for epsilon=+1 and -A^(-n) for epsilon=-1 (these are inverse units; equivalently -A^n and its square). Norm equals the index. More directly, A^(2n)-A^n+1=0 mod B_n, so -A^n is a cube root of unity; the other sign sends it to the inverse.

On the additive quotient take arcs whose steps are {1,omega,omega²}. Unless B_n=3, these are three distinct steps, disjoint from their negatives since B_n is odd and the cube-root group has odd order. The digraph is strong (the step 1 suffices). At B_n=7 it is exactly the Paley7 tournament with steps {1,2,4} under the norm7 quotient. At B_n=21 it has steps {1,4,16}, hence is a three-out/three-in circulant, *not* a tournament. At B_n=3 the three marked steps collapse to a single arc direction.

If n|m with q=m/n coprime to six, then B_n|B_m and the reduction of additive residues is a directed graph covering whenever B_n>3: the three outgoing and incoming neighbors map bijectively because A^m=(A^n)^q and q=±1 mod6. The last two marked ports are fixed when q=1 mod6 and interchanged when q=-1 mod6. The step *set* is identical in either case. Thus the unmarked graph completely erases this chirality, even though the signed gcd theorem detects it. A covering tower on the corrected rail preserves the port names. This builds actual directed graph maps rather than claiming a relation between the Hamilton forbidden counts 7 and21.

## 4. A separate exact cube-sum obstruction

The source associates 1729=7*13*19 with the Paley11 path-orbit count. The two cube representations have a literal Eisenstein splitting:
```
1729=1³+12³=(1+12)(1²-1*12+12²)=13*133;
1729=9³+10³=(9+10)(9²-9*10+10²)=19*91.
```
The primitive norm factors are respectively 7*19 and7*13. In general for positive x,y with N=x³+y³, set s=x+y, t=N/s. Then s³>N and s³<=4N, because t=s²-3xy is strictly below s² and at least s²/4. Also 4t-s²=3(x-y)². Conversely a divisor s in this interval that yields a nonnegative square d²=(4t-s²)/3 with d<s and d=s mod2 yields the integer pair ((s+d)/2,(s-d)/2). At 1729 the only divisors in the interval are 13 and19, both passing the test, so these are exactly its two positive unordered representations.

For the entire Phi_6 rail where A=-1 mod3 and n is odd, B_n=3 mod9. It **cannot be the sum of even signed integer cubes**, because cubes mod9 are 0,±1 and no two sum to3. Thus Phi_6(5)=21 has a genuine ramification obstruction to cube sums, whereas Phi_6(3)=7 is prime (not a sum of two positive cubes, although 2³+(-1)³=7). Neither obstruction explains the tournament Hamilton gaps; it explains precisely one arithmetic role of the two numbers without merging unrelated notions of forbiddenness.

## 5. Replay and archive lenses

Independent exact checks: all A=2,...,20 and all n,m=1,...,30, giving 17100 integer gcd comparisons and 68400 Eisenstein Euclidean gcd comparisons (all four orientation choices). For the latter use nearest-integer rounding of the two quotient coordinates; the residual norm lies strictly below the divisor norm. Every comparison agrees with the formula. The A=3,n=1,m=5 witness and the quotient step computation can be checked directly with the displayed integers.

Three archive connections:
- [Eisenstein unit-Cayley P7 alongside C3/T5](https://github.com/eliottcassidy2000/math/blob/e6c7a1d60a7c0f813170814d8c6f054807004841/05-knowledge/results/unifying_binary_dependence_free_bits_7_15_56_20261028/README.md): the special quotient really is P7; higher modulus gives a covering graph rather than another tournament.
- [Noncoprime Keller grade tree enumeration](https://github.com/eliottcassidy2000/math/blob/32df2c8f9ebe55bdfad20948d4c41dcc6529845f/research/kaczynski-keller-noncoprime-grade-tree-count-odd-polygon-catalan.md): the 3→5 face-degree transition explicitly retains orientation and marks, just as the two-six rail must retain port chirality.
- [Literal endpoint gluing and Gaussian sign interfaces](https://github.com/eliottcassidy2000/math/blob/e01f446c3d48a0b806e0558c4e0f702a2b28723c/05-knowledge/results/session164_emergent_20261103/triple_gluing/NOTE.md): the paired orientation cannot generally be discarded before arithmetic composition; the mod-six sign is an explicit version of that interface.

The [prior signed hexagonal radix hull](https://github.com/eliottcassidy2000/each-problem/commit/b12aa2310c92ab98b6307d875eb3b21b2457478a) retains order beyond its terminal quotient. Here an unmarked graph cover loses a sign even at a single step, and the corrected port convention detects it. A next check is whether a marked adjacency spectral moment can detect the port exchange without explicitly naming the two exchanged directions. No claim about all Hamilton values, Fermat-prime finiteness, or arbitrary elliptic-curve ranks follows.
