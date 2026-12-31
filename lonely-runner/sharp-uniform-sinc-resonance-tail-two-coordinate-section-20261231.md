# Sharp uniform full-support sinc resonance tails: pair-section saves one logarithm

Source [kind-pasteur June 14 S2 / THM-504](https://github.com/eliottcassidy2000/math/blob/8d9999211ad109d19f2c0bcb2575021652c84f7b/01-canon/theorems/THM-504-lrc-singular-series-T3-conditional-convergence.md) conjectured a logarithmically divergent absolute rank-two relation sum. The later [THM-1092](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-1092-fejer-regularized-kfold-resonance-identity.md) already corrected that: uniform dyadic largest-coordinate elimination proves absolute convergence and Fejer identifies the raw sum with the centered joint moment. We strengthen its logarithmic tail exponent by one, uniformly over arbitrary nonzero speed coefficients, and prove the new exponent sharp even for distinct fixed speeds.

## Theorem (two-coordinate section)

Let s>=2, a_i any nonzero integers. Define the full-support relation set R(a)={n_i∈Z\{0}: Σ a_i n_i=0}. For T>=1 real, put R_T={n∈R(a): T<=max|n_i|<2T}. Then
Σ_{n∈R_T} product_i |n_i|^{-1}
<= [2s²(s−1)/T] [2 H_{ceil(2T)-1}]^(s−2),
where H_m is the harmonic sum. Consequently the absolute tail for max|n_i|>=T is
O_s((1+log T)^(s−2)/T)
with constants independent of every a_i. This improves the earlier log^(s−1) dyadic majorant.

Proof. Cover R_T by ordered choices of distinct j,i: j realizes max |n_j|, i realizes max |a_i n_i| among the remaining coordinates. Cancellation of the relation forces
|a_i n_i|>=|a_j n_j|/(s−1)>=|a_j|T/(s−1).
Hence |n_i|>=R=T|a_j|/[(s−1)|a_i|]. Freeze all s−2 remaining coordinates. Solutions of the remaining affine two-variable integer equation have n_j in an arithmetic progression with step |a_i|/g, g=gcd(|a_i|,|a_j|), if any solution exists. There is at most one n_i for each allowed n_j. The positive and negative shell intervals for n_j each have width T and contain altogether at most 2(Tg/|a_i|+1) progression points. Thus the sum of the two reciprocal weights on this section is bounded by
(2/T) (Tg/|a_i|+1)/max(1,R).
If R>=1 this ratio is (s−1)g/|a_j|+1/R<=s. If R<1 then Tg/|a_i|<(s−1)g/|a_j|<=s−1, so again the ratio is <=s. This is the gain: the two possible losses from a small n_i and sparse n_j progression cannot both be large. In coefficient-sensitive use one may retain the explicit ratio before replacing it by s. The remaining coordinates are bounded by |n_h|<2T, giving the indicated harmonic factor, and there are s(s−1) ordered choices. Sum over dyadic shells T2^r, r>=0: the resulting geometric sum with polynomial factor (1+log T+r log 2)^(s−2) gives the claimed uniform tail.

For s(t)=sin(pi t/7)/(pi t) the same bounds divided by pi^s apply to the absolute Fourier resonance tail, since every t_i is nonzero. Together with the prior Fejer derivation this is an improved explicit truncation certificate. For fixed number k of speeds, if two rows have the identical full relation ledger on every support up to coefficient height T, their strict-safe measures differ by at most O_k((1+log T)^(k−2)/T) by summing these absolute tails over the finitely many supports; sign and constant factors are the same. This is an error guarantee, not a uniform positive lower bound.

## Sharpness even with fixed distinct speeds

For each s>=2 fix a_i=i and use the absolute sinc-weighted shell tail. Choose all n_i for i>=3 positive, <=T/(10s²), congruent to 1 modulo14. (For s=2 there are no such coordinates.) For each choice of these coordinates put C=Σ_{i>=3} i n_i. Choose n1 in (T,2T) with a residue modulo14 such that n1+C is even, n1 is nonzero modulo7, and n1+C is nonzero modulo7. Such a residue exists: the parity condition picks seven residue classes and at most two are excluded by the two mod7 conditions. Then n2=−(n1+C)/2 is a nonzero integer and nonzero modulo7. Also C<=T/10, so |n2|<1.1T<2T. All these vectors are in the shell and obey the resonance relation. Every sinc numerator is at least sin(pi/7) in absolute value. For each fixed choice of n3,...,n_s there are Ω(T) allowable n1 in the interval; their pair weights are at least constant/T². Therefore the absolute shell sum is at least
(c_s/T) product_{i=3}^s Σ_{1<=j<=T/(10s²), j≡1 mod14} 1/j
= Ω_s((log T)^(s−2)/T).
The bounds match at fixed distinct speeds: neither the uniform tail exponent nor its log power can be reduced for the absolute sinc sum in general. This is not a conclusion about signed tails (which may benefit from additional oscillation) or safe-measure positivity.

The historical THM-504 heuristic mistakenly summed O(1/T) per dyadic scale as though T increased by one. On dyadic scales T=2^r that estimate is summable, and even near-coordinate-plane contributions are controlled by THM-1092 and the sharper theorem here. The series over support cardinalities 0..k is finite, not another convergence problem. The remaining issue is quantitative lower bounding of the signed complete product, not existence of its Fourier sums; we do not claim a proof of LRC14.

## Verification

Independent proof audit confirmed the pair-progression section and sharp lower construction (including parity and nonzero mod7 guards). As a finite numerical illustration, direct enumeration of all exact relation vectors in shells [T,2T) at speeds (1,2,3), T=16,32,64,128,256,512, gives normalized absolute mass T*mass/log(T) respectively approximately .04534,.03980,.03987,.03985,.03928,.03927. For (1,2,3,4), T=8,16,32,64, normalized by T/log²(T) gives .02930,.03048,.02757,.02764. These observations are not the proof; the two bounds handle every T sufficiently large and every fixed support size.
