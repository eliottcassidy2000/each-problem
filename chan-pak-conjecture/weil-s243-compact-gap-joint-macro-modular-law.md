# S243 transfer: exact joint macroscopic and modular law for compact physical gap pairs

The [compact induced one-vertex increment](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session243_prime_gap_bridges_20261110/constructions/GAP_UNIVERSALITY.md) realizes counts (L,R)=(D+2N,D+4N) as two strong tournaments differing by one vertex, where its source response N>=2 determines a unique O/Z word. It proves 1<=D<=N. This transfer determines the actual limiting distribution of D/N and its joint residue read, including conditioning on macroscopic placement. It is a distribution of these particular physical pairs, *not* a claim of prime pairs or arbitrary target placement.

Let m=N-1. Appending O to the source reads binary bit 1 of m (response U→2U, so U−1→2(U−1)+1). Appending Z reads bit 0 (response U→2U−1). The initial U=2 is m=1. Track the count g(m)=D on this word. The root endpoint is E=0 after O, E=1 after Z, and the initial E=0 corresponds to the leading bit1. Hence the exact recursion is
    g(0)=1, g(2v+1)=g(v), g(2v)=g(v)+v+(v mod2) for v>=1.
This is precisely the archived one-apex recursion of [THM-5126 D](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5126-unit-offset-rays-two-adic-lines-isolation-of-7-and-21-extension-mean-law.md), despite the different physical role in this construction.

## Real ratio: complemented binary radical inverse

For the ℓ-digit m, write bit_i(m) for its bit at position i counted from the low end and define
    psi(m)=sum_(0<=i<ℓ) (1-bit_i(m)) 2^(-i-1).
Each zero bit contributes floor(m/2^(i+1)) plus the next bit's value via the recursion. Thus
    |D/m - psi(m)| <= (ell+1)/m,
    |D/N - psi(m)| <= (ell+2)/m.
Here the leading 1 of m contributes no term, and the initial count1 contributes the explicit error. On the shell 2^(ell-1)<=m<2^ell, any j<ell low bits are uniformly distributed. The j-term truncated psi therefore runs uniformly over the dyadic j-grid, with omitted tail <2^-j. It follows D/N converges in distribution to Uniform[0,1] on these shells. In particular the actual normalized count pair is uniform along the line segment from (2,4) to (3,5); it is neither concentrated near equality nor uniformly distributed in a square.

## Joint residue law

Let W be any fixed positive odd modulus. In the notation of [THM-5128 B2](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5128-f1-by-value-local-densities-first-order-class-law.md), q(m) is the binary pair energy and x(m)=2psi_archive(m)+1=m*2+1-2q(m), y(m)=2m+1. Since x(m)=g(2m)=g(m)+m+(m mod2), we obtain the exact identity
    D = m+1-2q(m)-(m mod2).

The source's cell mixing says (x,y) is asymptotically uniform mod W in any cell with prescribed top and bottom digits and growing number r of free digits, with error O_W((2 rho_W)^r) per residue count, rho_W<1. In an odd modulus, the map (x,y)->(m,q) is invertible. In each cell with the lowest bit fixed, (m,q)->(N,D) is also an invertible affine map (coefficient -2 in q). Finally (N,D)->(L,R) is invertible over Z/W because its determinant is +/-2. Thus each pair of residues of the two physical counts has limiting frequency W^-2, even after conditioning on a fixed dyadic bottom-bit cell.

More precisely, for every interval I⊂[0,1] and arbitrary pair c,d mod W,
    Pr(D/N in I, L=c, R=d) = |I|/W² + o_W(1)
uniformly on the shell in I,c,d. Use j=floor(ell/2) prescribed low digits and the leading high bit; each cell has r=ell-j-1 free digits. For every cell away from the two endpoints of I, the approximate ratio from its low digits determines membership. The boundary cells' total proportion is O(2^-j+ell/2^(ell-1)). Summing the mixing errors on all cells gives normalized O_W(rho_W^r). This yields the claimed power-saving-in-2^ell error for fixed W, without a uniformity claim for growing W.

Consequently the fraction of these compact one-vertex count pairs in any normalized ratio interval I for which BOTH counts are coprime to a fixed odd W tends to |I|(phi(W)/W)^2. For a fixed residue N mod W, the condition can equivalently be read by forbidding D=−2N or −4N at each prime factor, with one excluded class if that prime divides N and two otherwise. This concerns fixed finite local sieve factors. It does not assert actual primes, twin primes, Polignac or arbitrary absolute target placement.

## Finite controls

Exact recurrence comparison for m<2^18 verifies g(m)=m+1-2q(m)-(m mod2) at every index and the radical-inverse bound. Sample shell m=2^17..2^18-1 (131072 seeds) yields coprime-both counts W=3:59268, W=5:84099, W=7:93669, W=15:38155; on D/N<1/2 (65535 seeds) the respective counts are 28064,41909,46429,18323. These are finite illustrations, not the limiting densities; the proof uses the independently archived cell mixing, not a statistical fit.

The original source graph relation remains unchanged: each pair is an induced one-vertex extension of strong tournaments. This supplies a precise local by-placement law, distinct from the other fixed endpoint compiler whose lower count is identically divisible3.
