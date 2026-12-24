# S92 transfer: uniform dyadic flatness conditional on the odd residue

Historical [Opus Nov11 S92, THM-5134 (all odd moduli)](https://github.com/eliottcassidy2000/math/commit/8a3462fdec8b46b904132d3964d953edf6ee9240), [THM-5128(E), pure dyadic law and region cells](https://github.com/eliottcassidy2000/math/blob/27582261bddbee11837cb1cb0249f67ad8a4a9cc/01-canon/theorems/THM-5128-f1-by-value-local-densities-first-order-class-law.md). This closes the mixed-modulus factorization part of HYP-9665 without assuming a uniform spectral gap at odd moduli.

## Result
Use the source's ordered triples, q(2h)=q(h), q(2h+1)=q(h)+ceil(h/2), y=2h+1, x=y-2q, N=x1*x2+2^s*y1*y2-[s=0]. Separate sheets s=0 and s>=1. Let m odd, j>=1, L=2^j m. For any odd residue c modulo L, and either sheet, write A_c(X;L) for the number of triples N<=X, N=c mod L. Then, with **absolute** implied constant,
```
A_c(X;L) = 2^(1-j) A_(c mod m)(X;m) + O(L^(1/4) X^(7/8)).
```
In particular, at each fixed m, j the limiting factor conditional on the odd class is exactly uniform on the odd 2-adic classes. The same estimate holds with any subset of odd residues in place of a single class if one pays its Fourier L1 norm (relative to the one-class norm), or with the elementary sum of per-class errors. This is independence in the by-value triple measure, not in a single-value multiplicity.

## Mixed dyadic transfer
On words read from the top, fix a smaller h1, s and abbreviate a=x1 odd, b=2^s y1, z=[s=0]. Then N=(a+b)(2h+1)-2a q(h)-z. A character e(t N/L) whose dyadic part has order >=4 has the form with denominator L'=2^ell m, ell>=2, odd numerator t' (cancel just the powers of two). Its q character is e(k q/Q), Q=L'/2 even, k=-a t' odd; the remaining factor is a unit-modulus function of h mod L'. Crucially **do not cancel the odd factors of Q**, since the endpoint character can still use them.

Use states w mod 2Q=L' and append digits 0 or 1 with matrix rows
```
T[w,2w]=1,
T[w,2w+1]=e(k ceil(w/2)/Q).
```
This phase is well-defined mod 2Q. Rows w and w+Q have the same column pair, and their second entries differ by e(k/2)=-1. Different row pairs have disjoint column pairs. Therefore T T*=2I identically for **every odd m**, not just powers of 2; the full matrix has no mixed-frequency slow mode. On a cell with r free binary digits and prescribed leading/trailing digits, its character sum is a coordinate row times T^r times a column whose entries have modulus 1. The appended prescribed digits act by deterministic transitions with unit phases. Thus the sum has absolute value <=sqrt(L') 2^(r/2)<=sqrt(L) 2^(r/2).

## Region and by-value summation
Apply the source's top/bottom cell construction on n-bit words h. With i prescribed digits at each end, r=n-2i, the region I intersect {a*x+b*y<=X+z} cuts O(2^i) cells (a<=b here). For each fixed bottom word rho=x/y varies over an interval of width O(2^-i+n 2^-n), and the threshold on the top word has bounded ambiguity; this gives an absolute constant. All cut cells cost O(2^(n-i)) points. Uncut cells cost O(sqrt(L)*2^(n/2+i)) in character sum. Choose i nearest n/4-(log_2 L)/4 if L<=2^n; if i<1 use the trivial bound O(2^n), which is within an absolute factor of L^(1/4)2^(3n/4) in this case. If L>2^n the trivial bound also suffices. Thus every mixed character has region sum O(L^(1/4)2^(3n/4)).

Fix the smaller word, use I=(h1,infinity), and Y=(X+1)/2^s. The larger word satisfies 2h+1<=Y/y1. Sum the preceding estimate over n, obtaining O(L^(1/4)(Y/y1)^(3/4)). The smaller word satisfies y1<=sqrt(Y), so summing over h1 gives O(L^(1/4)Y^(7/8)). Ordered triples double this; the diagonal costs O(sqrt(Y)), already absorbed. The geometric sum over s on the tail sheet gives O(L^(1/4)X^(7/8)). 

To pass to residue classes, use the CRT indicator product: the difference between the indicator of a given odd dyadic class and 2^(1-j) on odd integers is a sum of precisely the dyadic Fourier characters of order >=4, with normalized Fourier coefficients of magnitude 2^-j (characters of order 1 and 2 give the constant on odd N). Multiply by the odd-class indicator, whose Fourier L1 norm is 1. Hence the difference counts obey the stated bound, uniform even if m and j grow. The j=1 case is exact.

## Consequences
For fixed L combine the result with THM-5134/D2 to get not merely the limiting factor but the first O(X) correction in the odd law shared equally by all odd dyadic classes: the mixed error is o(X). If we allow L=o(X^1/2), the *absolute* deviation per class remains o(X); a relative error for every individual class needs a different comparison. For a joint partition of all L/2 possible odd classes, summing the error gives total variation O(L^(5/4) X^(-1/8)/log X) (use the archived #T asymptotic). This goes to zero whenever L=o(X^(1/10)(log X)^(4/5)). Here the comparison distribution is the actual odd marginal times exact uniform dyadic distribution, even with growing m; it need not be the limiting odd singular series. In particular there is no need to bound the slow odd characters for this *conditional dyadic* question.

## Connections
- [S303 distance-profile alternation](https://github.com/eliottcassidy2000/math/commit/8e033f481f40da11bbab713110d6b9187d907270): alternating counts lose the named grade; here the precise character order matters, and order two is not a decaying character on odd numbers.
- [S139 affine future-halving depths](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48125-L48138): the explicit power-of-two depth is retained rather than replaced by a scalar.
- [S410 rung-stack duty calculus](https://github.com/eliottcassidy2000/math/commit/99c1728e9ef5f99c6077a1411cb61bc9ec1ab307): different observational fibers coexist; here the odd marginal remains actual while the dyadic layer is replaced with a uniform register.
- Peer [coarse suffix-splice result](https://github.com/eliottcassidy2000/math/commit/62eb68dac2ebc6043bda51943cadca6e17347769) similarly buys a uniform fine register without re-estimating the whole coarse law. The mechanism here is instead exact row orthogonality at every mixed modulus.

No second moment or pointwise lower bound on representations follows. Chan-Pak, Collatz, and the actual rank-4 state law remain open. 
