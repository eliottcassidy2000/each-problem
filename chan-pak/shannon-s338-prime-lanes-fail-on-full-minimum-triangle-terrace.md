# S338 transfer: full minimum-triangle terrace misses almost all primes and 7p

**Theorem (all orders).** The number of prime ordinary Hamilton counts ≤X on the strong first triangle terrace (cyclic triangle count n−2) is O(X^(99/100)). The number of counts ≤X of form 7p with p prime is also O(X^(99/100)). In particular this entire terrace, with arbitrary numbers of anchors and arbitrary corridors, cannot solve Chan–Pak's two prime lanes. This is stronger than a fixed-corridor or fixed-packing sparsity statement. Cursor 291/5413.

Source: [S338 coverage research board](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session338_coverage_20261114/BOARD.md) calls for testing prime and 7p coverage of interacting interval corridors. Its predecessor [S337 corridor formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114/ZERO_CORRIDOR.md) supplies the exact zero-run coefficient transfer. The previous [S337 transfer](https://github.com/eliottcassidy2000/each-problem/commit/a0086a4f957a0c053dc593bb2eadb5b654a603ac) fixed triangle-packing number; the present result does not.

## 1. Exact factorization across adjacent positive gaps

In a normalized strong terrace word for n≥4, both extreme gaps are positive. Write the positive lengths r_1,...,r_p≥1 in order and the intervening numbers q_j≥0 of zero gaps. Let x_j=2^(r_j). The archive odd-cycle interval formula sums over selected subsets of gaps. A selected run containing positive gaps contributes the product of their x_j; a pure-zero selected run contributes 2 if its length is even, else 0.

Fix the selection bits b_j of the positive gaps and sum over each intervening zero corridor independently. Its two-end kernel K_q(b,c) has entries e_q,f_q,f_q,g_q: equivalently enumerate its zero selection patterns, assigning weight 2 or 0 to an even or odd selected run not touching a selected positive end, and weight 1 to a run touching a selected positive end. The three sequences satisfy the tribonacci recurrence, as proved in the archive, with initial values
q=0: (1,1,1);
q=1: (1,2,2);
q=2: (3,3,4).
Hence e_q≤f_q≤g_q for every q. The partition sum is exactly

H = Σ_(b_1,...,b_p) (∏ x_j^(b_j)) (∏ K_(q_j)(b_j,b_(j+1))).

When q_j=0 the kernel is all ones. The sum factors into the independent positive-gap blocks separated by such seams. Each block has positive ends, every internal q≥1 and H≥3. Thus a prime count comes from a single block. For count 7p with p prime, excluding finitely many small cases, either there is one block or two blocks of counts 7 and p. (No assertion of existence of the factor 7 is needed.)

## 2. A positive lower bound on each block

Normalize the positive bit weights by ∏(1+x_j). Under this measure the bits are independent Bernoulli with success probability x_j/(1+x_j)≥2/3. The corridor functions K_q are nonnegative and coordinatewise increasing, since e_q≤f_q≤g_q. Independent Bernoulli variables are positively associated: for increasing functions f,g, induction by conditioning on the last bit proves E(fg)≥Ef Eg, using the nonnegative covariance of two increasing functions of one bit. Iterating for the product gives E∏K≥∏EK. The expectation of each kernel is minimized when both success probabilities equal 2/3, giving

M_q=(e_q+4 f_q+4 g_q)/9.

Therefore a block's ordinary H satisfies

H ≥ ∏_(j=1)^p(1+2^(r_j)) ∏_(j=1)^(p−1) M_(q_j).

This bound uses the **physical adjacent corridor flags**, not a fictitious independent approximation: positive association justifies the product inequality. By the tribonacci recurrence, M_1=17/9, M_2=31/9, M_3=57/9, and M_q≥(17/9)(9/5)^(q−1) for q≥1. The first three inequalities follow by direct substitution; induction uses (9/5)^3≤(9/5)^2+9/5+1.

## 3. Summable word count at s=99/100

Set A=Σ_(r≥1)(1+2^r)^(-s) and B=Σ_(q≥1)M_q^(-s). Elementary rational bounds give A<0.79, B<1.22. Indeed for r=1,2,3,4 the four terms are <0.340,0.204,0.114,0.061 respectively, and 2^(-s)<0.504. The tail for r≥5 is less than 0.504^5/(1−0.504)<0.066. For B use (9/17)^s<0.534 and (5/9)^s<0.559, so B<0.534/(1−0.559)<1.22. All decimal comparisons here are exact rationals; they reduce to integer hundredth-power comparisons (replay below).

Thus AB<0.79·1.22<1. Sum H^(-s) over all irreducible positive-gap blocks using the lower bound from §2. At p positive sites the sum is ≤A^p B^(p−1). Its sum over p≥1 converges to A/(1−AB). Consequently there are at most O(X^s) such words whose ordinary count H≤X, and thus at most O(X^s) distinct such counts. This proves the prime-lane and 7p-lane claims by the factorization. The finitely many small-order exceptions have no effect. By the prime number theorem, X^s=o(X/log X), so almost all primes in each lane are absent from this entire strong minimum-triangle class.

No conclusion about higher triangle terraces follows. In particular prime-lane coverage may require changing triangle deficit, rather than merely depth or corridor length.

## 4. Cross-topic roots

- [March 24 Opus even-graph tiling map](https://github.com/eliottcassidy2000/math/commit/929b74f9de3a555f8e68d55a787ededdd4244383): preserve the marked path/gap state rather than equating tournament classes and raw tilings; our word sum is an upper bound even if many words give the same H.
- [July 2 Mac-mini exact far-element rate](https://github.com/eliottcassidy2000/math/commit/3a1b24f0b89da8c6ba59178a929a722f32219c4e): quantitative local cost composes only with a proven margin; the strict AB<1 budget is such a compositional margin.
- [July 20 Kind-Pasteur Rosetta triangle](https://github.com/eliottcassidy2000/math/commit/7478ed6bc06eaf456a61dbb296bfdeb636867aa8): the hypotenuse law 1+2^r is the literal positive-gap factor, while the extra zero-run coefficient separates it from independent Proth-like factors.
- The [peer's exact leading packing sectors at 23](https://github.com/eliottcassidy2000/each-problem/commit/755850b58776a4139708691d4832c0354e7b683d) keeps triangles/pentagons separate; here retention of named corridor sectors allows all packing degrees to be bounded together. The two-board comparison is different from our whole-terrace scarcity.

## Replay checks

```js
// Verify e,f,g against literal zero-corridor selection at q=0..12.
let old=[];
for(let q=0;q<=12;q++){
 let M=[0,0,0,0];
 for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let z=0;z<2**q;z++){
  let t=1,i=0;
  while(i<q){if(!(z>>i&1)){i++;continue}let j=i;while(j<q&&(z>>j&1))j++;
   if(!(i===0&&a)&&!(j===q&&b))t*=((j-i)%2===0?2:0);i=j;}
  M[2*a+b]+=t;
 }
 if(M[0]>M[1]||M[1]!==M[2]||M[1]>M[3])throw Error("monotonicity");
 if(q>=3&&M.some((x,i)=>x!==old[q-1][i]+old[q-2][i]+old[q-3][i]))throw Error("recurrence");
 old.push(M);
}
for(let [u,v,a,b=1] of [[340,1000,3],[204,1000,5],[114,1000,9],[61,1000,17],[504,1000,2],[534,1000,17,9],[559,1000,9,5]]){
 if(!(BigInt(u)**100n*BigInt(a)**99n>BigInt(v)**100n*BigInt(b)**99n))throw Error("rational bound");
}
if(!(504n**5n*1000n<66n*496n*1000n**4n))throw Error("tail bound");
// Equivalent exact budget checks: 0.785<0.79; 0.534/0.441<1.22; 0.79*1.22<1.
if(!(53400<122*441&&79*122<10000))throw Error("budget");
console.log(old);
```
