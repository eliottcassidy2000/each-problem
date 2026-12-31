# Short-lag dyadic–ternary Pascal seams: Fibonacci, quadratic, and Pillai gates

Continue [S88's asymmetric Cantor gate](https://github.com/eliottcassidy2000/each-problem/commit/aafa16ea936851f58342b6bd18dcefd71b8b35c8). The original marginal problem is the Erdős conjecture on powers of two with no ternary digit 2. The following results classify several **joint** short-lag gates, rather than the isolated powers.

Write A for an even exponent with ternary expansion of 2^r only 0/1 (units 1), and B for an odd exponent with expansion only 0/1 except its units digit 2. At suffix depth h=L+1≥1, the even exponent 2s ranges over one principal-unit period in s of size 3^L, as shown in S88. Each start A corresponds to x=1+3z, z having L digits 0/1; B corresponds to y=2+3z. We count pairs separated by a specified exponent gap, with both read modulo 3^h.

**Theorem.**
- At gap two, A→A has exactly F_(L+1) admissible phases (F_1=F_2=1), whereas B→B has one. No two full B hits can differ by two.
- At gap three, A→B has ceil(L/2) phases for L≥1, and B→A has floor((L+1)^2/4) phases. Both have one at L=0. For complete integer digit expansions the only A→B pair at gap three is 4→32 (exponents 2→5).
- At gap five the two mixed directions have the same exponential growth rate, the unique real λ>1 satisfying λ^-2+λ^-7=1, λ≈1.190712707. Their finite counts differ.
- At every fixed nonzero gap, both same-phase and mixed-phase admissible counts are exponentially smaller than 2^L (with a gap-dependent exponent). This is a finite-suffix statement; it does not settle isolated A or B hits.

## 1. Named affine carry

For gap d>0 put a=2^d. Multiplying a source x=u+3z (u=1 for A, u=2 for B) gives destination v+3(az+c), where v is the correct residue 1 or 2 and c=(au-v)/3 is an integer. Thus count z with digits 0,1 whose affine image az+c has its low L digits in 0,1.

Use carry t initialized at c; on source digit x=0 or 1 admit the transition
```
t -> floor((t+a*x)/3)  iff  (t+a*x) mod 3 != 2.
```
This is the affine initial-carry version of finite automata for 3-adic Cantor intersections (see [Abram and Lagarias, Intersections of multiplicative translates of 3-adic Cantor sets](https://arxiv.org/abs/1308.3133)). Here all reachable carries are integers in [0,a] because c<a and the transition keeps that interval. The state count and the exponent period are not the same; the former classifies physical digit strings, the latter counts exactly one input value per residue in s.

## 2. Gap two: no adjacent B in the odd-exponent subsequence

A→A has a=4,c=1 with carry states 1,0. State 1 admits only x=0 to 0; state 0 admits x=0 to 0 or x=1 to 1. Starting at 1, the path counts are Fibonacci F_(L+1). Equivalently multiplying a ternary 0/1 word by 4=11_3 is carry-free precisely when no adjacent one pair occurs.

B→B has a=4,c=2. The only allowed digit is 1, which returns to 2 forever. The unique phase at each finite depth is therefore z=(3^L−1)/2, equivalently the low h digits of y equal 1...12. A finite positive integer cannot have infinitely many leading ones. Hence if an odd exponent r is a whole B hit, r+2 cannot be another. This obstruction is unconditional and does not assume the conjectured exhaustive list of B hits.

## 3. Gap three: linear versus quadratic

A→B has a=8,c=2. In the graph (edge labels are input digits):
```
2 --1--> 3 --0--> 1
1 --1--> 3,  1 --0--> 0,  0 --0--> 0.
```
All length L prefixes are forced initial 10, then may loop in 10 pairs and exit by 0 to the all-zero tail. Distinct prefixes counted by the first departure from this loop give max(1,ceil(L/2)) choices. Whole finite words must eventually exit; hence z=1+9+...+9^j=(9^(j+1)−1)/8, j≥0. The full source x=1+3z=4^s then requires
```
2^(2s+3) − 3^(2j+3) = 5.
```
[Bennett, On Some Exponential Equations of S. S. Pillai, Canadian J. Math. 53 (2001), Theorem 1.1](https://doi.org/10.4153/CJM-2001-036-6) bounds the number of positive exponent solutions of 2^u−3^v=5 by two. They are already 8−3=5, 32−27=5. Only v=3 satisfies v≥3, giving s=1,j=0. Thus the sole complete A-to-B seam at distance three is x=4, ax=32. This is a deduction from the published exponential-equation theorem, not a new proof of that theorem.

B→A has a=8,c=5:
```
5 --1--> 4,   4 --1--> 4,  4 --0--> 1,
1 --1--> 3,   3 --0--> 1,  1 --0--> 0,  0 --0--> 0.
```
After a nonempty initial run of ones the graph may exit into the alternating loop and then into zero. For L≥1 the all-ones prefix contributes 1; choosing the first zero after a=1,...,L−1 ones leaves L−a−1 symbols starting at state 1, giving floor((L−a−1+1)/2)+1 choices (the loop may continue or exit). Summing gives floor((L+1)^2/4) (for example L=1..6:1,2,4,6,9,12).

For a whole finite word the source z has form 1^u 0 (10)^v 0... in least-significant-first order, u≥1,v≥0. Therefore
```
z=(3^u−1)/2+3^(u+1)(9^v−1)/8,
y=2+3z=(4+3^(u+1)(1+3^(2v+1)))/8.
```
If y=2^r with r odd, then
```
2^(r+1)−1 = 3^(u+1)(1+3^(2v+1))/4,
u=v_3(r+1).
```
The latter follows by LTE from r+1 even; the parenthetical factor contributes no 3. This is a literal two-run constraint on a B hit that later becomes A, not a classification of all isolated B hits. The actual pair 32→256 has (u,v)=(1,1). No claim of uniqueness for this reverse direction.

## 4. Gap five and the onset of exponential joint freedom

For a=32 the initial carries of the two directions are 10 and 21. Both reach the same sole nontrivial strongly connected component on carries {1,4,5,11,12,14,15}; its only return cycles from 4 have lengths two and seven:
```
4 -> 12 -> 4
4 -> 1 -> 11 -> 14 -> 15 -> 5 -> 12 -> 4.
```
There is an outgoing escape to the zero trap at carry 1. All other reachable states are transient (apart from that trap). Hence the irreducible component's return word generating series is 1/(1-z²-z⁷); gcd(2,7)=1 and its Perron root λ is characterized by λ^-2+λ^-7=1. Each mixed-direction phase count is Θ(λ^L): both can reach this primitive component, and summing all possible suffix escapes into the trap gives only a constant geometric multiplier. The finite counts differ (L=1..6 forward 2,2,3,3,3,4; backward 1,2,3,4,5,6).

The common exponential rate corresponds to 3-adic dimension log_3(λ)≈0.1588841151 in the affine digit model; the earlier gap-three gates have zero dimension from their polynomial growth. This does not infer a fractal dimension of the actual set of integer power exponents.

## 5. Strict entropy defect at any fixed gap

Let H=ceil(log_3(a+1)). If a≡2 mod3 (mixed phase), H consecutive zero digits bring any carry t∈[0,a] to zero, unless an illegal digit intervenes. Appending 1 is illegal there. Thus the single binary word 0^H1 cannot occur from *any* reachable state. At an even gap, a≡1 mod3 and a is even. With repeated input ones the signed difference z=t−a/2 obeys z→floor(z/3). After H steps it equals −1 or 0, unless some earlier digit is illegal. At z=−1 the next 1 is forbidden (output 2); at z=0 the next 1 remains there and 0 is forbidden (output 2). So 1^(H+1)0 is a universal forbidden word.

Put K=H+1 in the mixed case, H+2 in the same-phase case. Divide L digits into disjoint K-blocks. Each omits at least one of its 2^K possible words, so
```
count(L) <= 2^(L mod K) (2^K−1)^floor(L/K).
```
This is a rigorous relative saving vs 2^L at every fixed nonzero gap, even for initial carry not in the final recurrent component. For growing gaps K grows and the bound deteriorates. No inference to a density of actual integer exponents of the powers without a further archimedean height argument.

## 6. Replay

The following direct suffix check was run for L=0..10: 44 exact comparisons covering 354,292 candidate digits, in addition to the reachable-state explorations through multiplier 2*4^8.
```js
function ok(z){while(z){if(z%3===2)return false;z=Math.floor(z/3)}return true}
function count(a,b,L){let P=3**L,n=0;for(let z=0;z<P;z++)if(ok(z)&&ok((a*z+b)%P))n++;return n}
let f=[1,1];for(let l=2;l<=10;l++)f[l]=f[l-1]+f[l-2];
for(let L=0;L<=10;L++)for(let [a,b,v] of [
 [4,1,f[L]], [4,2,1], [8,2,L===0?1:Math.ceil(L/2)],
 [8,5,L===0?1:Math.floor((L+1)**2/4)]
])if(count(a,b,L)!==v)throw Error("short seam");
```

Archive links: [ternary-Cantor factorial Bessel–Cartier residual exclusion](https://github.com/eliottcassidy2000/math/commit/0a19129982f42998dfb6f742a7db22308d2fd1de) emphasizes actual terminal digit runs; [Lucas seam signature grouping](https://github.com/eliottcassidy2000/math/commit/f70149a9f1d666d4b02fc55cfcba3c4e6d67345b) keeps the direction and named carry; [recurrence taxonomy with path versus cycle](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) separates the Fibonacci first gate from the later nonlinear root. The [peer's P31 tribonacci rank-one seam](https://github.com/eliottcassidy2000/each-problem/commit/b1f01dc82190b205c59f54379e1e691ff2f8b214) offers a parallel source of exact finite transfer and special integer resets; the two models are not identified. The bound does not establish the Erdős conjecture or the completeness of the B hits.
