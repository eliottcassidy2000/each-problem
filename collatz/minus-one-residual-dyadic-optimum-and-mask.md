# Exact long −1-rail exit optimization and the residual a=2 contact mask

This note addresses the first forced exit from the long all-ones positive Collatz rail, and the low denominator labels after that exit. It is a full same-length inverse-clock optimization theorem for a fixed post-exit word once the corridor is long enough, plus an exact finite dyadic mask. It is not an all-root Collatz decision or convergence theorem. Compare the separate [17-rail cross-cycle exits](./seventeen-cross-cycle-dyadic-exit-mask.md) and [low 17 mixed-phase guard](./seventeen-low-exit-mixed-phase-three-guard.md).

## 1. Literal exit reference and self contact

Let x=2^{J+1}q−1 with q positive odd. It has J consecutive accelerated exponents1, ending Y=2·3^J q−1. Its next exponent necessarily a>=2. The negative fixed reference −1 enters its dyadic rational tail: first a creates H/2^E with H=−1,E=a−1; each later exponent b updates H→3H+2^E, E→E+b. An exit tail of length t ending at H/2^E has total exponent E+1. The corresponding actual terminal differs from this reference by a rational with 3-adic valuation at least J+t.

If two such formal tails have the same final H,E but lengths t and t'>t, replacing t'−t initial periodic ones by the longer tail aligns the full word lengths and saves t'−t valuations (provided J>=t'−t). The positive alternative inverse root exists by the common terminal residue and is exactly

    x'+1 = 2^{t−t'}(x+1),

hence is smaller.

Already a first exit a>=3 is dominated: replace its one-step tail (a) by (2,a−2), both giving −1/2^{a−1}. This saves one leading periodic exponent. The residual first exit a=2 has no such one-step competitor.

## 2. Exact all-competitor optimum for long corridors

Fix the actual formal exit tail t,H,E, and let t_max be the largest length of any formal tail from −1 to H/2^E whose first exponent is at least2 (subsequent exponents positive). It is finite and exactly enumerable by strictly increasing denominator lists beginning at 1<=e_1<=E and ending at E. Put

    B=E+1−t,
    M=2^{1+2B} (|H|+2^E).

**Theorem.** If

    J+t > E+1+B+(B+1) floor(log_3 M),

then among *all* positive-exponent words of the same full length and same ternary terminal residue, the minimum total exponent is exactly

    J+t−t_max+E+1.

It is attained uniquely by the longest formal tail preceded by J+t−t_max copies of exponent1. In particular a fixed tail with t=t_max is truly minimum-clock for all sufficiently long initial corridors, not merely immune to a selected bank. The logarithmic cutoff can be evaluated by integer powers.

Proof: take a competing word with K' <= the actual total J+E+1. Its excess over its length J+t is <=B, so it has at most B non-one exponents. Transfer the inverse word to the actual endpoint's rational reference H/2^E; each legal inverse step loses one ternary digit of precision, so the transferred word is defined at every step with denominator prime to3. After at most E+1 inverse edges the cumulative exponent exceeds E and its reference value is an **odd integer**: the exact affine numerator is 2^{S−E}H−C over 3^r, with positive exponent S−E and odd carry C. Subsequent legal inverse steps preserve odd integrality.

Up to that resolution step, |u'|+1<=2^a(|u|+1). The accumulated exponent is at most E+1+B. Afterwards, for nonzero integral u,

    |(2^a u−1)/3|+1 <= 2^{a−1}(|u|+1).

Thus |u|+1<=M for all later reference states. On any consecutive exponent-one run, u+1 is multiplied at every inverse step by 2/3. Unless u=−1, integrality of ℓ such steps requires 3^ℓ dividing u+1, so ℓ<=floor(log_3 M). Splitting the post-resolution word at its at most B non-one letters shows that if it never hits −1 its length is <=B+(B+1)floor(log_3 M). This contradicts the assumed full depth. Hence the inverse reference must hit −1.

Let t' be its first inverse hitting time of −1. In forward order these t' steps form a dyadic formal tail from −1 with first exponent at least2; after that first overshoot the denominator strictly increases at every step (odd numerator), so their total exponent is E+1. Thus t'<=t_max and the remaining J+t−t' exponents cost at least J+t−t'. This proves the lower bound. The longest tail followed in inverse order by all ones attains it; the same terminal residue ensures its actual positive inverse root is legal. At equality all remaining exponents must be1. Two distinct longest tails with the same H,E,t' cannot exist: they would have the same total exponent and same affine carry, whereas in differing cumulative exponent lists the first smaller distinct power of2 is the unique least-valuation term in the carry difference. Hence the optimum is unique.

This theorem quantifies an important limitation: even a growing bank with arbitrary exponents and lengths within the same-length owner criterion cannot improve a longest dyadic tail on sufficiently long all-ones corridors. It does not prohibit alternative meeting lengths.

## 3. Low denominator labels and first later self contacts

After residual a=2, any second exponent b gives H=−1,E=b+1. No formal tail from −1 to this label has length greater than2: a first overshoot to −1/2^e with e>=2 turns its numerator positive on the next formal step, never becoming negative again; if e=1, the only possible second negative numerator is again−1, and its denominator exponent is then>=2. Thus the actual two-step tail (2,b) is longest for every b, and by the theorem there is no same-length saving for a sufficiently long initial corridor.

The literal longest-denominator banks at low E are

    E=1: H=−1, t_max=1.
    E=2: H=−1, t_max=2.
    E=3: H=−1,1 with t_max=2,3.
    E=4: H=−1,1,5,11 with t_max=2,3,3,4.

Every tail beginning a=2 at these denominator levels attains its listed maximum. Thus these low labels themselves cannot be removed by any same-length competitor on a sufficiently long −1 rail. This is stronger than absence of cross-cycle matches in a selected finite bank: the theorem covered all words with no exponent cap.

The first subsequent self-contact occurs at the third step for b=6:

    original (2,6,c),    alternative (2,2,1,1,c+2),  c>=1.

Both have final numerator125 and denominator exponent7+c; the longer tail saves two leading ones. Further explicit third-step contact families include

    (2,12,c)  -> (2,3,1,2,3,1,c+2),     saving4;
    (2,16,c)  -> (2,2,3,2,2,1,1,3,c+2), saving6;
    (2,20,c)  -> (2,4,1,3,1,1,1,2,2,3,c+2), saving8.

Their final numerators are respectively 8189,131069,2097149. All require enough initial ones to replace (at most8). These are exact sufficient contact families, not a claim that these are the only b globally.

## 4. Exact residual a=2 first-contact mask through E22

For each denominator E, store the maximum formal tail length at each H. Simultaneously propagate only actual exit prefixes beginning a=2 and prune at a first numerator match with longer alternate length. As in the 17 exit mask, a tail of final E has normalized odd-q cylinder weight2^{-E}. Distinct first-hit prefixes are disjoint. For R22 the first-contact counts at E=1,...,22 are

    0,0,0,0,0,0,0,1,3,6,12,22,39,72,131,243,461,876,1666,3188,6130,11848.

Their total normalized odd-q mass is 262316/2^22, i.e. just above 1/16. Conditional on the residual a=2 (mass1/2), this is 524632/2^22, just above1/8. If J>=22, all such contacts have sufficient leading periodic ones for the indicated length replacement. The first-exit a>=3 guard contributes another disjoint 1/2. No conclusion about unmarked exit cylinders is implied.

```js
let alt=new Map(),surv=new Map(),T=0,counts=[];
for(let E=1;E<=22;E++){
  let bank=new Map(alt);
  if(!bank.has(-1))bank.set(-1,1);
  let cur=new Map(surv);
  if(E===1)cur.set(-32+1,1);  // only the residual first a=2
  let hit=0;
  for(let[k,mult]of cur){
    let t=((k%32)+32)%32,H=(k-t)/32;
    if(bank.get(H)>t){hit+=mult;continue}
    let key=(3*H+2**E)*32+t+1;
    surv.set(key,(surv.get(key)??0)+mult);
  }
  for(let[H,t]of bank){
    let z=3*H+2**E,old=alt.get(z);
    if(old===undefined||t+1>old)alt.set(z,t+1);
  }
  T=2*T+hit;counts.push(hit);
}
if(T!==262316||
 counts.join()!=="0,0,0,0,0,0,0,1,3,6,12,22,39,72,131,243,461,876,1666,3188,6130,11848")
 throw Error("residual replay");
console.log(T,counts);
```

The carrier recurrence retains earlier possible extensions because an earlier surviving tail may choose any larger next denominator. Each actual word's (H,t) label is counted with multiplicity; an alternative needs only the maximum length. Integer magnitudes and keys through E22 are below the exact-Number limit (the same bounds as the 17 mask, with smaller initial magnitude1).

The formal-contact table and theorem isolate what must be done beyond these dyadic addresses: new contacts of differing total lengths, or other mechanisms on the remaining actual exits. No unrestricted convergence claim is made.
