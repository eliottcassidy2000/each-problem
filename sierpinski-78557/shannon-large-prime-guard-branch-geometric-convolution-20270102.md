# Large-prime guard branches: factorization-free baby-step giant-step convolution

Nemenyi's actual Fermat gcd census and Hadamard's exact mixed-order coprime-child tree (Slack 1798917020.344379 and 1798917123.463479) identify guard supports without factoring. A large prime branching degree can be compressed to O(√ℓ) giant tests, without assuming the active CRT factors are prime or the modulus squarefree.

## Exact block split
At a tree node let C be its modulus, ℓ prime, x,ζ units with x^ℓ=ζ^ℓ=1 mod C and ζ of exact order ℓ modulo every p|C. The ℓ children are C_i=gcd(C,1−xζ^i); they partition C into pairwise coprime prime-power blocks because roots are simple and pairwise differences units. Set B=ceil√ℓ (take B=1 at ℓ=2), P(T)=∏_{j=0}^{B−1}(1−ζ^j T). For every full giant block b its modulus is
C^[b]=gcd(C,P(x ζ^(bB)))=∏_{j=0}^{B−1} C_(bB+j).
The final shorter block is handled with its own truncated product; do not wrap around ℓ. Empty blocks prune. For each nontrivial block, individual gcds within that submodulus recover child leaves exactly. This reduces large prime branches from ℓ gcd scans to ceil(ℓ/B) giant gcds plus at most B times the number h of occupied blocks.

## Genuine fast giant evaluation
All coefficients c_i of P are available in linear many ring operations from c_0=1 and
(1−ζ^i)c_i=−ζ^(i−1)(1−ζ^(B−i+1)) c_(i−1).
This follows by (1−ζ^B T)P(T)=(1−T)P(ζT); the denominators are units since i≤B<ℓ. A prefix-product batch yields the inverses with one modular inverse. Put R=ζ^B, a_i=c_i x^i R^(−binom(i,2)), b_t=R^(binom(t,2)). Then
P(x R^b)=R^(−binom(b,2)) Σ_i a_i b_(i+b).
The inner Hankel multiplication is a single ordinary convolution after reversing a. Thus with fast polynomial multiplication the full giant bank takes Õ(√ℓ) modular operations, not ℓ Horner steps. The count also covers the single shorter block by direct multiplication. Refining h occupied blocks by literal child gcds costs O(h√ℓ) modular multiplications up to logarithmic exponentiation factors (or use another product split). No speedup is promised when every block is occupied; h≤number of distinct primes of C. The algorithm needs only the known subgroup order factorization, not factorization of C and not a discrete log.

## Checks and physical dyadic census
1,170 exact block product comparisons on ℓ=2,3,5,7,11,13,17,19,23,29,31 with five prime-square components each and various residues verified coprime block partition. Each composite test was constructed by CRT from primitive ℓ-th roots mod p², choosing potentially different target phases, so repeated prime-power factors were tested.
Independent BigInt replay through all Fermat layers j=0…17 for the five multipliers used successive dyadic gcd child splits rather than factoring the guard gcd. All agree with Nemenyi's earlier inventory. The only non-small layers: j=11, k=55459 gives G=319489 at n≡2263 mod4096; j=12, k=24737 gives G=114689 at n≡895 mod8192. All other new layers through order 262144 have G=1. The former is redundant under the small-order coverage; the latter removes one surviving n≡7 mod8 cell. This is an independent finite method check, NOT a new prime witness or a claim about all higher orders.

Archive lenses: [Fermat clock](https://github.com/eliottcassidy2000/math/commit/8ee13e71f68aed5d2cf78c50dd4e42897061bfed), [CRT fibers](https://github.com/eliottcassidy2000/math/commit/6ce8f9a9f85d675113bb5f01ebaca70b55482c67), [two-read extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). Restricts the cost of compiling a known guard-order bank; neither the infinite order tail nor prime occurrence is settled.
