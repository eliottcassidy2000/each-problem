# All near-minimal cycle-rich height bands reduce to a fixed finite core dictionary

Transfer of [S35c9/S41](https://github.com/eliottcassidy2000/math/commit/bc7339090e0b262353b42e004ecd7f5477ea7db5), extending [Shannon's minimum/second rung](https://github.com/eliottcassidy2000/each-problem/commit/7fcf892fd8d24dd20e53c242ece67c5d7aa8d6be). Use Busch's known strong minimum formula as in that note: s=1+2a+3b, a in {0,1,2}, min H_strong(s)=3^a 5^b, s>=3. All vertices lie in a triangle iff all SCC sizes are at least three, with H the product in their canonical ordered join.

Let c=5/3^(4/3)>1. For every strong s>=3,
```
H_strong(s) >= 3^(s/3) c^(s-3).
```
Check s=3,4,5: equality at 3 and 4; at 5 compare 9/3^(5/3)=3^(1/3)>c². Increasing s by 3 multiplies the minimum by 5 while the right side multiplies by 3c³=125/27<5, so induction holds for every residue.

For a cycle-rich tournament of order n>=6 with k SCCs, Shannon's H0(n)=3^(n/3)c^v, v=n mod3. Multiplying the component inequality shows
```
H/H0 >= c^(n-3k-v).
```
Thus if H<=R H0 for any fixed R>=1, n-3k<=v+log_c R. Every nontriangle component of size s>=4 costs s-3>=1, and s<=4(s-3). Hence the total number of vertices in all nontriangle SCCs is at most
```
B_v(R)=4 floor(v+log_c R).
```
This bound is independent of n. It supplies a finite dictionary for every fixed entire height band, not just the second rung.

Enumerate all ordered lists of nontriangle strong components on at most B_v(R) total sites, with total size b≡v mod3 and product H_B. For n>=B_v(R), fill the remaining n-b sites with t=(n-b)/3 triangle SCCs. The normalized height H/H0=H_B/[3^(b/3)c^v] is independent of t. Keep precisely those lists with ratio <=R. Conversely every cycle-rich board in the band has one of these lists after stripping triangles, by the proved bound. Thus at sufficiently large n in each fixed residue, the normalized set of heights <=R is literally constant, and every orbit type comes from one finite dictionary.

For each fixed ordered list of j nontriangle SCCs, inserting t indistinguishable triangles into its j+1 gaps gives exactly binom(t+j,j) tournament isomorphism classes; distinct SCC sequences cannot be isomorphic. Summing this polynomial for lists at a given ratio gives an exact eventual polynomial in t (or n along its residue) for the number of isomorphism classes at that normalized height. This generalizes the minimum/second-height census and reduces every fixed higher rung to a finite computation. It does not bound R uniformly when seeking arbitrary odd heights, so does not prove Chan–Pak.
