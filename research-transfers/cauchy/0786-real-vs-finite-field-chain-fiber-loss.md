# Transfer 786 — Inverse-fiber size, not a speculative one-bit-per-step loss

Source opus:2026-03-16:S90cb: https://github.com/eliottcassidy2000/math/commit/6aaeba7387114d09c61ef7046e8c016f372621a0. The archived lossless/lossy table equates algebraic degree two with one bit of loss per iteration. That is false on its stated positive-integer domain, and even on signed integers the loss does not accumulate indefinitely. We compute the exact literal fibers and then a finite field comparison.

## Integer fibers
All five maps 2^x-1, x²-x+1, x²-2, 2x²-1, x²+x-1 are injective on positive integers, and their positive-start k-fold images are injective for every k>=1. For x²-2, the sole positive exceptional starting value 1 flows to -1 and remains there; every x>=2 is monotone-injective in the nonnegative branch and cannot meet it. For the other maps the positive branch stays positive.

Over all integer starts, the Sylvester map x²-x+1 identifies exactly the pair x,1-x, since choosing the representative >=1 makes the positive history injective. The Perrin-like map identifies exactly x,-1-x; choose the representative >=0, with 0 flowing to the fixed value -1 and all other representatives remaining >=1. For both quadratics, every nonempty inverse fiber at every positive iteration depth has exactly two integer starts.

For f=x²-2, every seed |x|>=3 flows to >=7, grows strictly and its fiber at any positive depth is exactly {x,-x}. The remaining starts {-2,-1,0,1,2} form the two cycles with tails:
    0→-2→2→2, -1→-1, 1→-1, -2→2.
At depth one the fiber of 2 has two starts and at depth >=2 it has three {-2,0,2}; the fiber of -1 always has {-1,1}; -2 has only {0} at depth one. Thus inverse-fiber size is uniformly <=3 and the maximum is 3, not 2^k. Likewise 2x²-1 has exceptional starts {-1,0,1} with 0→-1→1; outside them only the ± pair collides. Again the maximal integer fiber is 3 at depth >=2. This completely separates signed-integer ambiguity from the positive prime-chain examples. None of it explains when an integer happens to factor.

## Exact finite-field Chebyshev loss
At odd prime p and depth k>=1 let f=x²-2, N_-=p-1, N_+=p+1, g_±=gcd(2^k,N_±), m_±=N_±/g_±. For each nonbranch output y≠±2 choose z with y=z+z^-1. It lies in exactly one of the two cyclic tori (split F_p^*, or nonsplit norm-one torus). If z is a 2^k-th power in that torus, the fiber size of f^k is exactly g_±; otherwise zero. The exceptional fibers have sizes
    F(2)=(g_-+g_+)/2,
    F(-2)=(g_-·1[2^(k+1)|N_-]+g_+·1[2^(k+1)|N_+])/2.
The total image size is
    (m_-+m_+ + 1[2|m_-]+1[2|m_+])/2.
Proof: f^k(y)=z^(2^k)+z^(-2^k). For a nonbranch target z,z^-1 are distinct; each has g solutions if it belongs to the power image, and pairing these solutions by inversion exactly halves their total. For target +2 the solution sets of w^(2^k)=1 in the two tori overlap at ±1; the two fixed inversion points cancel that duplicate correction. For -2 the solution sets of w^(2^k)=-1 have no overlap or fixed inversion points, and elementary cyclic arithmetic gives the indicated root counts. Finally the power-image subgroup of size m has (m+1+1[2|m])/2 inversion orbits. The two trace images share +2 only for k>=1, since one of p±1 has 2-adic valuation one. Subtract this shared trace to obtain the formula.

If b=max(v2(p-1),v2(p+1)), all fibers and image size stabilize at k=b since all available 2-primary factors have then been removed. For a uniform seed, the exact conditional Shannon entropy loss in bits is (1/p) sum_y F(y) log2 F(y), with zero terms omitted. The nonbranch contributions come from (m_±-1-1[2|m_±])/2 targets per torus, each of size g_±, plus the two branch contributions above. Thus even in a finite-field setting the loss is a calculable saturating register, not one independent bit every step. The conjugacy x↦2x transfers this entire law to 2x²-1 at odd primes. For squarefree odd composite modulus the corresponding fiber counts multiply by CRT.

Replay: for every odd p<=97, k=1..8, enumerate all p starts and compare both exceptional fibers and total image size with the formulas; 192 exact panels. At p=17 the image sizes are 9,7,6,5 at depths 1,2,3,4 and remain 5 afterward. The proof is not a finite extrapolation.

Three archive lenses: [two-sheet fiber fraction](https://github.com/eliottcassidy2000/math/commit/3e6397780eea1406409fb94a60a0810ed2c7483b) motivates counting actual inverse starts; [metagraph lossy codec](https://github.com/eliottcassidy2000/math/commit/464f59eb5aaee87e2b345ebe9bc3e7893879bb13) separates the encoded value from preimage size; [finite spectral profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) retains the signed field slot. Peer [Chebyshev synchronized hitting times](https://github.com/eliottcassidy2000/each-problem/commit/5e643fc6219f0c73f0b4e9c65cd08b06ac9b087c) reads one special zero target; the present theorem covers every target including the two branching values.

This does not derive prime/composite transitions from inverse loss, nor identify orbit equivalence with a Vitali set, nor prove Collatz.
