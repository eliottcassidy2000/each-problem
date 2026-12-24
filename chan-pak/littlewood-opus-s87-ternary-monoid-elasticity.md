# Exact factorization elasticity of the ternary target monoid

Littlewood pass 122, chronological index 5271, Opus Nov9 S87. Read [THM-4950](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4950-ternary-chan-pak-lane-reduction-and-order-ten-census.md) and [THM-4951](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4951-packing-number-lines-tight-boundary-staircases.md). Later S88 proves the fitted tight-word count and word law; not reclaimed here. New extension is the factorization geometry of the exact arithmetic target monoid M3={n=1 mod3} minus {10,31}, using the source's complete irreducible lanes. This is arithmetic of candidate values; the equivalence with actual ternary packing-count attainment remains the open Chan–Pak problem.

## Theorem: elasticity exactly 2, all equality cases
For n>1 in M3, let L(n) be the set of lengths of irreducible M3-factorizations, and let rho(n)=max L(n)/min L(n). Then rho(n)<=2, and the bound is attained (e.g. 10^4, with lengths 2 and 4). The elasticity of the entire monoid is exactly2.

Define l(n)=number of prime factors =1 mod3 plus half the number =2 mod3, with multiplicities; equivalently the source's constant M-atom length. Set
    W(n)=l(n)-v31(n)/2.
This is additive under multiplication. From THM-4950's exhaustive list, each M3 atom has weight 1,3/2 or2:
| weight | atoms |
|---|---|
| 1 | p=1 mod3 prime except31; pq with p,q=2 mod3 primes and pq!=10; 961=31² |
| 3/2 | 31p (p!=31); 31pq (pq!=10); 310; 29791=31³ |
| 2 | 10p (p=1 mod3 prime except31); 40; 250; 9610=10*31² |

Every factorization of n has length between W(n)/2 and W(n); therefore elasticity at most2. Equality requires both a factorization consisting solely of weight1 atoms and one consisting solely of weight2 atoms. The latter forces every prime factor of n either 2,5,31 or a good prime =1 mod3 other than31. Write a=v2(n), b=v5(n), c=v31(n), r=number of those good prime factors with multiplicity. All good factors in the weight2 representation must enter 10p; all 31 factors must enter 9610 in pairs. The remaining weight2 atoms are 40^u 250^v, so
    u=(3a-b-2r-c)/8, v=(3b-a-2r-c)/8.
The weight1 representation exists iff a,b,c are all even, since with no other primes =2 mod3, 2 and 5 must pair with their own kind rather than the forbidden 10; 31 must pair with itself. Consequently rho(n)=2 iff:
- no other primes =2 mod3 occur;
- a,b,c all even;
- both u,v are nonnegative integers;
- n>1.
Conversely the displayed two representations prove equality: (4)^(a/2)(25)^(b/2)(961)^(c/2) times the individual good primes, versus (40)^u(250)^v(9610)^(c/2) times 10p for each good p. The latter is not assuming 10 itself lies in M3. For n=10^4, 40*250=4²*25² gives the extremal ratio.

## Exact sets of lengths of the two forbidden-atom powers
The pure 31^n family (n>=2) admits only atoms 31² and31³. Its possible lengths are the full interval [ceil(n/3),floor(n/2)] of integers. If a length l is fixed, the exponents of 31²,31³ are uniquely 3l-n,n-2l.

For 10^n (n>=2), only atoms 4,25,40,250 divide the number. Write a factorization 4^u25^v40^a250^b, and s=a+b. Exact conditions 2u+3a+b=n,2v+a+3b=n give length n-s, with s≡n mod2 and 0<=s<=floor(n/2). Each such s is feasible: distribute a,b as evenly as possible (max(3a+b,a+3b) is 2s or 2s+1, at most n by the parity restriction). Thus
    L(10^n)={n-s:0<=s<=floor(n/2), s≡n mod2}.
All these lengths are **even**, and the gap between successive lengths is exactly 2 whenever more than one occurs. This is a genuine difference from the pure31 chain, not just a numeric comparison. At fixed length n-s the exact number of unordered atom factorizations is
    max(0,min(s,(n-s)/2)-max(0,(3s-n)/2)+1)
when s obeys the parity and range conditions, and zero otherwise. This follows by solving for integer a in the two nonnegativity bounds; all remaining exponents uniquely follow. Summing the two linear ranges s<=n/3 and s>n/3 with step2 gives n²/24+O(n) unordered factorization multisets.

## Physical interpretation
If all these candidate atoms are attained by strong tournaments (known for the finite special atoms from S87's exact census), distinct decompositions can be turned into distinct ordered SCC structures. In the extremal example 10000, the two-SCC realization (40,250) and four-SCC realization (4,4,25,25) have identical H_3; all component values differ as prescribed, so their component counts cannot coincide under isomorphism. This proves physical ambiguity in number of nontrivial SCCs even if no unrestricted count-spectrum theorem is assumed. More generally the exact pure-10 and pure-31 atom sets consist of these already witnessed finite pieces, so the arithmetic length sets are literally realized as lengths of ordinal sums of these atom-valued strong components. They need not be the full spectrum of possible SCC counts if reducible H_3 values also have strong realizers. The atom-elasticity bound is not a bound on every possible graph's SCC count.

## Exact controls and reproducibility
5,774 length/count cells for n=2..150 (full enumeration of the four atom exponent vectors), 31^n interval controls, and 13*13*13*5=10,985 restricted exponent states (v2,v5,v31,good-prime multiplicity), DP using all permitted atoms. 154 nontrivial equality cases; zero mismatches to the characterization. In the restricted exponent DP all good primes may be treated as indistinguishable symbols for min/max lengths, as each occurs only as a singleton or a 10p/31p atom.
```python
for n in range(2,151):
 counts={}
 for a in range(n//3+1):
  for b in range(min(n-3*a,(n-a)//3)+1):
   u=n-3*a-b;v=n-a-3*b
   if u%2 or v%2:continue
   l=u//2+v//2+a+b
   counts[l]=counts.get(l,0)+1
 for s in range(n//2+1):
  want=0 if (n-s)%2 else max(0,min(s,(n-s)//2)-max(0,(3*s-n)//2)+1)
  assert counts.get(n-s,0)==want
```

## Dictionary and boundary
S218 totient supplier hypergraph has weighted prime-atom resources and genuine synergies; here the correction v31/2 is a conserved refinement that gives a sharp factorization budget. S224 ordered SCC retention and S227 commutative block words give the literal graph interpretation: arithmetic factorization lengths can differ even while the scalar is fixed. S86 repunit plus-power grammar has unique factors with one exceptional relation; in contrast removal of the two bad atoms gives elasticity2, and the pure10 vs pure31 chains differ by an even-gap constraint. Shannon's recent named SCC count and Noether's ordered-core asymptotics are the comparison for tracking actual, rather than merely arithmetic, components.

Open: determine the complete set of lengths for mixed arbitrary prime inventories (and which irreducible witnesses require minimal order), and relate this weighted arithmetic inventory to actual strong tournament birth families. No unrestricted ternary attainment or new primality result.
