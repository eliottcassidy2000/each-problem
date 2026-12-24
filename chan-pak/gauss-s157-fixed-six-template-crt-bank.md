# S157 extension: a fixed minimal six-template strong one-apex CRT bank

Source: [S157](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S157.md), including the gap certificates and the universal, strong3, prime_power and third notes. The known 7 and 21 exclusions stand. The old universal construction varies block length with the target modulus; its third family uses a length-three block but excludes prime 7. Here the entire modulus-dependent block choice is eliminated.

**Theorem.** The six words `1^a (001)^n 0^b`, n>=1, with (a,b)=(1,3),(2,1),(3,1),(1,1),(2,2),(4,2), give strong one-apex tournaments whose Hamilton counts hit every parity-eligible class modulo every positive M, infinitely often. Six is minimal among banks of fixed positive (a,b) in this particular word grammar; modulus 196 already forces six. No assertion of exact odd-integer coverage; in fact this fixed bank has only O(log X) distinct counts <=X.

## Exact transfer
Let B=2^a-1. As in S157 third, H starts at 2, each 001 increments H by 3B_j+1 and replaces B_j by 8B_j+1, and the trailing zeros contribute (2^b-1)B_n. Strongness follows from first 1 and last 0 on the transitive base. Thus
[
 H_{a,b}(n)=2+n+3\sum_{j<n} B_j+(2^b-1)B_n,
 \quad B_j=((7\cdot2^a-6)8^j-1)/7.
]
Equivalently H=A8^n/49+(4/7)n+C, where A=(7*2^a-6)(7*2^b-4) and C=2-3(7*2^a-6)/49-(2^b-1)/7. A is positive. The recurrence counts each split of a Hamilton path around the apex, not just a fitted formula.

## Two prime seams
At 2, for all n>=1 the fixed class modulo 4 is
`2+(3B+1)+(2^b-1) mod 4`.
For sufficiently large n, exponential term disappears modulo 2^e and linear coefficient 4/7 has valuation 2. Therefore each template covers all lifts of its fixed class mod 4, by choosing n mod 2^(max(e-2,0)). The first three templates have class 1, the last three class 3.

At 7 put C0=2+(2^b-1)B, D=3B+2^b. As B_j=B+j mod 7,
`H(n)=C0+D*n+3*n(n-1)/2 mod 7`.
The formal derivative is D+3n-3/2 mod 7. For d=7^k, k>=1, the exact lift
`(H(n+d)-H(n))/d = D+3n-3/2 mod 7`
holds. Indeed expand 8^n=(1+7)^n in the closed form, whose j>=2 terms are A*7^(j-2)*binom(n,j). The j>=3 terms contribute zero after dividing the shift difference by 7^k and reducing mod 7: Vandermonde and v7(binom(7^k,i))>=k-v7(i) give j-2-floor(log_7 j)>=1 for j>=3. The degree <=2 part gives the derivative of the displayed residue polynomial, including the integer combined linear coefficient. Consequently every nonsingular root lifts bijectively at every 7-adic precision. Every template has exactly three distinct regular values mod 7; the one singular value has only one possible lift mod 49, since the derivative vanishes.

Exact regular images:
|a,b|mod4|regular image mod7|
|---|---|---|
|1,3|1|1,2,6|
|2,1|1|2,4,5|
|3,1|1|0,2,3|
|1,1|3|1,2,6|
|2,2|3|1,3,4|
|4,2|3|0,1,5|

Each triple covers all seven residues. Choose one template from the relevant triple based on target mod 7 (if 7 does not divide M, arbitrary). For odd M choose either triple.

## Other primes and simultaneous CRT
For p odd, p!=7, write L_p=ord_p(8). Fix n mod L_p using already selected coordinates at smaller primes (every divisor of L_p divides p-1). With n=r+L_p t, increasing t by p^(k-1) changes H by (4L_p/7)p^(k-1) mod p^k, which is a unit times p^(k-1). Thus each successive digit is prescribed uniquely. The p=7 rule above needs no auxiliary order; it fits the increasing-prime procedure. At p=2 start with chosen dyadic coordinate, extend arbitrarily as needed by orders. At primes appearing only in L_p choose arbitrary coordinates. CRT joins, and arbitrary positive additions of the common period leave every residue fixed. Choose n large for the dyadic simplification. A common period dividing lcm(M, all L_p) suffices eventually; this is <=M*product_{p|M,p odd,p!=7}(p-1). Hence an explicit O(M rad(M)+log M) vertex bound for the witness (not optimal). Every template grows exponentially with n, giving the stated sparsity.

## Minimality inside this grammar
For every positive (a,b), n>=1 lies entirely in one of the two mod4 classes. The mod7 polynomial is nondegenerate quadratic, with three regular output residues and one critical output residue. Two templates in a mod4 class cover at most six regular residues. Pick a missing regular residue. At most two singular lifts mod49 cover it, rather than the seven necessary. Since modulus 196 combines mod4 and mod49, at least three templates per mod4 class are compulsory. This proves optimality for the fixed grammar, not for arbitrary binary one-apex words. This is the precise combination of a dyadic shore and a ramified ternary-block shore.

## Exact controls and cross-connections
12 literal Hamilton subset/endpoint DP checks for the chosen six templates at n=1,2. 1176 exact BigInt seven-power derivative tests (k=1,...,4 and n=0,...,48); 33825 residue targets covered by direct modular transfer for M=1,...,300 (largest searched n=1898). The proof is symbolic.
Three historical roots: S154's seven-adic singular/regular replacement, S149's dyadic Davis residue seam, S155's increasing-prime mixed CRT. The new fixed bank combines all three, replacing a singular residue by a unit derivative without changing the binary class. Kaczynski's congruence-complete thin crossing gate is analogous, but here the bank has an exact finite minimum. Euler's current H=21 packing certificates reconcile with modular completeness: prime-local tests, even universally covered by one-apex words, cannot certify an exact path count.
