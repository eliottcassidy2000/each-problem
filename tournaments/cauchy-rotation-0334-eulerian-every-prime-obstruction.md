# Rotation 334 — binary Lucas law, sharp physical mod 5 rank, every prime p>=5 has infinitely many Eulerian obstructions

Source: [KP S38](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-085-from-kind-pasteur-2026-03-07-kind-pasteur-s38-thm-094-fk.md). The archive conjectured mod-p universality and noted failure at p=5,n=7. The factorial path-forest formula makes the binary proof immediate and an actual two-species family proves failure at every p>=5.

For any tournament F_T(1+t)=sum (n-k)! A_k t^k. Mod 2 all terms vanish except k=n-1. Its coefficient is H(T), odd by Redei. Thus F_T(x)=(1+x)^(n-1) mod 2, proving S38's universal Taylor zeros without census. Conversely that polynomial identity implies Redei by its constant coefficient; binary Lucas gives odd coefficients exactly at bit-subsets of n-1. It recovers no additional individual tournament type.

## Physical basis by inserting a universal source
Write A=F_T(0)=H(T), B=F'_T(0). For a permutation of n old vertices with f forward adjacencies, inserting a new source has f+1 insertion positions with unchanged score (end or in a previously forward gap), and n-f positions adding one (front or previously backward gap). Hence
F_{T+source}(x)=(1+nx)F_T(x)+x(1-x)F'_T(x).
In particular A'=A, B'=2B+nA. The general prefix transfer is triangular with diagonal 1,2,...; it is invertible on any initial d coefficients modulo p^r whenever d<p.

Two genuine tournaments of order n>=3 suffice for a sharp boundary rank result: the transitive tournament, and a C3 followed by n-3 successive universal-source insertions (ordinal singleton extensions; not strong for n>3). Initial (A,B) pairs at n=3 are (1,4),(3,0). The transitive F'_T(0)=2^n-n-1 follows the above recurrence. For the padded cyclic triangle,
B_C-3B_T=-12*2^(n-3)
exactly, since the difference doubles at every insertion. Thus the determinant of the two boundary vectors is a unit for every modulus p^r with p>=5. Their prefix span has rank two, and at p=5 the ambient modular observer bound of rotation 332 is at most two. It is therefore exact for every n>=3: these two actual tournaments form a basis for the whole formal allowed F coefficient module over F5. (For p>=7 this proves two independent physical directions but need not exhaust the ambient module.) The same determinant proves a direct summand with two independent prefix coordinates over Z/p^r Z for every p>=5.

## Infinite violations of the Eulerian zero-pattern conjecture
For any p>=5 take every positive n divisible by p*ord_p(2); then n>=3 and 2^n=1 mod p while n+1=1 mod p. So A(n,1)=0 mod p, but the padded cyclic triangle has F_1=B_C=-12*2^(n-3) mod p !=0. Hence every prime >=5 has infinitely many orders at which the one-way Eulerian zero-pattern conjecture fails. More generally for p^r, take n divisible by p^r*ord_(p^r)(2); the same construction violates the corresponding divisibility conjecture with a unit residual. The n=7,p=5 example is an earlier smaller solution to 2^n=n+1 mod5. The exact p=3 proportionality of rotation 332 and p=2 Lucas law are the two exceptional primes.

Archive bridges: S35 factorial digit-sum cyclotomic fence; S37 almost-tournament register; S29 physical vs formal deletion bands. Peer Euler's sharp 7! tariff on equal-moment centered quintuplets uses the same factorial-plus-specific-prime pattern, but here an actual two-species source insertion gives the obstruction rather than a moment-histogram lower bound. See [Euler's independent Pollock fiber calculation](https://github.com/eliottcassidy2000/each-problem/commit/103895342d7e4f7a33a7328a83d92b5b330146d8). No unrestricted Pollock or Chan–Pak theorem claimed.
