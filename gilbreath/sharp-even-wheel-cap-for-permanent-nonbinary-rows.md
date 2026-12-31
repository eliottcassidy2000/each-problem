# The sharp even-gap cap for persistent nonbinary rows in a relaxed wheel

Let M≥3 be odd. A wheel-compatible half-gap tape is a sequence of positive integers h_i such that p_(i+1)=p_i+2h_i always belongs to the units modulo M. Restrict every h_i to be even. Let J(M) be the maximum distance between consecutive units, counted cyclically modulo M (equivalently maximal nonunit run length plus one). Then the **least cap H admitting an infinite such tape with a nonbinary cell at every difference depth** is
```
H = 6       if M is a power of 3;
H = 2 J(M)  otherwise.
```
One can start from any unit residue and the witness can be eventually periodic. For M=15,105,1155,15015 the sharp caps are respectively 6,10,14,22. In particular the earlier [bounded mod105 period](https://github.com/eliottcassidy2000/each-problem/commit/cebdf1a7d1e481fc6bb37a4c011ad84c59672932) has the best possible cap within the even-half-gap class, not merely a small cap. This is about relaxed wheel tapes and full binary reset, not genuine consecutive primes or a leading-wall failure.

## Lower bound

Write h_i=2l_i and put y_i=p_i/4 mod M. Then y_(i+1)=y_i+l_i with l_i>0 and y_i a unit. Lift this to a strictly increasing sequence of integers. It has to cross periodically repeated unit-free corridors of length J(M)−1, so a bound l_i<J(M) precludes an infinite tape. If M is a power of 3, J(M)=2, but under the cap l_i≤2 the unique possible steps between units are 1,2 alternating. The half-gaps 2,4 alternating have a constant first absolute-difference row and zero second row, so no persistent witness exists at that cap.

## A periodic construction at the sharp bound

Follow consecutive units through a period. Its number of steps is φ(M), even, and its total step sum is M, odd. Delete one middle unit and replace its two adjacent steps by their sum. We choose the deletion so the new **period length is odd** and both step parities occur.

- If 3∤M, CRT places three consecutive units: their three offsets avoid at least one class at each prime divisor, which is at least 5. Delete the middle unit, merging two unit steps to an even step 2≤J(M). Because the total step sum stays odd, some odd step also occurs.
- If M contains 3 and another odd prime, CRT supplies a run of nonunits of length two (different prime owners), so J(M)≥3. CRT also supplies consecutive-unit gaps 1,2: choose b≡1 mod 3 and require b,b+1,b+3 units at every other prime. Then b+2 is not a unit, as specified. Delete b+1, merging to an odd step 3. There are at least two distinct even unit gaps of size two before deletion. One straddles 0; another straddles a nonzero t with t≡0 mod3 and t≡2 at every other prime divisor, so t−1,t+1 are units while t itself is not. Deleting b+1 removes at most one even gap, leaving mixed parity.
- If M=3^a with a≥2, the original sequence has at least three even size-two gaps. Merge a 1,2 pair, using the permitted step 3. For M=3 use the cycle of steps 1,2,3 from rescaled residue 1, with the last step a self-return modulo 3.

A prescribed starting unit that was deleted can take a first step to the next retained unit (within the cap), then begin the periodic tail. An ordinary retained unit simply rotates the same word.

In that tail l_i has nonconstant parity in an odd period. In mod 2 the absolute-difference operation is K=I+S. Constants form its kernel, and the zero-sum subspace is a complementary invariant subspace because the period is odd. Hence on the zero-sum subspace K is invertible. The first parity difference of a nonconstant word is nonzero there and stays nonzero at every depth. Doubling the whole tape commutes with all integer differences, so each depth has a half-gap derivative congruent to 2 mod 4 somewhere in the periodic tail.

Three archive lenses: the [Jacobsthal gate for tight runner sets](https://github.com/eliottcassidy2000/math/commit/689de69949dc1505a07c3628ffefb652f595679f) suggests identifying the precise corridor bottleneck rather than merely exhibiting a legal word; [parity transversality](https://github.com/eliottcassidy2000/math/commit/6b805eed1613edaedd87965e2b1986390fa84f0e) distinguishes an admissible parity tape from an actual arithmetic orbit; [lawful rank-one resets](https://github.com/eliottcassidy2000/math/commit/4a506096de06ca884cef467215c5c8c9b581c03a) motivate checking a full operator reset rather than confusing a changed wheel mask with cooling.

## Example maxima

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
for(const M of [3,9,15,105,1155,15015,255255]){
 const u=Array.from({length:M},(_,i)=>i).filter(i=>gcd(i,M)===1);
 const J=Math.max(...u.map((x,i)=>(u[(i+1)%u.length]-x+M)%M));
 console.log(M,J,(M===3||M===9)?6:2*J);
}
```
