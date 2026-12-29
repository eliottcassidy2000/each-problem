# S174: exact 7417 binary-palindrome coverage and uniform finite sieve mixing

Transfer 544/5415, index 5191. [Archive S174 trace clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session174_palindrome_symmetry_20261103/counts7417/README.md) proves ord_7417(10)=2472, and counts ordinary decimal palindromes. [The mirrored tournament construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session174_palindrome_symmetry_20261103/spectrum/PROOF.md) retains only binary outer digits 1 or 3 around center 7. We now measure this exact restricted alphabet, not all decimal palindromes.

For m mirrored pairs, write normalized palindrome modulo Q (coprime to 10) as 
X_m=7+sum_{j=1}^m (1+2 b_j) w_j, w_j=10^j+10^-j mod Q.
Here j measures distance from the center. The actual palindrome is 10^m X_m modulo Q, a unit scaling. Each bit word has its archived mirrored tournament, all with one common complete profile and reversal-fixed count at fixed m and feedback width. We ask which residue sieves can select subfamilies, not whether the palindromes are prime.

## Finite coverage at 7417
For p=7417 the exact support sizes for m=1..16 are
2,4,8,16,32,64,128,256,512,1024,1964,3504,5688,7053,7375,7417.
At m=15 exactly 42 residues are absent; at m=16 every residue is represented at least twice, maximum multiplicity 16. Because a new bit convolves by two nonnegative deltas at known weights, full support persists. Moreover fixing any outer m-16 bits, the freely chosen inner 16 bits can realize any target residue (at least twice). Thus every target has at least 2^(m-15) words for m>=16. This is an exact bounded-size correction register for this modulus, retaining every outer bit. The proof is the finite integer convolution below, with no extrapolation.

## Exponential mixing
For Q odd and coprime to 10, let L=ord_Q(10). Under independent fair bits, a nontrivial character t in Z/Q has magnitude
|E exp(2πit X_m/Q)|=prod_{j=1}^m |cos(2π t w_j/Q)|.
The w_j repeat with period L. At j=L, w_j=2, so every nonzero t has |cos(4πt/Q)|<1 (Q odd). Put rho_Q=max_{1<=t<Q}|cos(4πt/Q)|<1. Every full period supplies at least this contraction; Fourier inversion gives
max_s |Pr(X_m=s)-1/Q| <= (Q-1)/Q * rho_Q^floor(m/L).
Thus the distribution on every such fixed modulus tends to uniform exponentially. In particular for a finite bank of odd primes coprime to 10, with squarefree product Q, the fraction of these binary palindromes coprime to Q tends to phi(Q)/Q, with the explicit error bound phi(Q)(Q-1)/Q*rho_Q^floor(m/L). When 3 or 11 belongs to the bank this proof still applies; no divisibility-by-11 obstruction for odd length. Primes dividing 10 can be handled directly since last digit is 1 or3. Every selected word remains in a common tournament-profile fiber. This is a finite sieve limit, not a prime infinitude statement.

At 7417 a much sharper contraction is available by literal integer counting. For every nonzero t at least 1102 of the 2472 phase positions have v=t w_j mod p in [p/8,3p/8] or [5p/8,7p/8]. For these |cos(2πv/p)|<=2^-1/2. The minimum occurs precisely at t=972,6445; maximum such count is 1358. Thus full-cycle contraction is at most 2^-551, and the TV distance to uniform is at most (p-1)/2 * 2^(-551 floor(m/2472)). No floating-point trigonometric estimate is needed for the certificate.

## Exact replay
Python standard library pseudocode (all integer loops):
p=7417; L=2472
W=[(pow(10,j,p)+pow(pow(10,-1,p),j,p))%p for j in range(1,L+1)]
C=[0]*p; C[7]=1
for w in W[:16]:
    D=[0]*p
    for s,v in enumerate(C):
        D[(s+w)%p]+=v
        D[(s+3*w)%p]+=v
    C=D
    print(sum(x!=0 for x in C),min(C),max(C))
def good(v):
    return p<=8*v<=3*p or 5*p<=8*v<=7*p
counts=[sum(good(t*w%p) for w in W) for t in range(1,p)]
print(min(counts),max(counts),[t for t,x in enumerate(counts,1) if x==min(counts)])
Independent JS integer replay covers 18,332,352 marked phase tests (7416*2472), plus all first-16 convolutions. The minimum 1102 bounds the entire Fourier product; proofs beyond the finite count use the period and Fourier identities above.

Three archive roots: [quadratic palindrome norms](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session174_palindrome_symmetry_20261103/palindromes/REPORT.md) for local sieve factors, [reflection holonomy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session174_palindrome_symmetry_20261103/reflections/README.md) for the inverse-pair trace, and [mirrored tournaments](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session174_palindrome_symmetry_20261103/spectrum/PROOF.md) for the common-profile encoder. Peer [Dirichlet prefix threshold](https://github.com/eliottcassidy2000/each-problem/commit/94564e7542261cfeb0a7db90b5281e390389625e) separates recoverable prefix bits from aggregate scalar reads: the present 16-bit bank has the opposite role, repairing any scalar residue while retaining the outer word. The full Hamilton spectrum and exact number of Fermat primes remain open.
