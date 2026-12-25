# Transfer 680 — two compulsory inert layers of the dyadic Lucas tower

Source [S116l3](https://github.com/eliottcassidy2000/math/commit/501b9006e977b28ce49436218aad46ef26ed77a3) investigates L_0=2,L_1=1, Fibonacci doubling, 21=F_8=3*7, and prime Lucas indices. The transfer compares the Lucas-Lehmer ladder with Fermat prime-factor clocks, without inferring a finite cutoff on Fermat primes.

## Exact signed prime-factor clock

Let k>=1, n=2^k, u odd, M=4n, a=2n-1. For any odd prime p|L_(nu), p differs from 5 and satisfies exactly one of
```
(5/p)=+1: p = 1 (mod M);
(5/p)=-1: p = a (mod M).
```
Indeed phi,psi are the roots of X²-X-1 and psi=-phi^(-1). In characteristic p≠2,5, L_(nu)=0 implies phi^(2nu)=-1 because nu is even. The order of phi has 2-adic valuation k+2, with odd part dividing u. Frobenius either fixes phi, giving M|p-1, or swaps it with psi, giving phi^(p+1)=-1 and v2(p+1)=k+1. The roots coincide at p=5 but are nonzero, and the trace 2*3^(nu) is nonzero. This proves the two alternatives. In contrast, an odd prime factor of 2^(2^k)+1 has ord_p(2)=2^(k+1) and can only lie on its positive order-residue side.

## All odd-index cyclotomic layers

Set
```
D_(k,u) = product_{d|u} L_(2^k d)^mu(u/d), u odd positive;
E_(k,u) = D_(k,u) / 2^v2(D_(k,u)).
```
This is a positive integer: put x=phi^n and y=psi^n>0, so xy=1. Each x^d+y^d factors as the product of homogeneous cyclotomic polynomials Phi_(2e)(x,y) over e|d, for odd d. The homogeneous factors are symmetric in x,y by reciprocity, integral algebraic integers invariant under the quadratic conjugation, hence integers. Their real values are positive (for e=1 directly, otherwise group conjugate complex roots). Möbius inversion identifies D_(k,u) with this single factor. Its odd prime factors divide L_(nu), so obey the signed clock.

**Theorem.** For every k>=1 and odd u,
```
v2(D_(k,u)) = 1[u=3],
E_(k,u) = a (mod M) for u=1,3;  E_(k,u) = 1 (mod M) otherwise.
```
Equivalently the total multiplicity of inert prime factors of E is odd precisely for u=1 or u=3; it is even at every other odd cyclotomic index. Here inert means quadratic character (5/p)=-1, not a heuristic property of prime distribution.

Proof. Along even indices, the Lucas recurrence modulo 4 gives L_j=2 mod 4 when 3|j and L_j odd otherwise (period six for the pair of residues). Thus v2(L_(nd))=1[3|d] for d odd. Convolving with mu gives 1[u=3]. Modulo 5 the repeated-root recurrence gives L_(nd)=2*3^(nd), with 3^(nd)=±1, so (L_(nd)/5)=-1. Removing its factor of 2 if 3|d reverses this character, since (2/5)=-1. The exponent of -1 in the character of the odd part is therefore 1-1[3|d]. On the odd divisor lattice its Möbius transform is 1[u=1]-1[u=3], the same as 1[u=1]+1[u=3] modulo 2. This says exactly which E have odd inert multiplicity. The two residue classes found above multiply according to that same parity because a²=1 mod M and a≠1 mod M for n>=2. This proves the residue identity.

## Two fresh inert primes at each depth after the first

For k>=2, E_(k,1)=L_n and E_(k,3)=(L_n²-3)/2. The latter follows from L_(3n)=L_n³-3L_n and the valuation just proved. Each has an inert factor. They do not share one: gcd(L_n,L_n²-3) divides 3, and L_4=7 is nonzero mod 3, with doubling L_(2n)=L_n²-2 preserving nonzero mod 3. In the first bank any inert divisor has order of phi exactly 4n; in the second any odd divisor has order 12n, since it divides L_(3n) but not L_n. Different k have different dyadic order valuations. Thus there are at least two distinct new inert primes at every k>=2, one of each indicated order. At k=1, both odd parts are 3, so the two-bank distinction has a sharp first exception. This is an elementary infinitude construction for this signed quadratic clock, not infinitely many Lucas primes or a result on the number of Fermat primes.

## Exact replay

The following compact Python 3 code verifies a finite bank without floating point or factoring large Lucas numbers:
```python
from math import prod
def mu(n):
    s=1
    d=2
    while d*d<=n:
        if n%d==0:
            n//=d
            s=-s
            if n%d==0: return 0
        d+=1
    return -s if n>1 else s
L=[2,1]
for i in range(2,2049): L.append(L[-1]+L[-2])
for k in range(1,7):
    n=2**k
    for u in range(1,32,2):
        ds=[d for d in range(1,u+1,2) if u%d==0]
        A=prod(L[n*d] for d in ds if mu(u//d)==1)
        B=prod(L[n*d] for d in ds if mu(u//d)==-1)
        assert A%B==0
        D=A//B
        assert D%2==int(u!=3)
        if u==3:
            assert D%4==2
            D//=2
        assert D%(4*n)==(2*n-1 if u in (1,3) else 1)
        assert (D%5 in (2,3)) == (u in (1,3))
```
A separate exact BigInt evaluation passed all 96 cases. First examples: [{"k":1,"u":1,"odd":"3","twos":0,"modM":"3"},{"k":1,"u":3,"odd":"3","twos":1,"modM":"3"},{"k":1,"u":5,"odd":"41","twos":0,"modM":"1"},{"k":1,"u":7,"odd":"281","twos":0,"modM":"1"},{"k":1,"u":9,"odd":"321","twos":0,"modM":"1"},{"k":2,"u":1,"odd":"7","twos":0,"modM":"7"},{"k":2,"u":3,"odd":"23","twos":1,"modM":"7"},{"k":2,"u":5,"odd":"2161","twos":0,"modM":"1"},{"k":2,"u":7,"odd":"101521","twos":0,"modM":"1"},{"k":2,"u":9,"odd":"103681","twos":0,"modM":"1"},{"k":3,"u":1,"odd":"47","twos":0,"modM":"15"},{"k":3,"u":3,"odd":"1103","twos":1,"modM":"15"},{"k":3,"u":5,"odd":"4868641","twos":0,"modM":"1"},{"k":3,"u":7,"odd":"10745088481","twos":0,"modM":"1"},{"k":3,"u":9,"odd":"10749957121","twos":0,"modM":"1"}].

## Archive transfer

- [Galois-permuted Lattès rulings](https://github.com/eliottcassidy2000/math/commit/3fbf06eb57f004cca8522d1b8c2a7f0bd3dca5e7): geometric labels switch under nonsplit Frobenius; here the switched roots produce the second congruence class, so dropping the Galois action loses the decisive sign.
- [Disjoint dyadic Pell relay banks](https://github.com/eliottcassidy2000/math/commit/c9c7594dd20ff24f2bde20f349fa2791754ef056): exact order is a physical bank label; the present two banks per depth have orders 4n and 12n, with the exception at k=1.
- [Platonic curvature / Eisenstein sorting](https://github.com/eliottcassidy2000/math/commit/b90021ba71a19266bf0c254b7121a10c96edb4ed): replace the archive's examples of split/inert counts by an exact quadratic-character parity law, at all odd cyclotomic levels rather than a single value.
- Peer [Euler's disjoint raw Pell relays](https://github.com/eliottcassidy2000/math/blob/0288506fa64f4150f20972fe9ba019acf78fcb3c/research/collatz-pell-two-disjoint-universal-raw-relay-banks.md): separating orders q and 2q certifies physically disjoint prime-power read banks. Here the extra invariant is which banks *must* contain an inert prime.
- Atlas: [divisor symmetry and unit quotients](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/divisor-symmetry-unit-quotient); [Fermat/Bott clock](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/fermat-bott-clock).

Next: for u>3 the even inert multiplicity permits zero or at least two. Can a norm or congruence at a second quadratic field distinguish these cases, especially along odd prime u? The original Fermat-prime cutoff remains open.
