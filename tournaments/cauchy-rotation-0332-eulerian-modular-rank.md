# Rotation 332 — Eulerian conjecture mod 3 closed, and fixed modular boundary rank

Source: [KP S36](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-082-from-kind-pasteur-2026-03-07-kind-pasteur-s36-thm-085-prov.md). Its Eulerian conjecture says 3|A(n,k) implies 3|F_k(T) for all tournaments. Stronger exact proportionality follows from the factorial contraction expansion proved in rotation 331. Here A(n,k) is the Eulerian number; write E_n=F_{transitive}. F_T is the forward-adjacency count polynomial, degree d=n-1, F_T(0)=H(T) by reversal.

## Full mod 3 identity
For n>=2 all Taylor terms except k=n-2,n-1 vanish mod 3, since their factorial factor (n-k)! contains 3. Thus in F_3[x], with t=x-1,
F_T=C t^(n-1)+B t^(n-2).
Palindromicity x^d F_T(1/x)=F_T(x) follows by reversing every permutation. If d is even, the coefficient of t^(d-1) changes sign, so B=0. If d is odd, the coefficient of t^d gives B=2C. Evaluating at x=0 in either case shows C=H(T) (mod 3). Explicitly,
- n odd: F_T(x) = H(T)(x-1)^(n-1) mod 3;
- n even: F_T(x) = H(T)(x-1)^(n-2)(x+1) mod 3.
For n=1 the same odd identity is immediate. The transitive tournament has H=1, proving for all n,k
F_k(T) = H(T) A(n,k) mod 3.
This closes S36's Eulerian zero-pattern question, not merely its one-way implication. When H is divisible by 3 every coefficient vanishes; otherwise the nonzero Eulerian pattern is identical. Lucas digit comparison on the explicit powers reads the residue support directly, with adjacent binomial sums on even n.

## Arbitrary fixed odd prime-power modulus: bounded observer dimension
Let p odd, r>=1, and M be the smallest positive integer with v_p(M!)>=r. Over R=Z/p^r Z, set s0=max(0,n-M+1). The same factorial expansion shows (x-1)^s0 divides F_T. If s0 is odd, palindrome implies the lowest coefficient in that Taylor expansion is its own negative, hence zero (2 is a unit). Therefore s=least even integer >= s0 also divides F_T, unless F_T=0. When s>d this forces zero.

Write F_T=(x-1)^s G_T. Since s is even, reciprocal symmetry gives x^(d-s) G_T(1/x)=G_T(x) by cancellation of a monic polynomial. Hence G_T is palindromic of formal degree d-s, and the entire polynomial modulo p^r is determined by its first floor((d-s)/2)+1 coefficients. Equivalently read only that many leading F_T coefficients: multiplication by (x-1)^s has unit constant coefficient and yields a triangular invertible prefix transform. For n>=M-1 this number is at most floor((M-2)/2)+1, independent of n. If n<M-1 use the same formula with s as above. This is an ambient observation upper bound; it is NOT claimed that the entire module is realized by physical tournaments or that the bound is always sharp.

In particular mod 5 needs at most two edge-count coefficients, mod 7 at most three, and mod 9 at most three (M=6). This gives the finite information channel suggested by the archive's 3-adic coefficient conjecture. It does not mean individual H or isomorphism classes can be recovered from these residues.

Crosswalk: S29 deletion Smith bands (unit triangular recovery); S35 cyclotomic factorial fence (same path-forest coefficients); S28 Mersenne stencil (palindromic compression). Peer Parmenides's named physical second-deletion stencil distinguishes actual vs formal kernel; the same distinction remains the next question here: can physical tournament images realize each of the formal modular directions?
