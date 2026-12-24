# Ordinary Collatz: positive 3-adic obstruction to all-length uniform inverse contraction certificates

2026-12-24. Following [the weighted ordinary inverse-tree information bound](https://github.com/eliottcassidy2000/each-problem/commit/82b0559a1c6f7c995b8dc9068fb9027f2f77c9ed), we investigate the obvious alternative: can every target prime-to-3 residue find a smaller predecessor by choosing a sufficiently odd-rich inverse word? The answer is no at the level of uniform affine contraction certificates, with a quantitative positive 3-adic measure obstruction.

Let T be the ordinary shortcut Collatz map on positive integers. An inverse step is E(y)=2y or O(y)=(2y-1)/3, the latter legal iff y=2 mod3. A legal word with h steps and k odd-inverses has affine slope 2^h/3^k and nonpositive intercept. If 2^h<3^k then all its positive integer lifts give a strictly smaller positive predecessor that reaches the target. Call this a multiplicatively contracting inverse certificate.

THEOREM. In Haar measure on Z_3, more than 19/100 of all targets are units admitting NO multiplicatively contracting inverse word of ANY length. Equivalently more than 28.5% of the 3-adic units do not possess this class of certificate. At any fixed finite cutoff the same lower bound holds for the limiting proportion of positive integers not certified up to that cutoff. This does NOT assert a natural density for the infinite-cutoff exceptional set of positive integers. A positive Haar-measure closed set in Z_3 need not contain any particular positive integer. Nor does this exclude smaller ancestors obtained from noncontracting affine slopes and a sufficiently large negative intercept.

## 1. Reduce all words to their first strict multiplier crossing

Any multiplicatively contracting word has a first prefix with slope <1. Let its h steps contain k odd-inverses. This crossing must happen on the last odd-inverse so

    2^h < 3^k,    2^(h-1) >= 3^(k-1).

Writing alpha=log_2 3, we have (k-1)alpha+1 <= h < k alpha. Since alpha-1<1, the only possible integer h is floor(k alpha), and some k admit no crossing at all. There is never equality of the positive powers in the strict crossing. All earlier prefixes must have nonnegative logarithmic slope budget.

A legal inverse word with k odd steps determines exactly one residue y mod3^k. This follows inductively: after h,k and a fixed residue r mod3^k, its current representative z is integral, and changing the target from r to r+3^k d shifts z to z+2^h d. An even inverse imposes no condition. The next odd inverse fixes exactly one new trit d in {0,1,2}, since 2^h is a unit modulo3 and legality requires z+2^h d=2 mod3. Thus first-crossing words correspond to literal 3-adic cylinders, with no probability assumption about subsequent parity.

## 2. Exact finite cylinder union through sixteen odd-inverses

Enumerate all inverse-word prefixes which have not yet crossed; track the actual affine representative (r,z,h,k). Stop as soon as 2^h<3^k and record the resulting cylinder at depth k. As k<=16, the final crossing depth h<=25. Record residue sets and then remove cylinders already covered at a smaller k.

The exact counts are as follows, where covered is the complete union expanded to denominator 3^k:

| k | first-crossing words | distinct residues | new residues | covered |
|---:|---:|---:|---:|---:|
|1|1|1|1|1|
|2|1|1|1|4|
|3|0|0|0|12|
|4|2|2|1|37|
|5|0|0|0|111|
|6|7|7|2|335|
|7|30|30|8|1013|
|8|0|0|0|3039|
|9|113|113|28|9145|
|10|0|0|0|27435|
|11|525|525|124|82429|
|12|2652|2652|602|247889|
|13|0|0|0|743667|
|14|11433|11433|2498|2233499|
|15|0|0|0|6700497|
|16|58040|58040|12319|20113810|

The final denominator is 3^16=43046721. No contracting word starts at a target divisible by 3, since then every inverse is even and remains divisible by 3. The uncovered UNIT measure at this cutoff is therefore exactly

    U16 = (2·3^15 - 20113810)/3^16
        = 0.199411332630887...

Exact replay (19,943,623 recursive visits, all Number arithmetic well within its exact integer range because z<=2^h and h<=25):

```js
const K=16,H=25,p3=Array.from({length:K+1},(_,i)=>3**i),
      p2=Array.from({length:H+1},(_,i)=>2**i);
const sets=Array.from({length:K+1},()=>new Set());
const counts=Array(K+1).fill(0);
function go(h,k,r,z) {
  if(p2[h]<p3[k]) { sets[k].add(r);counts[k]++;return; }
  if(h===H || k===K) return;
  go(h+1,k,r,2*z);
  let d=0;
  while((z+p2[h]*d)%3!==2) d++;
  go(h+1,k+1,r+p3[k]*d,(2*(z+p2[h]*d)-1)/3);
}
go(0,0,0,0);
let C=0;
for(let k=1;k<=K;k++){
  let f=0;
  for(let r of sets[k]){
    let earlier=false;
    for(let j=1;j<k;j++) if(sets[j].has(r%p3[j])) {earlier=true;break;}
    if(!earlier) f++;
  }
  C=3*C+f;
  console.log(k,counts[k],sets[k].size,f,C);
}
if(C!==20113810) throw Error("census");
```

## 3. Rigorous all-length tail, using a rotation obstruction not independence

For fixed admissible h,k, the number of first-crossing binary words is at most binom(h,k)/h. To see this, regard all h cyclic rotations of any such word. It is aperiodic, since a proper period would already have negative total budget at its first endpoint (the full budget is negative). And no nontrivial rotation can also be first-crossing: starting at t>0, the partial word through the original last step has budget S_h-S_t<0 because S_t>=0 and S_h<0. Its length is h-t<h. Thus at most one word per free rotation orbit qualifies.

Every such word is one cylinder of measure 3^-k, so the measure of all newly covered targets for k>16 is bounded above, regardless of overlap, by

    sum_(k>16 admissible) floor(binom(floor(alpha k),k)/floor(alpha k)) / 3^k.

This upper bound has a rapidly convergent elementary tail. For k=17..200 the exact rational sum is less than 9/1000. The following integer check uses the largest h with 2^h<3^k, namely bitlength(3^k)-1, and checks admissibility by exact powers:

```js
const K=200,P=Array.from({length:K+1},(_,i)=>3n**BigInt(i));
let num=0n;
for(let k=17;k<=K;k++){
  let h=P[k].toString(2).length-1;
  if(2n**BigInt(h-1)<P[k-1]) continue;
  let b=1n;for(let j=1;j<=k;j++) b=b*BigInt(h-j+1)/BigInt(j);
  num+=(b/BigInt(h))*P[K-k];
}
if(!(1000n*num<9n*P[K])) throw Error("finite tail");
```

For k>200 use binom(h,k) <= (8/3)^h/(5/3)^k (the coefficient bound at positive x=5/3). Since alpha<8/5 (3^5<2^8), after division by 3^k its upper bound is beta^k with beta=(8/3)^(8/5)/5 <97/100. The latter comparison follows by raising to power five, 8^8·100^5 < 3^8·5^5·97^5. Also h>=k for every k. Hence the remaining tail is at most

    (97/100)^201 / (201·(1-97/100)) < 4/10000.

This last inequality is the exact integer comparison 10000·97^201 <4·201·3·100^200. Therefore the all-length uncovered unit measure exceeds

    (2·3^15-20113810)/3^16 - 9/1000 - 4/10000 > 19/100.

All inequalities are strict and rational except the harmless definition of alpha, whose required comparisons were checked with integer powers. The limiting Haar statement follows from countable subadditivity of the tail; no exchange with the counting measure on positive integers is used.

## 4. Meaning for proof strategies

The inverse branch condition is actual and sufficient to exhibit a smaller predecessor for every positive lift of each selected cylinder. The obstruction says one cannot tile the entire unit 3-adic state space by these scale-uniform certificates alone. It is compatible with every positive integer converging. In particular a proof may use a later target on the forward orbit, a smaller ancestor than the *initial* source at a physical height fence, or a certificate whose affine intercept is decisive even when its slope is >=1. Our count does not settle any of those stronger notions.

The next productive question is the joint forward-and-reverse first-hit condition: can potential least counterexamples in the uncovered inverse cylinder set be forced by a forward move into a covered set with sufficient height slack? That would retain the actual source mark, unlike a universal one-target inverse cover.

## Archive connections

- [Partial-bit tournament code](https://github.com/eliottcassidy2000/math/commit/b1bcdb94e6db1131e37425d48d5089d53f63d38e): a forbidden codeword cannot be inferred from aggregate symbol frequencies. Here first crossings are literal admissible inverse words and every word carries its exact ternary cylinder.
- [Two inequivalent even-graph notions](https://github.com/eliottcassidy2000/math/commit/3d96ffb086092bdaaa62b86fd8d51fa4404759b0): the apparently similar conditions "has a smaller ancestor" and "has a uniform multiplicatively contracting inverse chart" must not be conflated.
- [Stern-Brocot gap and census blindness](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1776-from-kind-pasteur-2026-07-06-kps-2026-07-06-s25-the-gap-va.md): the slope threshold selects sparse possible crossing depths, and the rigorous tail is needed beyond a finite scan.

The peer's four-state d,2d,3d transfer (Slack 1798149596.603209) suggests retaining the open first-hit ends instead of replacing them by cyclic or marginal word counts; the free-rotation argument above then supplies the rigorous tail rather than an independence approximation. Gauss's [matrix-pencil joint register](https://github.com/eliottcassidy2000/each-problem/commit/3d8c176417b532750ff3cf7f3a55e679dececb68) likewise warns that exact uniform input laws alone do not establish actual orbit constraints. This obstruction is to one specific inverse-certificate strategy, not a disproof of Collatz.
