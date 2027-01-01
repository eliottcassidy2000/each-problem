# Transfer 2306 — dilation-aware one-apex theorem and exact signed pair block

## Source and scope
The [S13 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1157-from-kind-pasteur-2026-06-19-kps-s13-lrc14-endgame-conve.md) asks for a rigorous far-element signed Weyl estimate and describes the Poisson/absolute-envelope obstacle. [Transfer 2302](https://github.com/eliottcassidy2000/each-problem/commit/32f2d56c2c95703ca52a28d1ccd52955791693bc) establishes the full relation-sum absolute tail by Young convolution, but that alone does not prove an extremal cap. Here we handle the literal dilation issue: even if the (k-1)-core can be reduced to a bounded primitive set, the apex need NOT share that dilation. A rational-slope sheet decomposition, plus exact finite tests, gives the sharp all-height first and second cover maxima on that family. Separately we compute the full Fourier support-two block without truncation. No unrestricted LRC or global AP-extremality claim follows.

## 1. Exact rational-apex sheet law

Let S be a positive primitive integer speed set, E={0} union gS union {w}, w>g max S. Divide by gcd(g,w); write the reduced positive speeds as qS and apex a, with gcd(a,q)=1, a>q max S. This does not change sector probabilities (multiplication by an integer preserves Haar measure on the circle). Thus every configuration of the stated kind has a reduced representative (S,q,a).

Put y={q x}, j=floor(q x). Under uniform x the variables y and j are independent, y uniform on [0,1), j uniform on {0,...,q-1}. The core sectors depend only on y, and the apex phase is (a/q)y+(a/q)j modulo one. Because gcd(a,q)=1, the j labels are uniformly permuted q sheets. Let h=floor(q/7), r=q mod7 and lambda=r/7. In a cell where the normalized base has unique missing sector s, the probability over the q sheets that the apex fills s is exactly

    (h + 1_{J_{q,s}}(frac(a y)))/q,

where J_{q,s} is the circular arc starting at {q*s/7} of length lambda. Indeed multiply the target sector by q. An interval of length h+lambda contains h integers of any common fractional coset, plus one precisely when the fractional part lies in the residual arc. In particular at 7|q this probability is identically 1/7, exactly, without any height asymptotic.

Write p0,p1 for the normalized core probabilities, c for the count of merged single-missed cells (merge adjacent cells with the same missing label). Define Q=p0+p1/7. The full cover difference is

    Delta = p0(E)-Q
          = (1/q) Σ_cells ∫_cell (1_{J_{q,s}}(frac(a y))-lambda) dy.

Thus when r!=0,

    Delta <= ((7-r)/(7q))*p1 <= 6p1/(7q)
    |Delta| <= r(7-r)c/(49qa).

The second bound follows because the periodic centered indicator of an arc of length lambda has primitive oscillation lambda(1-lambda). This is a simultaneous exact denominator and numerator cutoff. It covers even a small apex ratio w/g near the base, without a false assumption that w is divisible by g. If 7|q, Delta=0.

For any target T>Q, put delta=T-Q. To include every row at or above T, it suffices to enumerate integer q<=floor(6p1/(7delta)), with 7∤q and satisfying the sharper (7-r)p1/(7q)>=delta, then all integers a>q max S, gcd(a,q)=1, with

    a<=floor(r(7-r)c/(49qdelta)).

Everything omitted is strictly below T. For the exact test take D=7*lcm(S); write the single-missed cells as [l,u]/D. With H=D/7 put

    P_s(z)=floor(z/D)*H+clamp(z mod D-s H,0,H).

Sum the primitive differences P_t(a u)-P_t(a l) over the r consecutive residue labels t starting at q*s mod7, around the circle. Call their total integer U. With p0_ticks=Dp0 and p1_ticks=Dp1 the exact full cover is

    (q a p0_ticks + a h p1_ticks + U)/(q a D).

The proof is a physical folded-sheet count; no approximate independent label substitution is made.

## 2. Exact sharp all-height rankings with normalized base through16
For k=8,9,10, enumerate all (k-2)-subsets S of [1,16] of gcd1 (7,980; 11,432; 12,869 respectively). The zero anchor and qS plus apex make k total sites. For each core the one-fill plateau is strictly below the later threshold (previous transfer computes exact maximum). Apply the finite q,a compiler.

At target the full AP p0, the complete counts of q nodes and exact feasible (q,a) tests were:
| k | target | q nodes | actual tests | maximal q bound | maximal a bound |
|---|---:|---:|---:|---:|---:|
|8|481/1470|171|1278|2|54|
|9|2447/5880|2733|30098|3|79|
|10|8899/17640|9257|124741|3|98|

No row exceeds the corresponding target, and the unique equality in each is q=1, S={1,...,k-2}, a=k-1, the full consecutive AP. This already proves the sharp global maximum on the specified, unbounded-apex and unbounded-dilation family.

For certified runner-up ranks lower the targets:
| k | target | q nodes | exact tests | maximal q bound | maximal a bound |
|---|---:|---:|---:|---:|---:|
|8|27/100|813|9471|4|70|
|9|2/5|3758|45241|5|90|
|10|49/100|10343|151037|4|125|

Exactly the following reduced configurations exceed these targets, and there are no equality rows:
| k | reduced E | p0 |
|---:|---|---:|
|8|0,1,2,3,4,5,6,7|481/1470|
|8|0,2,3,4,5,6,7,8|1609/5880|
|9|0,1,2,3,4,5,6,7,8|2447/5880|
|9|0,2,4,6,7,8,10,12,14|99/245|
|9|0,1,2,3,4,5,6,7,9|1181/2940|
|10|0,1,2,3,4,5,6,7,8,9|8899/17640|
|10|0,1,2,3,4,5,6,7,8,10|121/245|

Hence each global first and second rank is unique up to overall dilation in this family. Notably at k9 the source's quoted single-defect near-AP is **third**, not second. The even-heavy second row was already known in a later archived [HYP-2898 example](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-2898-lrc-small-q-proof-lab-shows-labelled-fejer-not-scalar-energy.md); the unrestricted-dilation/apex *ranking* is the new assertion. Its gap below AP is 71/5880 and its gap above the near-AP is 1/420. Every row outside the finite compiler is strictly below the threshold, so the proof is a complete finite reduction at arbitrary height and denominator with bounded normalized base, not a finite-height observation.

Replay: for each primitive S form sorted integer walls kD/(7v), read exact midpoints, accumulate p0,p1 and merge consecutive unique-miss cells with identical s. Compute delta exactly rational, enumerate the stated q,a cutoffs with gcd filters, and use the integer primitive formula. The q-node count includes a q passing the sharper delta filter even if its admissible a interval is empty. All threshold comparisons use integer cross-products.

## 3. Exact primitive-ratio support-two sum and a corrected sine bound

The earlier S13 expression |sin(pi |T| n/7)|/(pi |n|) is an exact Fourier magnitude for a contiguous union of |T| sectors, not for arbitrary T. Write the nonzero coefficient magnitude as |sin(pi n/7)|/(pi |n|) times |Σ_{j in T} ζ^{nj}|. For visible n, multiplication by n modulo7 permutes the nonzero seventh roots; maximizing the modulus over |T|=t is bounded by choosing the t largest projections of the roots onto the direction of the resulting vector. These are t consecutive roots around the circle. Their sum modulus is sin(pi t/7)/sin(pi/7). One can attain the maximum with consecutive roots avoiding root1, by rotation. Thus the sharp global coefficient tariff for n visible, T arbitrary, is

    sin^2(3π/7)/(π sin(π/7)) * 1/|n|,

achievable at residues n=±3 and t=3 or4 with suitable T. This explains the archival numerical .6973... without claiming the smaller contiguous-sector formula for noncontiguous T. A nonzero multiple of7 still vanishes exactly.

For the full support-two contribution at r_positive=7 (k8) the previous transfer gives kernel factors -360/2401 if the two visible indices sum to 0 mod7, +120/2401 otherwise, multiplied by B(n1)B(n2). Take an unordered actual speed pair, divide gcd to coprime u,v. Its relation vectors are (vℓ,-uℓ) with ℓ nonzero. Write x=u mod7, y=v mod7. If either residue is zero the pair block is zero. Otherwise its constant factor is -360/2401 for x=y, +120/2401 otherwise, independent of visible ℓ.

The exact sum of the Fourier interval factors is

    Σ_{ℓ!=0} B(vℓ)B(-uℓ)
      = [B2(0)-B2(x/7)-B2(y/7)+B2({(x-y)/7})]/(2uv)
      = min(x,y)*(7-max(x,y))/(49uv),

where B2(z)=z²-z+1/6, and the sum follows directly by expanding the two Fourier numerators and using the absolutely convergent Bernoulli Fourier series. Nonvisible ℓ automatically give zero. Equivalently the left side is the joint sector-zero mass minus 1/49. This latter identity was independently checked by exact grid integration for all 435 distinct pairs through30, including 44 negative, 287 positive and 104 zero pair-kernel signs after multiplication by the stated factors.

Consequently the **full** support-two sum needs only a primitive ratio product and the two named residues, not a frequency tail scan. For the full AP8 with positive 1,...,7 it is 1952/117649. The total cover correction over IID is 1068481/3529470, leaving support>=3 contribution 1009921/3529470. Thus even exact summation of all pair modes accounts for only a small portion of the AP correction; low support must be retained but is not sufficient.

The sheet law and exact ranked compiler prove a new unbounded-dilation regime while preserving named sectors; the pair closed form resolves that block at infinite frequency. Neither alone settles arbitrary two-or-more large offsets or the full LRC cap.

Independent exact replay confirms all six threshold censuses, first and second ranks, folded-sheet and primitive inequalities, pair Bernoulli identity and sharp arbitrary-subset Fourier bound. The q-bound maxima in the lower targets include q nodes with empty apex intervals; among nonempty intervals the maxima are 2,3,3.
