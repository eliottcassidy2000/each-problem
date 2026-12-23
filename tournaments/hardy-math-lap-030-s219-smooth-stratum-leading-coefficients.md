# S219: unique maximal smooth factorizations and exact top class-count coefficients

[Archived S219 smooth-degree theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session219_fermat_totient_chanpak_20261107/ford/PROOF.md) finds the maximal number w(h) of nontrivial strong components at h=3^a7^b, using legal atoms 3,49,63,343 and the forbidden values 7,21. This pass determines the **entire maximal factorization multiset**, and the leading and next coefficients of the eventual number of tournament isomorphism classes at fixed H. We also credit [S219's Fermat fiber transfers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session219_fermat_totient_chanpak_20261107/totient/FERMAT_FIBER_TRANSFERS.md) for the ordinary supplier generating function already derived in our S218 pass; the mod2 stencil and reciprocal parity receiver there specialize it.

## 1. Unique maximal component multiset

For every attained h=3^a7^b the maximum-length multiset of nontrivial strong-component COUNTS is unique:
- b=0: a copies of3.
- b=1,a>=2: one63 and a-2 copies of3.
- b=2c>=2: a copies of3 and c copies of49.
- b=2c+1>=3: a copies of3, c-1 copies of49, one343.

Proof: for b>=2 charge a count 3^i7^j by i+j/2. Each legal nonunit count costs at least 1; equality occurs only for 3 and49. The only legal count with cost 3/2 is343 (21 is forbidden). For b even, a+b/2=w, so all components have unit cost. For b odd>=3, total cost is w+1/2, so exactly one component has cost3/2. For b=1 the unique component containing7 needs at least two 3 factors (7,21 forbidden); equality forces count63 and leaves only triangles. For b=0 use the usual exponent charge. The source supplies strong witnesses for every resulting atom. QED.

This factorization uniqueness is about maximum component count, not uniqueness of graphs. It contrasts the archived binary Mersenne normal form, in which uniqueness follows from primitive divisors.

## 2. Exact asymptotic class coefficient

Let S_d(z)=sum of z^|T| over strong isomorphism classes T with H=d, d>1. This is a finite polynomial by Busch's bound. Set s_d=S_d(1), mu_d=S'_d(1). Let A_h(n) count all n-vertex tournament isomorphism classes with H=h.

For fixed h>1, the exact ordinary generating function is

    sum_n A_h(n) z^n = sum over ordered nonunit factorizations d_1...d_k=h
                      [product_i S_di(z)]/(1-z)^(k+1).

Indeed strong components have a unique total order; insert arbitrary numbers of singleton SCCs in the k+1 gaps. Every ordered strong-class word and gap vector is a distinct class by uniqueness of SCCs, not a labeled counting convention. Unsupported strong counts have S_d=0. For h=1, the unique transitive tournament occurs at each nonempty order.

Thus the eventual polynomial's highest pole is k=w. For a maximum multiset with multiplicities m_d, the leading coefficient of n^w is exactly

    L_h = product_d s_d^m_d / product_d m_d!.

It is obtained by multiplying the multinomial number of orders by the class choices and dividing by w!. In the four cases of section1 this is:
- 1/a!;
- s_63/(a-2)!;
- s_49^c/(a! c!);
- s_343 s_49^(c-1)/(a!(c-1)!).

The strong census archived at [order7](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/path_spectrum_two_angles_metagraph_20261106/data/census_7.txt) and [order8](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/path_spectrum_two_angles_metagraph_20261106/data/census_8.txt) gives s_49=8 (seven order7, one order8), mu_49=57, and s_63=2, mu_63=16. Lower orders give neither count; Busch minimum75 at order9 excludes all later strong realizations. Therefore L_(3^a7^(2c))=8^c/(a!c!) exactly, and L_(3^a7)=2/(a-2)!. We do not claim the complete s_343 census (order11 not read).

Example exact class counts for h=49: 7(n-6)+(n-7)=8n-49 at n>=8. For h=63: 2(n-7) at n>=8. The maximal component patterns cannot otherwise split these counts.

## 3. The second coefficient for even b=2c

Suppose w=a+c>=2. Define mean maximal-word core order

    sbar=3a+57c/8,

and set d_h=w! L_h. The maximal sequences contribute to the coefficient of n^(w-1):

    w L_h * [(w+1)/2 - sbar].

This follows term-by-term from binom(n-s+w,w), since the next coefficient is [ (w+1)/2 -s ]/(w-1)! and the sum of core orders over maximal choices is d_h*sbar.

Length w-1 factor sequences have total excess exactly 1 above unit charges. There are only these four possible nontrivial deviations from 3,49:
- one9 (cost2);
- one147 (cost2);
- one2401 (cost2);
- two343 (cost3/2 each).

The respective remaining triangles and49 copies are (a-2,c), (a-1,c-1), (a,c-2), (a,c-3). No other legal count with the required excess exists. Hence the additional coefficient of n^(w-1) is exactly

    2*8^c/((a-2)!c!)
  + 23*8^(c-1)/((a-1)!(c-1)!)
  + s_2401*8^(c-2)/(a!(c-2)!)
  + s_343²*8^(c-3)/(2 a!(c-3)!),

where omit any term with a negative factorial index. Here s_9=2 from the complete order5 census and Busch lower bound at6. The 147 class count comes from orders7,8,9,10: 1+10+10+2=23, with order11 minimum225. These are inherited complete censuses (read the T rows with strong flag1 and h=147); no new exhaustive recount is claimed. Unknown s_343,s_2401 in this formula denote actual finite strong counts, with zero allowed; no Chan-Pak assumption is needed.

For h=63²=3⁴·7², w=5, L=1/3, sbar=153/8, and the submaximal ordered sequence count is 192+92=284. Therefore for sufficiently large n,

    A_3969(n) = n^5/3 - 361 n^4/24 + O(n³).

This upgrades the historical degree jump w(63)=1→w(63²)=5 to the first two exact coefficients. It does not assert that the maximum pattern is the minimum-order realization of h.

## Controls and three historical lenses

For each 0<=a,b<=14, enumerate allowable smooth component exponents (i,j) excluding (0,0),(0,1),(1,1), and perform additive-resource DP for maximum length and multiset patterns. The upper-bound proof itself is direct and all-parameter. The coefficients s_d above were extracted from the pinned full strong-census rows, not inferred from first-creator multiplicities.

- S219's Mersenne primitive-index normal form supplies a different uniqueness mechanism; component resource here forces a *maximal-length* multiset even when many shorter decompositions exist.
- The older 63 orphan-creator genealogy and S214 exact positive deletion levels separate least order from number of components under padding. The 63² degree jump is now a higher class-count coefficient distinction.
- Ford–Konyagin's intended/unintended factorization support and S218 dyadic inverse-fibre generating function are separate carriers: here the distributive singleton gaps give binomial coefficients with poles, not arithmetic prime-supplier choices.
- Cauchy's compressed A000568 divisor-count reader similarly retains an integer-valued profile before taking multiplicity weights. The explicit weights here are counts of real strong classes, not an assumed prime factorization of H.

No new strong spectrum value, prime-lane completeness, or Carmichael/Chan-Pak proof is claimed.
