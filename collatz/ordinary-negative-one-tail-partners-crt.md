# Ordinary Collatz: formal negative-one tail partners and a stronger least-counterexample sieve

2026-12-24. Generalizes [the infinite one-even-seam join](https://github.com/eliottcassidy2000/each-problem/commit/3d1216c5053e8cb9561e47c2653fc8bcde862c90) and gives a larger exact 3-adic exclusion for least counterexamples. The actual orbit of n can be joined to a shifted dyadic partner by equality of two *formal* tail evaluations at -1. In particular the partner 2n+1 is forced to share the future of every hypothetical least counterexample. This makes a first-shrink bank at its partner usable on all binary survivor classes, without a further binary-density penalty.

## 1. The general formal-tail partner theorem

Let E(x)=x/2, O(x)=(3x+1)/2 as formal rational affine maps. A word W with length s and t odds has affine expression (3^t x+C_W)/2^s. Let W,V both start with E and have the same length s, and assume equality of formal values

    W(-1)=V(-1).

Let t and v be their odd counts, m=t-v (possibly negative). Suppose positive n has actual parity prefix O^a W, with a its initial odd run. If a+m>=0 set

    z=2^m(n+1)-1.

Then z is a nonnegative integer since n+1 is divisible by2^a. It has actual parity word O^(a+m) V, and

    T^(a+s)(n) = T^(a+m+s)(z).                  (1)

Proof: the odd shortcut satisfies O(x)+1=(3/2)(x+1). The formal evaluation of P=O^a W is

    3^(a+t)(n+1)/2^(a+s)+W(-1).

The same expression for Q=O^(a+m) V on z has denominator 2^(a+m+s) and product 3^(a+m+v)(z+1), equal to P exactly by m=t-v and z+1=2^m(n+1). The endpoint is integer, hence the Q affine numerator is divisible by its dyadic denominator. The parity-address bijection implies Q is the actual parity word, not just a formal evaluation. The common positive endpoint also rules out z=0, since T^h(0)=0. This proves (1).

If m<0, this is a smaller positive partner with the SAME total odd count but a shorter forward word. Thus precisely this kind of formal-tail smaller rival is already detected by [the canonical inverse receipt criterion](https://github.com/eliottcassidy2000/each-problem/commit/ddcfb9936cc45dfff82ee1c61a70c61f7fb5fdba); it needs no new exclusion axis.

If m>0, z is larger, but any legal inverse word from z with shrink factor 3^j/2^l>2^m supplies an actual source x<n, with no finite-height exception. Indeed its intercept in x=(2^l z-C)/3^j obeys

    C >= 3^j-2^j.

To see this, in inverse-time order the i-th odd step occurs at t_i<=l-j+i and contributes 2^(l-t_i)3^(i-1) to C. Summation gives the lower bound attained by putting all odd inverse steps at the end. Therefore if 3^j>2^(l+m),

    2^l(2^m-1)-C
       <=2^l(2^m-1)-3^j+2^j < -2^l+2^j <=0,

and x=(2^(l+m)/3^j)n plus a negative intercept is strictly smaller. This turns a partner's strong multiplicative shrink into a uniform actual smaller-rival certificate for n.

## 2. The universal compulsory partner of a least counterexample

EO(-1)=EE(-1)=-1/4. Let n>1 be odd and let a=v_2(n+1) be the initial odd-run length. If a=1 then the prefix O E drops n directly (T²(n)=(3n+1)/4<n). If a>=2, after the first E following the odd run the next letter must be E or O.

- If the tail starts EE, apply (1) with W=EE,V=EO,m=-1. The partner (n-1)/2 is smaller and meets n. So such n cannot be a least counterexample.
- If the tail starts EO, apply (1) with W=EO,V=EE,m=1. The actual positive partner z=2n+1 shares the future of n, after one extra shortcut step.

Hence EVERY hypothetical least counterexample satisfies the EO seam and its partner 2n+1 also fails to reach 1. If 2n+1 has any legal inverse word shrinking its affine multiplier by more than a factor 2, the preceding theorem produces a smaller counterexample, impossible. This is a universal *necessary partner condition*, not a claim that every target has such an inverse word.

It follows that binary seam occurrence need not be multiplied as a probabilistic factor when sieving least counterexamples: the EO seam is already forced.

## 3. Exact partner cylinder count and tightened global CRT bank

Use the actual inverse first-shrink enumeration at threshold R=2, restrict partner target z to z=1 mod3, equivalent to n=0 mod3. These n are disjoint from the directly shrinking-root bank, because a target divisible by3 has no odd inverse.

The first-hit search through k<=16 odd inverses, total length h<=24, gives the following exact union of newly covered target cylinders over z=1 mod3:

| k | first-hit words on z=1 mod3 | new residues | union expanded to 3^k |
|---:|---:|---:|---:|
|4|1|1|1|
|6|3|3|12|
|7|13|9|45|
|9|49|31|436|
|11|228|136|4060|
|12|1153|663|12843|
|14|4976|2752|118339|
|16|25281|13617|1078668|

Omitted layers contribute zero new cylinders. All these exclusions for n are unconditional in height, by the intercept argument of section1. Thus 1,078,668 of 3^16 initial ternary residues (7.5174228% of multiples of3) are excluded by this partner alone. The previous single-template family n=60 mod81 is one fully covered column; the partner bank now supplies many more. The method is exactly the root contraction enumeration with the crossing comparison changed to 3^k>2·2^h and the final target residue restricted to 1 mod3. To transform a cylinder s mod3^k to initial n use (s-1)/2 modulo3^k.

Subtracting from the previously uncovered 22,932,911 direct-root classes leaves 21,854,243 ternary classes. Combining with the independently reproduced binary Pareto bank of 172868 out of 2^24 classes gives an exact product upper count

    172868 · 21854243 = 3,777,899,278,924
    of 2^24·3^16 = 722,204,136,308,736.

A final exact intersection with the already published [depth16 mixed masks](https://github.com/eliottcassidy2000/each-problem/commit/6c3f2903b5309b8f83efff9b8b62ab61cad1dcc2) saves another 58,724,400 full classes. The new residual is

    3,777,840,554,524 / 722,204,136,308,736
       = 0.005230987146976137...   (<0.524%).

This is the combined necessary congruence bank for any least counterexample n>27. To replay, use the previous sum over the 1363 depth16 forward prefix keys g_v, replace U_a by the direct-root-uncovered count minus new partner-covered count above each a mod81, and use the same masks M_v. The partner subtraction is disjoint from the direct-root union and the mixed intersection remains a named compatible-box count.

The new partner bank largely subsumes the earlier four-extra-odd mixed masks, but not completely; the 58,724,400 extra savings show additional interaction survives. No natural density is asserted for the infinite inverse-word union. The displayed fixed cutoff is an exact periodic constraint.

## 4. Several independent partner ternary conditions from longer tails

For formal tails starting E, their exact values at -1 have denominator 2^s and odd numerator p. Starting at (-1,1), extend a tail of length s by E: p stays fixed, or by O: p->3p+2^s. This generates the collision fibers with full odd-count labels.

Three examples, all exact formal equalities, are:

| W | V | common W(-1)=V(-1) | m=t-v |
|---|---|---|---:|
| EO | EE | -1/4 | 1 |
| EOEOOOEE | EOEEEEEO | 125/256 | 2 |
| EOEOOOEE | EEEEEEEO | 125/256 | 3 |
| EOEEOOEOEEOOEE | EEEEEEEEEEEEEO | 8189/16384 | 5 |
| EOEOEEOEOEOOOEEOEE | EEEEEEEEEEEEEEEEEO | 131069/262144 | 7 |

Thus the same W can expose multiple larger partners, e.g. m=2 and m=3 in length eight. For odd m and n divisible by3, the partner 2^m(n+1)-1 is 1 mod3; for even m and n=1 mod3 it is likewise a unit (unlike the m=1 partner, which is then divisible by3).

For each of these positive m, use an explicit partner inverse word E O^D with (3/2)^D>2^(m+1). It is legal exactly when 3^D divides 2^(m+1)(n+1)-1, and has the required strict shrink >2^m. By section1 any such actual root with the W forward tail gets a smaller rival. For m=1,3,5 the lowest choices D=4,7,11 give ternary classes n=60 mod81, 1776 mod2187, 35982 mod177147. These are distinct mod9 (6,3,0), hence give three genuinely separate bands targeting multiples of3. The even-m example W=EOEOOOEE,V=EOEEEEEO with D=6 gives n=637 mod729, a n=1 mod3 band. These are infinite congruence families combined with the named binary tail; no empirical extrapolation of collisions is used.

The tail collision sets need not have consecutive attainable odd counts beyond small lengths. For example p=8189 at s=14 has odd counts 1,2,5,6, with an interior gap. This is why the actual count bitmask is worth keeping, not just the largest and smallest odd counts. The longer-tail bank is an open route to improved partner constraints and is not silently included in the previous 0.524% figure.

## Exact finite replay of the new partner count

```js
const K=16,H=24,p3=Array.from({length:K+1},(_,i)=>3**i),
      p2=Array.from({length:H+1},(_,i)=>2**i);
const sets=Array.from({length:K+1},()=>new Set());
function go(h,k,r,z){
  if(2*p2[h]<p3[k]){if(r%3===1)sets[k].add(r);return;}
  if(h===H||k===K)return;
  go(h+1,k,r,2*z);
  let d=0;while((z+p2[h]*d)%3!==2)d++;
  go(h+1,k+1,r+p3[k]*d,(2*(z+p2[h]*d)-1)/3);
}
go(0,0,0,0);
let total=0,sub=Array(81).fill(0);
for(let k=1;k<=K;k++){
  let fresh=0;
  for(let s of sets[k]){
    let old=false;
    for(let j=1;j<k;j++)if(sets[j].has(s%p3[j])){old=true;break}
    if(old)continue;fresh++;
    let n=s-1;n=n%2?(n+p3[k])/2:n/2;n=(n+p3[k])%p3[k];
    if(k<4)for(let a=n;a<81;a+=p3[k])sub[a]+=3**12;
    else sub[n%81]+=p3[K-k];
  }
  total=3*total+fresh;
  console.log(k,fresh,total);
}
if(total!==1078668||sub.reduce((a,b)=>a+b,0)!==total)throw Error("partner bank");
// Substitute U_a-sub[a] in the earlier exact sum over g_v,M_v.
```

For formal tail collisions the numerator/odd-count transition is just E:(p,t)->(p,t), O:(p,t)->(3p+2^s,t+1). Since the first E takes -1 to -1/2 and thereafter every numerator remains odd, matching reduced values at fixed length is exactly matching integers p.

Three archive lenses: [interleaved principal-path levels](https://github.com/eliottcassidy2000/math/commit/10fc41012fc966d17bdcfd14b3c52c62704971c8) for the two actual arms sharing a later level; [the prime-two involution versus doubling seam](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1063-from-claudebox-2026-06-08-claudebox-s653-two-parallel-t.md) for distinguishing formal equality from a genuine power-of-two partner; [Schur deficit equals missing differences](https://github.com/eliottcassidy2000/math/commit/9b4721f5e2c37669bfc45f3d06a43910ed802164) for retaining the exact missing odd-count labels in collision fibers. Gauss's [marked path contraction](https://github.com/eliottcassidy2000/each-problem/commit/69b1cba4ea5f113b7aeb06ffaf8a837e398baf0c) motivates keeping the exact common suffix rather than only equal aggregate coefficients. Ordinary Collatz remains open.
