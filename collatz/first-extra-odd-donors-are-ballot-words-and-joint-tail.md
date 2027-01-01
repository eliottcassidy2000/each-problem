# First new higher-odd donors are ballot words: a uniform joint tail

Combine the [shorter-clock exclusion](https://github.com/eliottcassidy2000/each-problem/commit/9666517284910040cb1604d4c29d5bf194d73328) and [higher-odd test](https://github.com/eliottcassidy2000/each-problem/commit/dca3f36b6483a94bdbc9d2fae8149eed6477fc5b). The word deletion below is related to removing an initial odd step in [Plasma's delay-class proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L2885-L2903); here the preserved datum is the terminal value and one pads by even steps to a specific clock.

Use T(n)=n/2 for even n and (3n+1)/2 for odd n. In a length-k word w with q odds write T_w(a)=(3^q a+A_w)/2^k. For fixed k use any collection W_k of odd-start words satisfying both tests below at k; no prefix gate at earlier times is required.

1. The pair (q,A_w mod 3^q) is unique among **all** length-k words.
2. For h=1,…,q let D_h be the least integer with 2^D_h>2·3^(h−1). If D_h≤k, no word of length k−D_h with q−h odds has intercept congruent to 2^(−D_h) A_w modulo 3^(q−h).

For r>0 let d_r be largest with 2^d_r<3^(r+1)/2. An extra-odd donor is a word v of length L=k+d_r, with q+r odds, such that

    A_v ≡ 2^d_r (3^q a + A_w) mod 3^(q+r).

Here a is a **marked ternary address** in 3ℤ₃ with normalized Haar probability. Let E_r(w) mean that r is the **first** positive excess with such a donor. Write β=log₂3, p=1/β, H=H₂(p)<1.

**Theorem.** Every witness to E_r(w) obeys strict positive multiplicative drift at every nonempty prefix. Uniformly in k≥1 and R≥0,

    Σ_{w∈W_k} Pr(⋃_{r>R} E_r(w))
       ≪  2^(Hk) (k+R)^(−3/2) 3^(−(1−H)R).

This is a sum of discarded masses over named binary words, measured against the natural ballot count 2^(Hk)/k^(3/2). It is not a uniform estimate for each individual prefix divided by its own survival probability. No independence of forbidden cylinders is used.

## Why a first witness cannot dip

Choose an arbitrarily large positive integer a sharing the tested ternary residue mod 3^r and realizing w, by CRT with the binary address. For x=T^k a, the congruence gives an actual integral inverse with history v and endpoint x. Indeed the reverse odd condition is divisibility of 2x−1 by 3, and the congruence enforces it and its iterates. Even inversion doubles. All intermediate sites are positive.

Delete i initial letters of v, of which t≥1 are odd. Its suffix has length k+d_r−i, odd count q+s where s=r−t. Claim

    2^(d_r−i)/3^s ≥ 3/2.

Otherwise:

* If s>0, prepend d_s−(d_r−i)≥0 even letters to the suffix. This preserves x (double the starting site once per letter) and produces an earlier forbidden excess s at the same ternary address.
* If s<0, put h=−s. The strict inequality gives i−d_r≥D_h. Pad the suffix with evens to length k−D_h. Its endpoint equation, reduced mod 3^(q−h), contradicts test 2.
* If s=0, then d_r−i≤0. Pad to length k. Test 1 forces the resulting history to be w. As w starts odd, padding was empty and the suffix started at a. The removed portion contained an odd step. Its last odd image is 2 mod 3, and later halvings cannot turn a unit into a multiple of 3. This contradicts 3|a.

Dividing the claim by 2^d_r/3^r<3/2 gives 3^t>2^i. In particular the first odd step must be the first letter. Thus the bound holds for every nonempty prefix, even if many different v witness the same first exclusion.

## Counting without paying for an arbitrary binary prefix

For fixed k,r each possible v determines q and then A_w mod 3^q. Test 1 identifies w, and the remaining congruence fixes a mod 3^r. Hence v charges at most one cylinder of mass 3^(1−r) in the **whole sum**. This is where summing over the filtered register, rather than maximizing over it, matters.

The number of length-L words with 3^t>2^i at every nonempty prefix is O(2^(HL)L^(−3/2)). For clarity, under Bernoulli(p) write S_i=t_i−pi. For either sign, a centered bounded walk starting at height a≥0 survives above zero for n steps with probability O((a+1)/√n). To see it for a≤√n stop at exit from [0,√n]. Bounded overshoot and the first martingale give upper exit probability ≤(a+1)/√n. The squared martingale gives expected exit time O((a+1)√n); both arguments apply first at bounded stopping times (or use the geometric tail from consecutive same-sign steps). Markov gives the claim. Larger a is trivial.

For S_L in [j,j+1), j≥0, split into thirds. The first third stays above zero. The reversed increments of the last third have partial sums bounded above by j+1. Independently, given those outer blocks, the middle binomial hits an interval of unit width with probability O(1/√L). Together the probability is O((j+2)L^(−3/2)). Turning probability into word count costs at most 2^(HL)((1−p)/p)^j. Sum over j. Conversely rotating a word with ceil(pL) ones after a minimum partial sum gives a strict ballot word, and each such rotated word has ≤L preimages. Stirling gives the matching order for the unrestricted ballot language.

Multiply by 3^(1−r), use d_r=βr+O(1), and sum a geometric tail. This proves the theorem. In particular constant R suffices for fixed absolute accuracy **on the ballot scale**, even with k growing. This does not say the filtered words have positive relative density on that scale. A formal marked address surviving these tests need not represent an escaping positive integer.

## Finite check

At k=11 require positive drift of w too. There are 46 words after the two endpoint tests and ballot filter. The numbers of newly excluded (word, ternary class) pairs at r=1,…,6 are 0,0,44,0,134,492 respectively. The assertion tests every witness, not only the first seen for each pair.

~~~python
from collections import Counter
def enum(k):
 if not k:
  yield (0,0,True)
  return
 for q,A,g in enum(k-1):
  yield q,A,g and 3**q>2**k
  yield q+1,3*A+2**(k-1),g and 3**(q+1)>2**k
def check(k,R):
 W=list(enum(k))
 C=Counter((q,A%3**q) for q,A,_ in W)
 W={(q,A%3**q):A for q,A,g in W if g and C[q,A%3**q]==1}
 for s in range(1,k+1):
  d=(2*3**(s-1)).bit_length()
  if d>k:break
  prefixes={(t,(B<<d)%3**t) for t,B,_ in enum(k-d)}
  W={x:A for x,A in W.items() if x[0]<s or (x[0]-s,A%3**(x[0]-s)) not in prefixes}
 seen=set()
 print(k,len(W))
 for r in range(1,R+1):
  d=(3**(r+1)).bit_length()-2
  inv=pow(2**d,-1,3**(k+r))
  new=set();hits=0
  for t,B,ok in enum(k+d):
   q=t-r
   if q<1 or q>k:continue
   m=3**q
   A=W.get((q,(B*inv)%m))
   if A is None:continue
   a=((B*inv-A)//m)%3**r
   if a%3 or any((q,A,a%3**l,l) in seen for l in range(1,r)):continue
   assert ok
   new.add((q,A,a,r));hits+=1
  print(r,len(new),hits);seen.update(new)
check(11,6)
~~~
